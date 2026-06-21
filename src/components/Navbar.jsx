import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = ({ onNavigate, currentPage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', action: () => onNavigate('home') },
    { name: 'Subscription', action: () => onNavigate('subscription') },
    { name: 'Funding', action: () => onNavigate('funding') },
  ];

  const isActive = (page) => currentPage === page;

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-[#0F172A]/95 backdrop-blur-lg border-b border-white/10' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <button
              onClick={() => onNavigate('home')}
              className="text-2xl font-bold gradient-text hover:opacity-80 transition-opacity"
            >
              GoDigital
            </button>
          </div>

          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={link.action}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive(link.name.toLowerCase())
                    ? 'text-white bg-white/10'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.name}
              </button>
            ))}
            <button
              onClick={() => {
                if (currentPage === 'subscription') {
                  document.getElementById('subscription-form')?.scrollIntoView({ behavior: 'smooth' });
                } else {
                  onNavigate('subscription');
                }
              }}
              className="ml-4 px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-full text-white font-medium transition-all duration-200 transform hover:scale-105 shadow-lg shadow-blue-600/30"
            >
              Get Started
            </button>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden py-4 border-t border-white/10 bg-[#0F172A]/95">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => {
                  link.action();
                  setIsOpen(false);
                }}
                className={`block w-full text-left px-4 py-3 rounded-lg transition-colors ${
                  isActive(link.name.toLowerCase())
                    ? 'text-white bg-white/10'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.name}
              </button>
            ))}
            <button
              onClick={() => {
                if (currentPage === 'subscription') {
                  document.getElementById('subscription-form')?.scrollIntoView({ behavior: 'smooth' });
                } else {
                  onNavigate('subscription');
                }
                setIsOpen(false);
              }}
              className="block mt-4 mx-4 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-full text-white font-medium text-center transition-colors"
            >
              Get Started
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;