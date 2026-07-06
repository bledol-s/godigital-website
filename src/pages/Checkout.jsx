// src/pages/Checkout.jsx
import React, { useState, useEffect } from 'react';
import { usePaystackPayment } from 'react-paystack';
import { ArrowLeft, CreditCard, CheckCircle, Loader2, Users, Rocket, ArrowRight } from 'lucide-react';

const Checkout = ({ plan, userData, onBack, onPaymentComplete, onFundingClick }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [paymentReference, setPaymentReference] = useState('');
  const [showFundingCTA, setShowFundingCTA] = useState(false);

  const planPrices = {
    basic: { name: 'Basic', price: 99000 },
    professional: { name: 'Professional', price: 249000 },
    enterprise: { name: 'Enterprise', price: 499000 }
  };

  const selectedPlan = planPrices[plan] || planPrices.basic;
  const amount = selectedPlan.price * 100;

  // Check for payment reference in URL (for redirect callback)
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const reference = urlParams.get('reference');
    const trxref = urlParams.get('trxref');
    
    if (reference || trxref) {
      const ref = reference || trxref;
      console.log('🔍 Found payment reference in URL:', ref);
      
      const storedRef = localStorage.getItem('processed_payment_ref');
      if (storedRef !== ref) {
        localStorage.setItem('processed_payment_ref', ref);
        handlePaymentSuccess(ref);
      }
    }
  }, []);

  const config = {
    reference: `GD-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
    email: userData?.email || 'customer@example.com',
    amount: amount,
    publicKey: 'pk_test_1a56e7af8d585ea0baf5ef4802ae1c845094da73',
    currency: 'NGN',
    metadata: {
      custom_fields: [
        {
          display_name: "Business Name",
          variable_name: "business_name",
          value: userData?.businessName || ''
        },
        {
          display_name: "Plan",
          variable_name: "plan",
          value: selectedPlan.name
        },
        {
          display_name: "Customer Name",
          variable_name: "customer_name",
          value: userData?.fullName || ''
        }
      ]
    }
  };

  const initializePayment = usePaystackPayment(config);

  const savePaymentToSheets = async (reference) => {
    try {
      // ✅ GOOGLE APPS SCRIPT URL - HARDCODED
      const apiUrl = 'https://script.google.com/macros/s/AKfycbzZ_4d6R2H5cKySZFrTMzKKE85dWaVPpzgs5ZVOww-Tn-Oh3vpILFYp2fuVCw26OOsz/exec';
      
      const payload = {
        endpoint: 'save-payment',
        sessionId: userData?.sessionId || '',
        fullName: userData?.fullName || '',
        businessName: userData?.businessName || '',
        email: userData?.email || '',
        phone: userData?.phone || '',
        plan: selectedPlan.name,
        amount: selectedPlan.price,
        paymentMethod: 'paystack',
        status: 'completed',
        transactionRef: reference,
        date: new Date().toISOString()
      };
      
      console.log('💾 Saving payment:', payload);
      
      await fetch(apiUrl, {
        method: 'POST',
        mode: 'no-cors', // ✅ Required for Google Apps Script
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      console.log('✅ Payment saved successfully');
      
    } catch (error) {
      console.error('Error saving payment:', error);
    }
  };

  const handlePaymentSuccess = (reference) => {
    if (window.history && window.history.replaceState) {
      const cleanUrl = window.location.pathname;
      window.history.replaceState({}, document.title, cleanUrl);
    }
    
    setPaymentSuccess(true);
    setPaymentReference(reference);
    savePaymentToSheets(reference);
    
    setTimeout(() => {
      setShowFundingCTA(true);
    }, 2000);
  };

  const handlePaymentClose = () => {
    console.log('Payment modal closed');
    setIsProcessing(false);
  };

  const handleFundingClick = () => {
    if (onFundingClick) {
      onFundingClick();
    }
  };

  // Success Page
  if (paymentSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-20 bg-gradient-to-b from-[#0F172A] to-[#1a1a3e]">
        <div className="glass-effect rounded-2xl p-8 max-w-2xl w-full animate-fadeIn">
          <div className="text-center">
            <div className="inline-flex p-4 bg-green-500/20 rounded-full mb-6 animate-bounce">
              <CheckCircle className="text-green-400" size={64} />
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold mb-3">
              🎉 Payment Successful!
            </h2>
            <p className="text-xl text-gray-300 mb-2">
              Welcome to the <span className="gradient-text font-bold">{selectedPlan.name}</span> Plan
            </p>
          </div>

          <div className="border-t border-white/10 my-6" />

          <div className="text-center mb-6">
            <p className="text-gray-300 text-lg leading-relaxed">
              Thank you for choosing GoDigital! Your payment has been received 
              and we're excited to have you on board.
            </p>
            <div className="mt-4 p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl">
              <Users className="text-blue-400 mx-auto mb-2" size={28} />
              <p className="text-white font-medium">
                A dedicated Sales Representative will be assigned to you shortly
              </p>
              <p className="text-sm text-gray-400 mt-1">
                They'll reach out within 24 hours to get started on your digital journey
              </p>
            </div>
          </div>

          <div className="bg-white/5 rounded-xl p-4 mb-6">
            <div className="flex justify-between items-center">
              <span className="text-gray-400 text-sm">Transaction Reference</span>
              <span className="text-sm font-mono text-blue-400">{paymentReference}</span>
            </div>
          </div>

          {showFundingCTA ? (
            <div className="mt-6 p-6 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-2xl animate-fadeIn">
              <div className="flex items-center gap-3 mb-3">
                <Rocket className="text-yellow-400" size={28} />
                <h3 className="text-xl font-bold text-yellow-400">
                  🚀 Ready to Scale Your Business?
                </h3>
              </div>
              <p className="text-gray-300 mb-4">
                You're now eligible for GoDigital business funding! 
                Access capital to grow your business faster.
              </p>
              <button
                onClick={handleFundingClick}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 rounded-xl text-white font-medium transition-all duration-300 transform hover:scale-105 shadow-lg shadow-yellow-500/30"
              >
                See Funding Opportunities to Scale Your Business
                <ArrowRight size={18} />
              </button>
            </div>
          ) : (
            <div className="text-center mt-6 p-4 bg-white/5 rounded-xl">
              <Loader2 className="animate-spin inline mr-2 text-blue-400" size={20} />
              <span className="text-sm text-gray-400">Preparing your funding opportunities...</span>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Checkout Page
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-20 bg-gradient-to-b from-[#0F172A] to-[#1a1a3e]">
      <div className="glass-effect rounded-2xl p-8 max-w-md w-full">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6"
        >
          <ArrowLeft size={18} />
          Back to plans
        </button>

        <h3 className="text-2xl font-bold mb-2">Order Summary</h3>
        <div className="bg-white/5 rounded-xl p-4 space-y-2 mb-6">
          <div className="flex justify-between">
            <span className="text-gray-400">Plan</span>
            <span className="font-medium">{selectedPlan.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Business</span>
            <span className="font-medium">{userData?.businessName || 'N/A'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Customer</span>
            <span className="font-medium">{userData?.fullName || 'N/A'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Email</span>
            <span className="font-medium text-sm">{userData?.email || 'N/A'}</span>
          </div>
          <div className="border-t border-white/10 pt-2 flex justify-between">
            <span className="text-gray-400">Total</span>
            <span className="text-xl font-bold gradient-text">₦{selectedPlan.price.toLocaleString()}</span>
          </div>
        </div>

        <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4 mb-6">
          <div className="flex items-center gap-3">
            <CreditCard className="text-blue-400" size={20} />
            <div>
              <p className="text-sm text-white">Secure payment via Paystack</p>
              <p className="text-xs text-gray-400">Cards, Bank Transfers, USSD, and more</p>
            </div>
          </div>
        </div>

        <button
          onClick={() => {
            setIsProcessing(true);
            initializePayment({
              onSuccess: (reference) => {
                handlePaymentSuccess(reference);
                setIsProcessing(false);
              },
              onClose: () => {
                handlePaymentClose();
                setIsProcessing(false);
              }
            });
          }}
          disabled={isProcessing}
          className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-xl text-white font-medium transition-all duration-300 transform hover:scale-105 shadow-lg shadow-blue-600/30 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isProcessing ? (
            <>
              <Loader2 size={20} className="animate-spin inline mr-2" />
              Processing...
            </>
          ) : (
            `Proceed to Pay ₦${selectedPlan.price.toLocaleString()}`
          )}
        </button>

        <p className="text-xs text-gray-500 mt-4 text-center">
          🔒 Secured by Paystack. Your payment information is safe.
        </p>
      </div>
    </div>
  );
};

export default Checkout;