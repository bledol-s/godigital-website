import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Subscription from './pages/Subscription';
import Funding from './pages/Funding';
import Services from './components/Services';
import About from './components/About';
import Footer from './components/Footer';
import WhatsApp from './components/WhatsApp';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [formData, setFormData] = useState({
    sessionId: '',
    step: 1,
    data: {}
  });
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    const sessionId = localStorage.getItem('sessionId') || 
                     `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    localStorage.setItem('sessionId', sessionId);
    setFormData(prev => ({ ...prev, sessionId }));
  }, []);

  // ✅ Updated: Just go to subscription page, don't auto-redirect to funding
  const handleFormComplete = () => {
    setCurrentPage('subscription');
    setShowConfetti(true);
    setTimeout(() => {
      setShowConfetti(false);
    }, 5000);
  };

  const handlePaymentComplete = () => {
    // Stay on subscription page, show funding CTA in checkout
    console.log('Payment complete');
  };

  const handleFundingClick = () => {
    setCurrentPage('funding');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch(currentPage) {
      case 'subscription':
        return (
          <Subscription 
            showConfetti={showConfetti}
            formData={formData}
            setFormData={setFormData}
            onFormComplete={handleFormComplete}
            onPaymentComplete={handlePaymentComplete}
            onFundingClick={handleFundingClick}
          />
        );
      case 'funding':
        return <Funding />;
      default:
        return <Home onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-white">
      <Navbar onNavigate={handleNavigate} currentPage={currentPage} />
      
      {renderPage()}
      
      {currentPage === 'home' && (
        <>
          <Services />
          <About onNavigate={handleNavigate} />
        </>
      )}
      
      <Footer />
      <WhatsApp />
    </div>
  );
}

export default App;