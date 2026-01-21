import React, { useEffect } from 'react';
import { services } from '../data/mockData';
import { CheckCircle } from 'lucide-react';

const Services = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach((el, index) => {
      setTimeout(() => {
        el.classList.add('animate-fade-in-up');
      }, index * 100);
    });
  }, []);

  return (
    <div className="bg-[#1a1c1b] text-white min-h-screen pt-32 pb-20">
      <div className="max-w-[87.5rem] mx-auto px-8 md:px-12">
        {/* Header */}
        <div className="mb-20 max-w-4xl">
          <h1 className="text-6xl md:text-8xl font-black uppercase mb-6 animate-text-reveal">
            What We <span className="text-[#125CFA]">Do</span>
          </h1>
          <p className="text-xl text-[#888680] leading-relaxed">
            We offer end-to-end design services that transform ideas into impactful digital experiences. 
            From brand strategy to product development, we've got you covered.
          </p>
        </div>

        {/* Services Grid */}
        <div className="space-y-20">
          {services.map((service, index) => (
            <div 
              key={service.id}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start animate-on-scroll opacity-0"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div>
                <div className="text-[#125CFA] text-7xl font-black mb-6">
                  0{service.id}
                </div>
                <h2 className="text-4xl md:text-5xl font-black uppercase mb-6">
                  {service.title}
                </h2>
                <p className="text-lg text-[#888680] leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="bg-[#302f2c] rounded-2xl p-8 lg:p-12 hover-lift">
                <h3 className="text-2xl font-bold mb-6">What's Included</h3>
                <ul className="space-y-4">
                  {service.offerings.map((offering, idx) => (
                    <li key={idx} className="flex items-start space-x-4">
                      <CheckCircle className="text-[#125CFA] flex-shrink-0 mt-1" size={24} />
                      <span className="text-[#888680] text-lg">{offering}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Process Section */}
        <div className="mt-32 bg-[#302f2c] rounded-3xl p-12 md:p-20">
          <h2 className="text-4xl md:text-6xl font-black uppercase mb-12 text-center">
            Our Process
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {['Discovery', 'Strategy', 'Design', 'Delivery'].map((phase, index) => (
              <div key={phase} className="text-center">
                <div className="w-16 h-16 rounded-full bg-[#125CFA] text-[#1a1c1b] font-black text-2xl flex items-center justify-center mx-auto mb-4">
                  {index + 1}
                </div>
                <h3 className="text-xl font-bold">{phase}</h3>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-32 text-center">
          <h2 className="text-4xl md:text-5xl font-black uppercase mb-6">
            Ready to Start?
          </h2>
          <p className="text-[#888680] mb-8 text-lg max-w-2xl mx-auto">
            Let's discuss your project and find the perfect solution for your needs.
          </p>
          <a 
            href="/contact"
            className="inline-block bg-[#125CFA] text-white px-10 py-4 rounded-full font-semibold hover-scale smooth-transition"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </div>
  );
};

export default Services;
