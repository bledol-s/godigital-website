import React from 'react';
import MultiStepForm from './Form/MultiStepForm';

const Contact = ({ formData = {}, setFormData, onFormComplete }) => {
  // Ensure formData has default values
  const safeFormData = {
    sessionId: formData?.sessionId || '',
    step: formData?.step || 1,
    data: formData?.data || {}
  };

  return (
    <section id="contact" className="py-20 px-4 bg-gradient-to-b from-[#0F172A] to-[#1a1a3e]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-sm font-medium text-yellow-400 bg-yellow-400/10 px-3 py-1 rounded-full">
            Get Started
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
            Ready to <span className="gradient-text">Go Digital?</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Fill in the form below and we'll create a custom digital strategy
            tailored to your business needs.
          </p>
        </div>

        <MultiStepForm 
          formData={safeFormData} 
          setFormData={setFormData}
          onComplete={onFormComplete}
        />
      </div>
    </section>
  );
};

export default Contact;