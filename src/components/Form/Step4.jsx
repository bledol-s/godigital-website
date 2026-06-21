import React, { useState } from 'react';

const Step4 = ({ onNext, formData }) => {
  const [data, setData] = useState({
    budget: formData?.budget || '',
    timeline: formData?.timeline || '',
  });
  const [errors, setErrors] = useState({});

  // Budget for Google & Social Media Ads in Naira
  const budgets = [
    '₦50,000 - ₦100,000',
    '₦100,000 - ₦250,000', 
    '₦250,000 - ₦500,000',
    '₦500,000 - ₦1,000,000',
    '₦1,000,000+',
    'Not sure yet'
  ];

  const timelines = [
    'Immediate (Within 1 month)',
    'Short-term (1-3 months)',
    'Medium-term (3-6 months)',
    'Long-term (6+ months)',
  ];

  const validate = () => {
    const newErrors = {};
    if (!data.budget) newErrors.budget = 'Please select a budget range';
    if (!data.timeline) newErrors.timeline = 'Please select a timeline';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length === 0) {
      onNext(data);
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <form id="step-4" onSubmit={handleSubmit} className="space-y-6">
      <h3 className="text-2xl font-semibold">Budget & Timeline</h3>
      <p className="text-gray-400">
        Help us understand your investment for Google & Social Media Ads, and your expected timeline.
      </p>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Monthly Ad Budget (Google & Social Media Ads) *
          </label>
          <select
            required
            value={data.budget}
            onChange={(e) => setData({ ...data, budget: e.target.value })}
            className={`w-full px-4 py-3 bg-[#1a1a3e] border ${errors.budget ? 'border-red-500' : 'border-white/10'} rounded-lg focus:outline-none focus:border-blue-500 transition-colors text-white appearance-none`}
            style={{ backgroundColor: '#1a1a3e' }}
          >
            <option value="" className="bg-[#1a1a3e] text-gray-400">Select your ad budget range</option>
            {budgets.map((b) => (
              <option key={b} value={b} className="bg-[#1a1a3e] text-white">
                {b}
              </option>
            ))}
          </select>
          <p className="text-xs text-gray-500 mt-1">This is your budget for running Google Ads and Social Media campaigns</p>
          {errors.budget && <p className="text-red-400 text-sm mt-1">{errors.budget}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Timeline *
          </label>
          <select
            required
            value={data.timeline}
            onChange={(e) => setData({ ...data, timeline: e.target.value })}
            className={`w-full px-4 py-3 bg-[#1a1a3e] border ${errors.timeline ? 'border-red-500' : 'border-white/10'} rounded-lg focus:outline-none focus:border-blue-500 transition-colors text-white appearance-none`}
            style={{ backgroundColor: '#1a1a3e' }}
          >
            <option value="" className="bg-[#1a1a3e] text-gray-400">Select your timeline</option>
            {timelines.map((t) => (
              <option key={t} value={t} className="bg-[#1a1a3e] text-white">
                {t}
              </option>
            ))}
          </select>
          {errors.timeline && <p className="text-red-400 text-sm mt-1">{errors.timeline}</p>}
        </div>
      </div>
    </form>
  );
};

export default Step4;