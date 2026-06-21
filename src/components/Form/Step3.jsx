import React, { useState } from 'react';

const Step3 = ({ onNext, formData }) => {
  const [data, setData] = useState({
    goals: formData?.goals || [],
    subscriptionType: formData?.subscriptionType || '',
  });
  const [errors, setErrors] = useState({});

  const goalsList = [
    { id: 'branding', label: 'Branding & Identity' },
    { id: 'marketing', label: 'Marketing Strategy' },
    { id: 'design', label: 'Design Services' },
    { id: 'cac', label: 'CAC Registration' },
    { id: 'website', label: 'Website Development' },
    { id: 'social', label: 'Social Media Management' },
  ];

  const subscriptionTypes = [
    { id: 'basic', label: 'Basic - ₦99,000/mo', description: 'Essential + Monthly Strategy' },
    { id: 'professional', label: 'Professional - ₦249,000/mo', description: 'Growth + Weekly Consulting' },
    { id: 'enterprise', label: 'Enterprise - ₦499,000/mo', description: 'Full-Service + Dedicated Consultant' },
  ];

  const handleToggle = (goalId) => {
    setData(prev => {
      const goals = prev.goals.includes(goalId)
        ? prev.goals.filter(g => g !== goalId)
        : [...prev.goals, goalId];
      return { ...prev, goals };
    });
    setErrors({});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (data.goals.length === 0) newErrors.goals = 'Please select at least one goal';
    if (!data.subscriptionType) newErrors.subscriptionType = 'Please select a subscription plan';
    
    if (Object.keys(newErrors).length === 0) {
      onNext(data);
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <form id="step-3" onSubmit={handleSubmit} className="space-y-6">
      <h3 className="text-2xl font-semibold">Your Goals & Plan</h3>
      <p className="text-gray-400">Select your goals and choose a subscription plan.</p>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          What services are you interested in? *
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {goalsList.map((goal) => (
            <button
              key={goal.id}
              type="button"
              onClick={() => handleToggle(goal.id)}
              className={`p-3 rounded-lg border transition-all duration-200 text-left ${
                data.goals.includes(goal.id)
                  ? 'border-blue-500 bg-blue-500/20 text-white'
                  : 'border-white/10 hover:border-white/30 text-gray-400 hover:text-white'
              }`}
            >
              <span className="font-medium">{goal.label}</span>
            </button>
          ))}
        </div>
        {errors.goals && <p className="text-red-400 text-sm mt-1">{errors.goals}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Choose Your Subscription Plan *
        </label>
        <select
          required
          value={data.subscriptionType}
          onChange={(e) => setData({ ...data, subscriptionType: e.target.value })}
          className={`w-full px-4 py-3 bg-[#1a1a3e] border ${errors.subscriptionType ? 'border-red-500' : 'border-white/10'} rounded-lg focus:outline-none focus:border-blue-500 transition-colors text-white appearance-none`}
          style={{ backgroundColor: '#1a1a3e' }}
        >
          <option value="" className="bg-[#1a1a3e] text-gray-400">Select a plan</option>
          {subscriptionTypes.map((plan) => (
            <option key={plan.id} value={plan.id} className="bg-[#1a1a3e] text-white">
              {plan.label} - {plan.description}
            </option>
          ))}
        </select>
        {errors.subscriptionType && <p className="text-red-400 text-sm mt-1">{errors.subscriptionType}</p>}
      </div>
    </form>
  );
};

export default Step3;