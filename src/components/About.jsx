import React, { useEffect, useRef } from 'react';
import { Target, Heart, Shield, TrendingUp, Sparkles, ArrowRight } from 'lucide-react';

const About = ({ onNavigate }) => {
  const valuesRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-10');
          }
        });
      },
      { threshold: 0.1 }
    );

    valuesRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  const values = [
    {
      icon: <Target className="text-blue-400" size={28} />,
      title: 'Purpose-Driven',
      description: 'We exist to help African businesses thrive in the digital economy.',
      color: 'from-blue-500/20 to-blue-600/10 border-blue-500/30',
      shadow: 'shadow-blue-500/20'
    },
    {
      icon: <Heart className="text-red-400" size={28} />,
      title: 'Client First',
      description: 'Your success is our success. We go above and beyond for our clients.',
      color: 'from-red-500/20 to-red-600/10 border-red-500/30',
      shadow: 'shadow-red-500/20'
    },
    {
      icon: <Shield className="text-green-400" size={28} />,
      title: 'Trust & Transparency',
      description: 'Honest communication and transparent processes in everything we do.',
      color: 'from-green-500/20 to-green-600/10 border-green-500/30',
      shadow: 'shadow-green-500/20'
    },
    {
      icon: <TrendingUp className="text-purple-400" size={28} />,
      title: 'Growth Mindset',
      description: 'We continuously learn and evolve to stay ahead of digital trends.',
      color: 'from-purple-500/20 to-purple-600/10 border-purple-500/30',
      shadow: 'shadow-purple-500/20'
    }
  ];

  const handleGetStarted = () => {
    // Navigate to subscription page first, then scroll to contact form
    if (onNavigate) {
      onNavigate('subscription');
      // After navigation, scroll to the form
      setTimeout(() => {
        const formElement = document.getElementById('subscription-form');
        if (formElement) {
          formElement.scrollIntoView({ behavior: 'smooth' });
        }
      }, 500);
    } else {
      // Fallback: direct scroll
      const formElement = document.getElementById('subscription-form') || document.getElementById('contact');
      if (formElement) {
        formElement.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section id="about" className="py-20 px-4 bg-[#0F172A]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-orange-400 bg-orange-400/10 px-3 py-1 rounded-full">
            About GoDigital
          </span>
        </div>

        {/* Large Text Story */}
        <div className="max-w-5xl mx-auto mb-20">
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-8">
            We help businesses build
            <span className="gradient-text block">powerful digital identities</span>
            that drive real results.
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-3xl">
            GoDigital was born from a simple belief: every business deserves a 
            strong digital presence. We combine strategic consulting with 
            creative execution to help you stand out in a crowded digital world.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <span className="px-4 py-2 bg-white/5 rounded-full text-sm text-gray-400 border border-white/10">
              🇳🇬 Founded in Nigeria
            </span>
            <span className="px-4 py-2 bg-white/5 rounded-full text-sm text-gray-400 border border-white/10">
              🌍 Serving Africa & Beyond
            </span>
            <span className="px-4 py-2 bg-white/5 rounded-full text-sm text-gray-400 border border-white/10">
              🚀 500+ Businesses Transformed
            </span>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          <div className="text-center p-6 glass-effect rounded-xl hover:scale-105 transition-transform">
            <div className="text-4xl font-bold gradient-text">5+</div>
            <div className="text-sm text-gray-400 mt-1">Years Experience</div>
          </div>
          <div className="text-center p-6 glass-effect rounded-xl hover:scale-105 transition-transform">
            <div className="text-4xl font-bold gradient-text">500+</div>
            <div className="text-sm text-gray-400 mt-1">Clients Served</div>
          </div>
          <div className="text-center p-6 glass-effect rounded-xl hover:scale-105 transition-transform">
            <div className="text-4xl font-bold gradient-text">100%</div>
            <div className="text-sm text-gray-400 mt-1">Client Satisfaction</div>
          </div>
          <div className="text-center p-6 glass-effect rounded-xl hover:scale-105 transition-transform">
            <div className="text-4xl font-bold gradient-text">24/7</div>
            <div className="text-sm text-gray-400 mt-1">Support Available</div>
          </div>
        </div>

        {/* Values Cards */}
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold">
            Our <span className="gradient-text">Values</span>
          </h3>
          <p className="text-gray-400 mt-2">The principles that guide everything we do.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {values.map((value, index) => (
            <div
              key={index}
              ref={el => valuesRef.current[index] = el}
              className={`opacity-0 translate-y-10 transition-all duration-700 delay-${index * 150}
                group relative overflow-hidden rounded-2xl p-6
                bg-gradient-to-br ${value.color}
                border ${value.borderColor}
                backdrop-blur-lg
                hover:scale-105 hover:shadow-2xl ${value.shadow}
                transition-all duration-500`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              
              <div className="relative z-10 text-center">
                <div className="inline-flex p-3 bg-white/5 rounded-xl mb-4 group-hover:scale-110 transition-transform">
                  {value.icon}
                </div>
                <h4 className="text-lg font-semibold mb-2">{value.title}</h4>
                <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">
                  {value.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* ✅ FIXED: Get Started CTA Button */}
        <div className="text-center">
          <div className="glass-effect rounded-2xl p-8 max-w-3xl mx-auto">
            <Sparkles className="text-yellow-400 mx-auto mb-4" size={32} />
            <h3 className="text-2xl font-bold mb-3">Ready to Transform Your Business?</h3>
            <p className="text-gray-400 mb-6">
              Join hundreds of businesses that have built powerful digital identities with GoDigital.
            </p>
            <button
              onClick={handleGetStarted}
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-full text-white font-medium transition-all duration-300 transform hover:scale-105 shadow-lg shadow-blue-600/30 cursor-pointer"
            >
              Get Started Now
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;