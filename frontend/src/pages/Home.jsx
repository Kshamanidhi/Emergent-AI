import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play } from 'lucide-react';
import { processSteps } from '../data/mockData';

const Home = () => {
  const videoRef = useRef(null);

  useEffect(() => {
    // Add animation classes on mount
    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach((el, index) => {
      setTimeout(() => {
        el.classList.add('animate-fade-in-up');
      }, index * 100);
    });
  }, []);

  return (
    <div className="bg-[#1a1c1b] text-white">
      {/* Hero Section - Centered Frame */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-32 pb-20 px-8 md:px-12">
        <div className="max-w-[87.5rem] w-full mx-auto flex flex-col items-center">
          {/* Video Frame - Rectangular */}
          <div className="w-full max-w-5xl aspect-video bg-[#302f2c] rounded-2xl overflow-hidden mb-12 animate-scale-in relative group">
            {/* Video placeholder with play icon */}
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#125CFA]/10 to-transparent">
              <button 
                className="w-20 h-20 rounded-full bg-[#125CFA] flex items-center justify-center hover:scale-110 smooth-transition hover-glow"
                aria-label="Play video"
              >
                <Play size={36} fill="white" className="text-white ml-1" />
              </button>
            </div>
          </div>
          
          {/* Branding → Product → Experiment */}
          <div className="flex items-center justify-center space-x-4 md:space-x-6 text-lg md:text-2xl font-medium animate-fade-in delay-200 mb-8">
            <span className="text-white">Branding</span>
            <ArrowRight className="text-[#888680]" size={24} />
            <span className="text-white">Product</span>
            <ArrowRight className="text-[#888680]" size={24} />
            <span className="text-white">Experiment</span>
          </div>

          {/* Supporting Text */}
          <p className="text-[#888680] text-base md:text-lg max-w-2xl text-center animate-fade-in delay-300">
            We build identities, launch interfaces, and run experiments that sharpen decisions.
          </p>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-32 px-8 md:px-12">
        <div className="max-w-[87.5rem] mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <p className="text-[#888680] uppercase text-sm tracking-wider mb-6 animate-on-scroll opacity-0">
              From bucket to breakthrough
            </p>
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase leading-tight animate-on-scroll opacity-0 delay-100">
              You think,
              <br />
              We <span className="text-[#125CFA]">shape & ship</span>
            </h2>
          </div>
        </div>
      </section>

      {/* Our Fuel Section */}
      <section className="py-32 px-8 md:px-12 bg-[#302f2c]">
        <div className="max-w-[87.5rem] mx-auto">
          <h3 className="text-3xl md:text-4xl font-bold mb-16 text-center animate-on-scroll opacity-0">
            Our Fuel
          </h3>
          <p className="text-center text-xl md:text-2xl text-[#888680] mb-20 animate-on-scroll opacity-0 delay-100">
            We're powered by a single loop
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div 
                key={step.step}
                className="animate-on-scroll opacity-0"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="bg-[#1a1c1b] p-8 rounded-2xl border border-[#125CFA]/20 hover:border-[#125CFA] smooth-transition h-full">
                  <div className="text-[#125CFA] text-5xl font-black mb-4">{step.step}</div>
                  <h4 className="text-2xl font-bold mb-3">{step.title}</h4>
                  <p className="text-[#888680] leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Loop Arrow Visualization */}
          <div className="mt-12 flex items-center justify-center space-x-4 text-[#125CFA] animate-on-scroll opacity-0 delay-400">
            <ArrowRight size={32} />
            <ArrowRight size={32} />
            <ArrowRight size={32} />
            <span className="text-2xl font-bold">∞</span>
          </div>
        </div>
      </section>

      {/* Featured Work Preview */}
      <section className="py-32 px-8 md:px-12">
        <div className="max-w-[87.5rem] mx-auto">
          <div className="flex justify-between items-end mb-16">
            <h3 className="text-4xl md:text-5xl font-black uppercase animate-on-scroll opacity-0">
              Featured Work
            </h3>
            <Link 
              to="/work" 
              className="text-[#125CFA] hover:underline flex items-center space-x-2 animate-on-scroll opacity-0 delay-100"
            >
              <span>View All</span>
              <ArrowRight size={20} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1, 2].map((item, index) => (
              <Link
                key={item}
                to={`/work/${item}`}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl animate-on-scroll opacity-0 hover-lift"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <img 
                  src={`https://images.unsplash.com/photo-${item === 1 ? '1633533450371-4d3562ca227f' : '1586717799252-bd134ad00e26'}?w=800&q=80`}
                  alt={`Featured work ${item}`}
                  className="w-full h-full object-cover group-hover:scale-105 smooth-transition-long"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1c1b] via-transparent to-transparent opacity-0 group-hover:opacity-100 smooth-transition">
                  <div className="absolute bottom-8 left-8">
                    <div className="text-[#125CFA] text-sm uppercase mb-2">
                      {item === 1 ? 'Branding' : 'Product'}
                    </div>
                    <h4 className="text-2xl font-bold">
                      {item === 1 ? 'Aurora Brand Identity' : 'Flow Design System'}
                    </h4>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-8 md:px-12 bg-[#125CFA]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-7xl font-black uppercase mb-8 text-[#1a1c1b] animate-on-scroll opacity-0">
            Let's Create
            <br />
            Something Great
          </h2>
          <p className="text-xl text-[#1a1c1b]/80 mb-12 animate-on-scroll opacity-0 delay-100">
            Ready to transform your ideas into impactful digital experiences?
          </p>
          <Link 
            to="/contact"
            className="inline-block bg-[#1a1c1b] text-white px-12 py-5 rounded-full text-lg font-semibold hover-scale smooth-transition animate-on-scroll opacity-0 delay-200"
          >
            Start a Project
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
