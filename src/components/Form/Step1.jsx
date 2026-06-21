import React, { useState, useEffect } from 'react';

const Step1 = ({ onNext, formData }) => {
  const [data, setData] = useState({
    fullName: formData?.fullName || '',
    phone: formData?.phone || '',
    email: formData?.email || '',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    // Auto-save when data changes
    const timer = setTimeout(() => {
      if (data.fullName || data.phone || data.email) {
        onNext(data);
      }
    }, 1000);
    return () => clearTimeout(timer);
  }, [data]);

  const validate = () => {
    const newErrors = {};
    if (!data.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!data.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!data.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(data.email)) newErrors.email = 'Invalid email format';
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
    <form id="step-1" onSubmit={handleSubmit} className="space-y-6">
      <h3 className="text-2xl font-semibold">Let's Get to Know You</h3>
      <p className="text-gray-400">Fill in your personal details to get started.</p>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={data.fullName}
            onChange={(e) => setData({ ...data, fullName: e.target.value })}
            className={`w-full px-4 py-3 bg-white/5 border ${errors.fullName ? 'border-red-500' : 'border-white/10'} rounded-lg focus:outline-none focus:border-blue-500 transition-colors`}
            placeholder="John Doe"
          />
          {errors.fullName && <p className="text-red-400 text-sm mt-1">{errors.fullName}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Phone Number *
          </label>
          <input
            type="tel"
            required
            value={data.phone}
            onChange={(e) => setData({ ...data, phone: e.target.value })}
            className={`w-full px-4 py-3 bg-white/5 border ${errors.phone ? 'border-red-500' : 'border-white/10'} rounded-lg focus:outline-none focus:border-blue-500 transition-colors`}
            placeholder="+234 800 000 0000"
          />
          {errors.phone && <p className="text-red-400 text-sm mt-1">{errors.phone}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Email Address *
          </label>
          <input
            type="email"
            required
            value={data.email}
            onChange={(e) => setData({ ...data, email: e.target.value })}
            className={`w-full px-4 py-3 bg-white/5 border ${errors.email ? 'border-red-500' : 'border-white/10'} rounded-lg focus:outline-none focus:border-blue-500 transition-colors`}
            placeholder="john@example.com"
          />
          {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
        </div>
      </div>
    </form>
  );
};

export default Step1;