import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

const Home = ({ onNavigate }) => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-pink-600/20" />
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/30 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Sparkles className="text-yellow-400 animate-pulse" size={24} />
            <span className="text-sm font-medium text-yellow-400 bg-yellow-400/10 px-3 py-1 rounded-full">
              Transform Your Digital Identity
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Go Digital With
            <span className="gradient-text block">Your Brand</span>
          </h1>

          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Empowering individuals and businesses — from startups to large enterprises — 
            with comprehensive digital identities through strategic branding, 
            impactful online presence, and results-driven marketing.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              onClick={() => onNavigate('subscription')}
              className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-full text-lg font-medium transition-all duration-300 transform hover:scale-105 shadow-lg shadow-blue-600/30"
            >
              Get Started
              <ArrowRight size={20} />
            </a>
          </div>

          {/* Quick Action Buttons */}
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <button
              onClick={() => onNavigate('subscription')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-green-600/20 hover:bg-green-600/30 border border-green-500/30 rounded-full text-green-400 transition-all duration-300"
            >
              View Subscription Plans →
            </button>
            <button
              onClick={() => onNavigate('funding')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-yellow-600/20 hover:bg-yellow-600/30 border border-yellow-500/30 rounded-full text-yellow-400 transition-all duration-300"
            >
              Business Funding →
            </button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 flex flex-wrap justify-center gap-8 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              500+ Brands Transformed
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></span>
              4.9/5 Client Rating
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></span>
              24/7 Support
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;