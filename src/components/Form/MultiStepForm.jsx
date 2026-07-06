// src/components/Form/MultiStepForm.jsx
import React, { useState } from 'react';
import Step1 from './Step1';
import Step2 from './Step2';
import Step3 from './Step3';
import Step4 from './Step4';
import Step5 from './Step5';
import { ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';

const MultiStepForm = ({ formData = {}, setFormData, onComplete }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [stepData, setStepData] = useState({});

  const safeFormData = {
    sessionId: formData?.sessionId || '',
    step: formData?.step || 1,
    data: formData?.data || {}
  };

  const steps = [
    { component: Step1, title: 'Personal Info' },
    { component: Step2, title: 'Business Details' },
    { component: Step3, title: 'Your Goals' },
    { component: Step4, title: 'Budget & Timeline' },
    { component: Step5, title: 'Confirmation' },
  ];

  const CurrentStepComponent = steps[currentStep - 1].component;

  const saveToBackend = async (data) => {
    try {
      // ✅ GOOGLE APPS SCRIPT URL - HARDCODED
      const apiUrl = 'https://script.google.com/macros/s/AKfycbzZ_4d6R2H5cKySZFrTMzKKE85dWaVPpzgs5ZVOww-Tn-Oh3vpILFYp2fuVCw26OOsz/exec';
      
      console.log('🔍 API URL:', apiUrl);
      
      const payload = {
        endpoint: 'save-form',
        sessionId: safeFormData.sessionId,
        step: currentStep,
        formData: { ...safeFormData.data, ...data }
      };
      
      console.log('💾 Payload:', payload);

      const response = await fetch(apiUrl, {
        method: 'POST',
        mode: 'no-cors', // ✅ Required for Google Apps Script
        headers: { 
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      console.log('📡 Response status:', response.status);
      
      // With no-cors, we can't read the response body directly
      // But the request will still go through
      console.log('✅ Request sent successfully');
      return true;
      
    } catch (error) {
      console.error('❌ Error saving form:', error);
      setError(error.message || 'Failed to save data. Please try again.');
      return false;
    }
  };

  const handleNext = async (data) => {
    setIsSubmitting(true);
    setError(null);
    
    try {
      const updatedData = { ...safeFormData.data, ...data };
      setStepData(updatedData);
      
      if (setFormData) {
        setFormData(prev => ({ ...prev, data: updatedData }));
      }

      const saved = await saveToBackend(data);
      
      if (!saved) {
        throw new Error('Failed to save data');
      }

      if (currentStep < 5) {
        setCurrentStep(currentStep + 1);
      } else {
        if (onComplete) onComplete();
      }
    } catch (error) {
      setError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      setError(null);
    }
  };

  return (
    <div className="glass-effect rounded-2xl p-6 md:p-8">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between text-sm text-gray-400 mb-2">
          <span>Step {currentStep} of 5</span>
          <span>{steps[currentStep - 1].title}</span>
        </div>
        <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500"
            style={{ width: `${(currentStep / 5) * 100}%` }}
          />
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-4 p-3 bg-red-500/20 border border-red-500/30 rounded-lg text-red-400 text-sm">
          ❌ {error}
        </div>
      )}

      {/* Debug Info - Shows the URL being used */}
      <div className="mb-4 p-2 bg-white/5 rounded-lg text-xs text-gray-500">
        API: Google Apps Script (no-cors mode)
      </div>

      {/* Form Component */}
      <CurrentStepComponent 
        onNext={handleNext} 
        onBack={handleBack}
        isSubmitting={isSubmitting}
        currentStep={currentStep}
        formData={safeFormData.data}
      />

      {/* Navigation */}
      <div className="flex justify-between mt-8 pt-6 border-t border-white/10">
        {currentStep > 1 && (
          <button
            onClick={handleBack}
            className="flex items-center gap-2 px-6 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
            disabled={isSubmitting}
          >
            <ChevronLeft size={18} />
            Back
          </button>
        )}
        <div className="flex-1" />
        {currentStep < 5 && (
          <button
            type="submit"
            form={`step-${currentStep}`}
            className="flex items-center gap-2 px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Saving...
              </>
            ) : (
              <>
                Next
                <ChevronRight size={18} />
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
};

export default MultiStepForm;