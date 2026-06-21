import React, { useState } from 'react';

const Step2 = ({ onNext, formData }) => {
  const [data, setData] = useState({
    businessName: formData?.businessName || '',
    industry: formData?.industry || '',
    businessSize: formData?.businessSize || '',
  });
  const [errors, setErrors] = useState({});

  const industries = ['Technology', 'Retail', 'Healthcare', 'Education', 'Finance', 'Real Estate', 'Other'];
  const sizes = ['Solo (1)', 'Small (2-10)', 'Medium (11-50)', 'Large (50+)', 'Enterprise (200+)'];

  const validate = () => {
    const newErrors = {};
    if (!data.businessName.trim()) newErrors.businessName = 'Business name is required';
    if (!data.industry) newErrors.industry = 'Please select an industry';
    if (!data.businessSize) newErrors.businessSize = 'Please select business size';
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
    <form id="step-2" onSubmit={handleSubmit} className="space-y-6">
      <h3 className="text-2xl font-semibold">Tell Us About Your Business</h3>
      <p className="text-gray-400">Help us understand your business better.</p>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Business Name *
          </label>
          <input
            type="text"
            required
            value={data.businessName}
            onChange={(e) => setData({ ...data, businessName: e.target.value })}
            className={`w-full px-4 py-3 bg-white/5 border ${errors.businessName ? 'border-red-500' : 'border-white/10'} rounded-lg focus:outline-none focus:border-blue-500 transition-colors text-white placeholder-gray-400`}
            placeholder="Your Business Name"
          />
          {errors.businessName && <p className="text-red-400 text-sm mt-1">{errors.businessName}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Industry *
          </label>
          <select
            required
            value={data.industry}
            onChange={(e) => setData({ ...data, industry: e.target.value })}
            className={`w-full px-4 py-3 bg-[#1a1a3e] border ${errors.industry ? 'border-red-500' : 'border-white/10'} rounded-lg focus:outline-none focus:border-blue-500 transition-colors text-white appearance-none`}
            style={{ backgroundColor: '#1a1a3e' }}
          >
            <option value="" className="bg-[#1a1a3e] text-gray-400">Select your industry</option>
            {industries.map((ind) => (
              <option key={ind} value={ind} className="bg-[#1a1a3e] text-white">
                {ind}
              </option>
            ))}
          </select>
          {errors.industry && <p className="text-red-400 text-sm mt-1">{errors.industry}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Business Size *
          </label>
          <select
            required
            value={data.businessSize}
            onChange={(e) => setData({ ...data, businessSize: e.target.value })}
            className={`w-full px-4 py-3 bg-[#1a1a3e] border ${errors.businessSize ? 'border-red-500' : 'border-white/10'} rounded-lg focus:outline-none focus:border-blue-500 transition-colors text-white appearance-none`}
            style={{ backgroundColor: '#1a1a3e' }}
          >
            <option value="" className="bg-[#1a1a3e] text-gray-400">Select your business size</option>
            {sizes.map((size) => (
              <option key={size} value={size} className="bg-[#1a1a3e] text-white">
                {size}
              </option>
            ))}
          </select>
          {errors.businessSize && <p className="text-red-400 text-sm mt-1">{errors.businessSize}</p>}
        </div>
      </div>
    </form>
  );
};

export default Step2;