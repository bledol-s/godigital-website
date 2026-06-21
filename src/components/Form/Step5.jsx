import React, { useState } from 'react';
import { CheckCircle, Sparkles, ArrowRight } from 'lucide-react';

const Step5 = ({ onNext, formData, isSubmitting }) => {
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setShowSuccess(true);
    
    // Submit the form
    await onNext(formData);
    
    // Don't redirect - just show success and button
  };

  const displayData = [
    { label: 'Full Name', value: formData.fullName },
    { label: 'Phone', value: formData.phone },
    { label: 'Email', value: formData.email },
    { label: 'Business Name', value: formData.businessName },
    { label: 'Industry', value: formData.industry },
    { label: 'Size', value: formData.businessSize },
    { label: 'Goals', value: formData.goals?.join(', ') },
    { label: 'Subscription Plan', value: formData.subscriptionType },
    { label: 'Ad Budget', value: formData.budget },
    { label: 'Timeline', value: formData.timeline },
  ];

  if (showSuccess) {
    return (
      <div className="text-center py-8 animate-fadeIn">
        <div className="inline-flex p-4 bg-green-500/20 rounded-full mb-6">
          <CheckCircle className="text-green-400" size={64} />
        </div>
        <h3 className="text-3xl font-bold mb-3">🎉 Congratulations!</h3>
        <p className="text-xl text-gray-300 mb-2">Welcome to GoDigital!</p>
        <p className="text-gray-400 mb-6">
          You're now on your way to building a powerful digital identity.
        </p>
        
        {/* ✅ NEW: Proceed to Subscription Payment Button */}
      <button
        onClick={() => {
        const plansSection = document.getElementById('plans-section');
          if (plansSection) {
            plansSection.scrollIntoView({ behavior: 'smooth' });
            }
          }}
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 rounded-full text-white font-medium transition-all duration-300 transform hover:scale-105 shadow-lg shadow-green-600/30">
            Proceed to Subscription Payment →
            <ArrowRight size={20} />
           </button>
        
        <p className="text-xs text-gray-500 mt-4">
          Choose a plan that fits your business needs
        </p>
      </div>
    );
  }

  return (
    <form id="step-5" onSubmit={handleSubmit} className="space-y-6">
      <div className="text-center">
        <div className="inline-flex p-3 bg-green-500/20 rounded-full mb-4">
          <CheckCircle className="text-green-400" size={40} />
        </div>
        <h3 className="text-2xl font-semibold">Confirm & Submit</h3>
        <p className="text-gray-400">Review your information before submitting.</p>
      </div>

      <div className="glass-effect rounded-xl p-6 space-y-3 max-h-60 overflow-y-auto">
        {displayData.map((item) => (
          item.value && (
            <div key={item.label} className="flex justify-between py-2 border-b border-white/5 last:border-0">
              <span className="text-gray-400 text-sm">{item.label}</span>
              <span className="font-medium text-sm text-right text-white">{item.value}</span>
            </div>
          )
        ))}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-xl text-lg font-medium transition-all duration-300 transform hover:scale-105 shadow-lg shadow-blue-600/30 disabled:opacity-50"
      >
        {isSubmitting ? (
          <>
            <span className="animate-spin inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full" />
            Submitting...
          </>
        ) : (
          <>
            <Sparkles size={20} />
            Confirm & Submit
          </>
        )}
      </button>
    </form>
  );
};

export default Step5;