import React, { useState, useEffect } from 'react';
import { Check, Crown, Zap, Users, Sparkles, ArrowRight } from 'lucide-react';
import Checkout from './Checkout';
import MultiStepForm from '../components/Form/MultiStepForm';

const Subscription = ({ 
  showConfetti = false, 
  formData = {}, 
  setFormData, 
  onFormComplete,
  onPaymentComplete,
  onFundingClick 
}) => {
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [confettiVisible, setConfettiVisible] = useState(showConfetti);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [showCheckout, setShowCheckout] = useState(false);
  const [userData, setUserData] = useState({});

  useEffect(() => {
    if (showConfetti) {
      setConfettiVisible(true);
      const timer = setTimeout(() => setConfettiVisible(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [showConfetti]);

  useEffect(() => {
    if (formData?.data) {
      setUserData({
        sessionId: formData.sessionId || '',
        fullName: formData.data.fullName || '',
        businessName: formData.data.businessName || '',
        email: formData.data.email || '',
        phone: formData.data.phone || '',
        goals: formData.data.goals || [],
        subscriptionType: formData.data.subscriptionType || ''
      });
    }
  }, [formData]);

  const plans = [
    {
      id: 'basic',
      name: 'Basic',
      icon: <Users size={24} />,
      monthly: '₦99,000',
      annual: '₦990,000',
      monthlyPrice: 99000,
      annualPrice: 990000,
      description: 'Perfect for small businesses starting their digital journey.',
      features: [
        'Monthly Strategy Session',
        'Social Media Management (10 posts/mo)',
        'Basic Analytics Reports',
        'Email Support',
        'Brand Audit (Quarterly)',
        'Basic SEO Setup'
      ]
    },
    {
      id: 'professional',
      name: 'Professional',
      icon: <Zap size={24} />,
      monthly: '₦249,000',
      annual: '₦2,490,000',
      monthlyPrice: 249000,
      annualPrice: 2490000,
      description: 'For growing businesses ready to scale their digital presence.',
      features: [
        'Weekly Consulting Sessions',
        'Social Media Management (20 posts/mo)',
        'Advanced Analytics Dashboard',
        'Priority Support (Email + WhatsApp)',
        'Full Brand Strategy',
        'Content Calendar Management',
        'Full SEO Optimization',
        'Competitor Analysis'
      ],
      popular: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      icon: <Crown size={24} />,
      monthly: '₦499,000',
      annual: '₦4,990,000',
      monthlyPrice: 499000,
      annualPrice: 4990000,
      description: 'Complete digital transformation with dedicated support.',
      features: [
        'Dedicated Consultant',
        'Daily Social Media Management',
        'Custom Analytics Dashboard',
        '24/7 Priority Support',
        'Monthly Brand Audits',
        'Advanced SEO + SEM',
        'Content Creation Team',
        'Weekly Strategy Sessions',
        'CAC Registration Support',
        'Team Training Included'
      ]
    }
  ];

  const handlePlanSelect = (planId) => {
    setSelectedPlan(planId);
    setShowCheckout(true);
  };

  const handleBackToPlans = () => {
    setShowCheckout(false);
    setSelectedPlan(null);
  };

  const handleFormCompleteLocal = () => {
    if (onFormComplete) onFormComplete();
  };

  const handlePaymentComplete = () => {
    setShowCheckout(false);
    setSelectedPlan(null);
    if (onPaymentComplete) onPaymentComplete();
  };

  const handleFundingClick = () => {
    if (onFundingClick) onFundingClick();
  };

  if (showCheckout) {
    return (
      <Checkout 
        plan={selectedPlan}
        userData={userData}
        onBack={handleBackToPlans}
        onPaymentComplete={handlePaymentComplete}
        onFundingClick={handleFundingClick}
      />
    );
  }

  return (
    <div className="min-h-screen">
      {confettiVisible && (
        <div className="fixed top-20 left-0 right-0 z-50 text-center animate-bounce">
          <div className="inline-block bg-green-500/20 backdrop-blur-lg border border-green-500/30 rounded-2xl px-8 py-4">
            <h3 className="text-2xl font-bold text-green-400">🎉 Welcome!</h3>
            <p className="text-white">Let's find the perfect plan for your business.</p>
          </div>
        </div>
      )}

      {/* Form Section */}
      <section id="subscription-form" className="py-20 px-4 bg-gradient-to-b from-[#0F172A] to-[#1a1a3e]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-sm font-medium text-blue-400 bg-blue-400/10 px-3 py-1 rounded-full">
              Step 1: Tell Us About Your Business
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4">
              Fill in Your <span className="gradient-text">Business Details</span>
            </h2>
            <p className="text-gray-400 mt-2">
              We'll use this information to recommend the best plan for you.
            </p>
          </div>
          
          <MultiStepForm 
            formData={formData} 
            setFormData={setFormData}
            onComplete={handleFormCompleteLocal}
          />

          
        </div>
      </section>

      {/* Plans Section */}
      <section id="plans-section" className="py-20 px-4 bg-gradient-to-b from-[#1a1a3e] to-[#0F172A]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-sm font-medium text-green-400 bg-green-400/10 px-3 py-1 rounded-full">
              Step 2: Choose Your Plan
            </span>
            <h2 className="text-4xl md:text-6xl font-bold mt-4 mb-6">
              Choose Your
              <span className="gradient-text block">Digital Growth Plan</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Select a plan that fits your business needs. All plans include expert consulting.
            </p>

            <div className="flex items-center justify-center gap-4 mt-8">
              <span className={`text-sm ${billingCycle === 'monthly' ? 'text-white' : 'text-gray-400'}`}>
                Monthly
              </span>
              <button
                onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annual' : 'monthly')}
                className="relative w-14 h-7 bg-gray-700 rounded-full transition-colors duration-300 focus:outline-none"
              >
                <span
                  className={`absolute top-1 left-1 w-5 h-5 bg-blue-500 rounded-full transition-transform duration-300 ${
                    billingCycle === 'annual' ? 'transform translate-x-7' : ''
                  }`}
                />
              </button>
              <span className={`text-sm ${billingCycle === 'annual' ? 'text-white' : 'text-gray-400'}`}>
                Annual <span className="text-green-400 text-xs">(Save 15%)</span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`relative group glass-effect rounded-2xl p-8 transition-all duration-500 hover:scale-105 ${
                  plan.popular ? 'border-2 border-green-500/50 shadow-2xl shadow-green-500/20' : ''
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 transform -translate-x-1/2 px-4 py-1 bg-green-600 text-white text-xs font-medium rounded-full animate-pulse">
                    Most Popular
                  </span>
                )}
                
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-white/5 rounded-xl group-hover:scale-110 transition-transform">
                    {plan.icon}
                  </div>
                  <h3 className="text-2xl font-bold">{plan.name}</h3>
                </div>

                <div className="mb-4">
                  <span className="text-4xl font-bold gradient-text">
                    {billingCycle === 'monthly' ? plan.monthly : plan.annual}
                  </span>
                  <span className="text-gray-400 text-sm">/{billingCycle === 'monthly' ? 'mo' : 'yr'}</span>
                </div>

                <p className="text-gray-400 text-sm mb-6">{plan.description}</p>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                      <Check size={16} className="text-green-400 flex-shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => handlePlanSelect(plan.id)}
                  className={`w-full px-6 py-3 rounded-xl text-sm font-medium transition-all duration-300 flex items-center justify-center gap-2 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-lg shadow-green-600/30'
                      : 'border border-white/10 hover:border-white/30 text-white hover:bg-white/5'
                  }`}
                >
                  Select Plan <ArrowRight size={16} />
                </button>
              </div>
            ))}
          </div>

          <div className="mt-16 glass-effect rounded-2xl p-8 max-w-3xl mx-auto text-center">
            <Sparkles className="text-yellow-400 mx-auto mb-4" size={32} />
            <h3 className="text-2xl font-bold mb-2">All Plans Include Expert Consulting</h3>
            <p className="text-gray-400">
              Your dedicated consultant is just a call away — branding, marketing, or technical guidance.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Subscription;