import React, { useEffect, useRef } from 'react';
import { 
  Palette, Megaphone, Code, 
  Share2, Building2, PenTool 
} from 'lucide-react';

const Services = () => {
  const cardsRef = useRef([]);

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

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      icon: <Palette size={32} />,
      title: 'Branding & Identity',
      description: 'Create a memorable brand identity that resonates with your target audience and sets you apart from competitors.',
      color: 'from-blue-500/20 to-blue-600/10',
      borderColor: 'border-blue-500/30',
      iconColor: 'text-blue-400'
    },
    {
      icon: <Megaphone size={32} />,
      title: 'Marketing Strategy',
      description: 'Data-driven marketing strategies that drive growth, increase visibility, and maximize your return on investment.',
      color: 'from-purple-500/20 to-purple-600/10',
      borderColor: 'border-purple-500/30',
      iconColor: 'text-purple-400'
    },
    {
      icon: <Code size={32} />,
      title: 'Web Development',
      description: 'Modern, responsive websites that convert visitors into customers with seamless user experiences and fast loading times.',
      color: 'from-green-500/20 to-green-600/10',
      borderColor: 'border-green-500/30',
      iconColor: 'text-green-400'
    },
    {
      icon: <Share2 size={32} />,
      title: 'Social Media Management',
      description: 'Build your social presence with engaging content, strategic community management, and targeted advertising campaigns.',
      color: 'from-pink-500/20 to-pink-600/10',
      borderColor: 'border-pink-500/30',
      iconColor: 'text-pink-400'
    },
    {
      icon: <Building2 size={32} />,
      title: 'CAC Registration Support',
      description: 'We partner with legal experts to handle your business registration seamlessly, so you can focus on building your brand.',
      color: 'from-yellow-500/20 to-yellow-600/10',
      borderColor: 'border-yellow-500/30',
      iconColor: 'text-yellow-400'
    },
    {
      icon: <PenTool size={32} />,
      title: 'Content Creation',
      description: 'High-quality content that tells your brand story, engages your audience, and positions you as an industry leader.',
      color: 'from-orange-500/20 to-orange-600/10',
      borderColor: 'border-orange-500/30',
      iconColor: 'text-orange-400'
    }
  ];

  const colorVariants = [
    'from-blue-500/20 to-blue-600/10 border-blue-500/30',
    'from-purple-500/20 to-purple-600/10 border-purple-500/30',
    'from-green-500/20 to-green-600/10 border-green-500/30',
    'from-pink-500/20 to-pink-600/10 border-pink-500/30',
    'from-yellow-500/20 to-yellow-600/10 border-yellow-500/30',
    'from-orange-500/20 to-orange-600/10 border-orange-500/30'
  ];

  return (
    <section id="services" className="py-20 px-4 bg-gradient-to-b from-[#0F172A] to-[#1a1a3e]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-blue-400 bg-blue-400/10 px-3 py-1 rounded-full">
            What We Offer
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
            Digital Services That
            <span className="gradient-text block">Transform Your Business</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            From branding to marketing, we provide end-to-end digital solutions 
            tailored to your business needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              ref={el => cardsRef.current[index] = el}
              className={`opacity-0 translate-y-10 transition-all duration-700 delay-${index * 100} 
                group relative overflow-hidden rounded-2xl p-6 
                bg-gradient-to-br ${colorVariants[index]}
                border ${service.borderColor} 
                backdrop-blur-lg 
                hover:scale-105 hover:shadow-2xl hover:shadow-${service.iconColor.replace('text-', '')}/20
                transition-all duration-500`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Shine Effect */}
              <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/5 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000" />
              <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/5 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000" />
              
              {/* Content */}
              <div className="relative z-10">
                <div className={`p-3 bg-white/5 rounded-xl inline-block mb-4 group-hover:scale-110 transition-transform ${service.iconColor}`}>
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{service.description}</p>
                
                {/* Learn More Link */}
                <a 
                  href="#contact" 
                  className="inline-flex items-center gap-2 mt-4 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors group-hover:gap-3"
                >
                  Learn More 
                  <span className="text-xs">→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;