import React, { useState, useEffect } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';

const WhatsApp = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [message, setMessage] = useState('');

  const phoneNumber = '2348137342695'; 

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight;
      const scrollTop = document.documentElement.scrollTop;
      const clientHeight = document.documentElement.clientHeight;
      
      if (scrollTop + clientHeight >= scrollHeight - 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const defaultMessage = 'Hello GoDigital! I need help with my digital identity.';
  const fundingMessage = 'Hello GoDigital! I\'m interested in business funding.';

  const handleSendMessage = (type = 'default') => {
    const text = type === 'funding' ? fundingMessage : (message || defaultMessage);
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
    setIsOpen(false);
    setMessage('');
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-80 bg-[#1a1a2e] rounded-2xl shadow-2xl border border-white/10 overflow-hidden mb-2 animate-slideUp">
          <div className="bg-[#25D366] p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
              <MessageCircle className="text-[#25D366]" size={20} />
            </div>
            <div>
              <h4 className="font-semibold text-white">WhatsApp Support</h4>
              <p className="text-white/80 text-sm">We usually reply in minutes</p>
            </div>
          </div>

          <div className="p-4">
            <div className="bg-white/5 rounded-lg p-3 mb-4">
              <p className="text-gray-300 text-sm">
                👋 Hi! Need help with your digital identity or business funding? We're here to assist.
              </p>
            </div>
            
            <div className="flex gap-2 mb-2">
              <button
                onClick={() => handleSendMessage('funding')}
                className="flex-1 px-3 py-2 bg-yellow-500/20 hover:bg-yellow-500/30 rounded-lg text-sm text-yellow-400 transition-colors"
              >
                💰 Funding Inquiry
              </button>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-[#25D366] transition-colors text-white placeholder-gray-400"
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              />
              <button
                onClick={() => handleSendMessage()}
                className="px-4 py-2 bg-[#25D366] hover:bg-[#128C7E] rounded-lg transition-colors flex items-center gap-2"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`p-4 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110 ${
          isOpen ? 'bg-gray-700 hover:bg-gray-600' : 'bg-[#25D366] hover:bg-[#128C7E]'
        }`}
        aria-label="WhatsApp Support"
      >
        {isOpen ? <X size={24} className="text-white" /> : <MessageCircle size={24} className="text-white" />}
      </button>
    </div>
  );
};

export default WhatsApp;