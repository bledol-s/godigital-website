import React, { useEffect, useRef } from 'react';
import { 
  Wallet, Clock, FileText, TrendingUp, 
  Shield, Star, MessageCircle, ArrowRight 
} from 'lucide-react';

const Funding = () => {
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

  const requirements = [
    {
      icon: <Clock className="text-blue-400" size={24} />,
      title: '6+ Months Subscriber',
      description: 'Must have been a GoDigital subscriber for at least 6 months.'
    },
    {
      icon: <FileText className="text-green-400" size={24} />,
      title: '1 Year Track Record',
      description: 'Valid invoices and receipts for at least 1 year of business operations.'
    },
    {
      icon: <TrendingUp className="text-purple-400" size={24} />,
      title: 'Business Growth',
      description: 'Demonstrated business growth and revenue consistency.'
    },
    {
      icon: <Shield className="text-orange-400" size={24} />,
      title: 'Good Standing',
      description: 'No outstanding issues with GoDigital services.'
    }
  ];

  const testimonials = [
    {
      name: 'Chioma Eze',
      business: 'Zuri Foods',
      image: '👩‍🍳',
      quote: 'GoDigital helped me build my brand, and their funding program gave me the capital to expand. I grew from 1 location to 5!'
    },
    {
      name: 'Oluwaseun Adebayo',
      business: 'TechBridge NG',
      image: '👨‍💻',
      quote: 'The funding I received through GoDigital transformed my business. The consulting and funding combo is a game-changer.'
    },
    {
      name: 'Amina Mohammed',
      business: "Amina's Fashion House",
      image: '👩‍🎨',
      quote: 'From branding to funding, GoDigital has been with me every step. My revenue tripled in 8 months!'
    }
  ];

  return (
    <section id="funding" className="min-h-screen py-20 px-4 bg-gradient-to-b from-[#1a1a3e] to-[#0F172A]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-yellow-400 bg-yellow-400/10 px-3 py-1 rounded-full">
            Business Funding
          </span>
          <h2 className="text-4xl md:text-6xl font-bold mt-4 mb-6">
            Get Funding for
            <span className="gradient-text block">Your Business Growth</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            We don't just build your digital presence — we help you scale with 
            business funding for qualified subscribers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {requirements.map((req, index) => (
            <div
              key={index}
              ref={el => cardsRef.current[index] = el}
              className={`opacity-0 translate-y-10 transition-all duration-700 delay-${index * 150}
                group glass-effect rounded-2xl p-6 text-center
                hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/10
                transition-all duration-500`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="inline-flex p-3 bg-white/5 rounded-xl mb-4 group-hover:scale-110 transition-transform">
                {req.icon}
              </div>
              <h4 className="font-semibold mb-2">{req.title}</h4>
              <p className="text-sm text-gray-400">{req.description}</p>
            </div>
          ))}
        </div>

        <div className="mb-16">
          <div className="text-center mb-10">
            <h3 className="text-2xl font-bold">
              Success <span className="gradient-text">Stories</span>
            </h3>
            <p className="text-gray-400">Businesses that grew with GoDigital funding</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="glass-effect rounded-2xl p-6 hover:scale-105 transition-all duration-500">
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-4xl">{testimonial.image}</div>
                  <div>
                    <h4 className="font-semibold">{testimonial.name}</h4>
                    <p className="text-sm text-gray-400">{testimonial.business}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-300 text-sm italic">"{testimonial.quote}"</p>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-effect rounded-2xl p-8 max-w-3xl mx-auto text-center">
          <Wallet className="text-green-400 mx-auto mb-4" size={40} />
          <h3 className="text-2xl font-bold mb-2">Ready to Grow Your Business?</h3>
          <p className="text-gray-400 mb-6">
            Talk to our funding team today and find out if you qualify.
          </p>
          <a
            href="https://wa.me/2348137342695"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-green-600 hover:bg-green-700 rounded-full text-white font-medium transition-all duration-300 transform hover:scale-105 shadow-lg shadow-green-600/30"
          >
            <MessageCircle size={20} />
            Talk to Someone
            <ArrowRight size={18} />
          </a>
          <p className="text-xs text-gray-500 mt-4">
            📱 WhatsApp: +234 813 734 2695
          </p>
        </div>
      </div>
    </section>
  );
};

export default Funding;