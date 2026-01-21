import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, Sparkles } from 'lucide-react';
import { processSteps } from '../data/mockData';
import AnimatedBackground from '../components/AnimatedBackground';

const Home = () => {
  const videoRef = useRef(null);
  const heroRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Add animation classes on mount
    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach((el, index) => {
      setTimeout(() => {
        el.classList.add('animate-fade-in-up');
      }, index * 100);
    });

    // Mouse tracking for hero section
    const handleMouseMove = (e) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
        const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
        setMousePosition({ x, y });
      }
    };

    const heroElement = heroRef.current;
    if (heroElement) {
      heroElement.addEventListener('mousemove', handleMouseMove);
    }

    return () => {
      if (heroElement) {
        heroElement.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, []);

  // Calculate displacement for text based on mouse position
  const getTextTransform = (intensity = 1) => {
    const maxDisplacement = 15 * intensity;
    const x = mousePosition.x * maxDisplacement;
    const y = mousePosition.y * maxDisplacement;
    return `translate(${x}px, ${y}px)`;
  };

  return (
    <div className="bg-[#0a0a0a] text-white relative">
      <AnimatedBackground />
      
      {/* Hero Section - Bold & Dramatic with Pointer Interaction */}
      <section 
        ref={heroRef}
        className="relative min-h-screen flex flex-col items-center justify-center px-8 md:px-12 pt-32 pb-20"
      >
        <div className="max-w-[90rem] w-full mx-auto">
          {/* Massive Headline with Interactive Text */}
          <div className="mb-16 animate-fade-in">
            <h1 className="text-7xl md:text-[12rem] lg:text-[16rem] font-black uppercase leading-[0.85] tracking-tighter mb-8">
              <span 
                className="inline-block transition-transform duration-200 ease-out"
                style={{ transform: getTextTransform(0.8) }}
              >
                Design
              </span>
              <br />
              <span 
                className="inline-block transition-transform duration-300 ease-out text-white"
                style={{ transform: getTextTransform(1.2) }}
              >
                That
              </span>
              <br />
              <span 
                className="inline-block transition-transform duration-250 ease-out"
                style={{ transform: getTextTransform(1) }}
              >
                Inspires
              </span>
            </h1>
            <p 
              className="text-xl md:text-3xl text-gray-400 max-w-3xl font-light transition-transform duration-300 ease-out"
              style={{ transform: getTextTransform(0.5) }}
            >
              We craft digital experiences that don't just look good—they perform, convert, and leave lasting impressions.
            </p>
          </div>

          {/* Video Frame - Large and Dramatic */}
          <div className="w-full max-w-6xl mx-auto aspect-[21/9] bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] rounded-3xl overflow-hidden mb-12 animate-scale-in delay-200 relative group border border-white/10">
            <div className="absolute inset-0 flex items-center justify-center">
              <button 
                className="w-24 h-24 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:scale-110 smooth-transition hover:bg-white/20 relative border border-white/20"
                aria-label="Play video"
              >
                <Play size={40} fill="white" className="text-white ml-2" />
              </button>
            </div>
          </div>
          
          {/* Service Flow */}
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8 text-lg md:text-2xl font-medium animate-fade-in delay-400">
            <span className="px-6 py-3 bg-white/5 rounded-full border border-white/10 hover:border-white/30 smooth-transition">
              Branding
            </span>
            <ArrowRight className="text-gray-500" size={28} />
            <span className="px-6 py-3 bg-white/5 rounded-full border border-white/10 hover:border-white/30 smooth-transition">
              Product
            </span>
            <ArrowRight className="text-gray-500" size={28} />
            <span className="px-6 py-3 bg-white/5 rounded-full border border-white/10 hover:border-white/30 smooth-transition">
              Experiment
            </span>
          </div>
        </div>
      </section>

      {/* Vision Statement - Big & Bold */}
      <section className="py-32 md:py-48 px-8 md:px-12 border-t border-white/5">
        <div className="max-w-[90rem] mx-auto">
          <p className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-8 animate-on-scroll opacity-0">
            From Concept to Reality
          </p>
          <h2 className="text-6xl md:text-8xl lg:text-9xl font-black uppercase leading-[0.9] tracking-tighter animate-on-scroll opacity-0 delay-100">
            You <span className="text-gray-600">think,</span>
            <br />
            We{' '}
            <span className="text-white">
              shape & ship
            </span>
          </h2>
        </div>
      </section>

      {/* Our Fuel - Asymmetric Grid */}
      <section className="py-32 md:py-48 px-8 md:px-12 bg-[#0f0f0f] border-y border-white/5">
        <div className="max-w-[90rem] mx-auto">
          <div className="flex items-end justify-between mb-20">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-4">Our Process</p>
              <h3 className="text-5xl md:text-7xl font-black uppercase tracking-tight">
                Our Fuel
              </h3>
            </div>
            <div className="hidden md:flex items-center space-x-3 text-gray-600">
              <div className="w-12 h-[2px] bg-gray-600"></div>
              <ArrowRight size={32} />
              <ArrowRight size={32} />
              <ArrowRight size={32} />
              <span className="text-4xl font-bold">∞</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {processSteps.map((step, index) => (
              <div 
                key={step.step}
                className={`animate-on-scroll opacity-0 group ${index === 0 ? 'md:col-span-2' : ''}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] p-10 md:p-12 rounded-3xl border border-white/5 hover:border-white/20 smooth-transition h-full">
                  <div className="text-white/20 text-6xl md:text-8xl font-black mb-6">{step.step}</div>
                  <h4 className="text-3xl md:text-4xl font-bold mb-4">{step.title}</h4>
                  <p className="text-gray-400 text-lg leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Work - Bold Layout */}
      <section className="py-32 md:py-48 px-8 md:px-12">
        <div className="max-w-[90rem] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-4">Selected Projects</p>
              <h3 className="text-5xl md:text-8xl font-black uppercase tracking-tight">
                Featured
                <br />
                <span className="text-gray-600">
                  Work
                </span>
              </h3>
            </div>
            <Link 
              to="/work" 
              className="group flex items-center space-x-4 text-lg border border-white/10 px-8 py-4 rounded-full hover:border-white/30 smooth-transition"
            >
              <span>View All Projects</span>
              <ArrowRight className="group-hover:translate-x-2 smooth-transition" size={20} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1, 2].map((item, index) => (
              <Link
                key={item}
                to={`/work/${item}`}
                className="group relative aspect-[4/3] overflow-hidden rounded-3xl animate-on-scroll opacity-0 border border-white/5 hover:border-white/20 smooth-transition"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <img 
                  src={`https://images.unsplash.com/photo-${item === 1 ? '1633533450371-4d3562ca227f' : '1586717799252-bd134ad00e26'}?w=800&q=80`}
                  alt={`Featured work ${item}`}
                  className="w-full h-full object-cover group-hover:scale-105 smooth-transition-long"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent opacity-80 group-hover:opacity-90 smooth-transition">
                  <div className="absolute bottom-8 left-8 right-8">
                    <div className="text-gray-400 text-xs uppercase tracking-wider mb-3 font-semibold">
                      {item === 1 ? 'Branding' : 'Product Design'}
                    </div>
                    <h4 className="text-3xl md:text-4xl font-bold mb-2">
                      {item === 1 ? 'Aurora Brand Identity' : 'Flow Design System'}
                    </h4>
                    <div className="flex items-center space-x-2 text-gray-400">
                      <span>Explore Case Study</span>
                      <ArrowRight className="group-hover:translate-x-2 smooth-transition" size={20} />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA - Dramatic */}
      <section className="py-32 md:py-48 px-8 md:px-12 bg-white text-black relative overflow-hidden">
        <div className="max-w-[90rem] mx-auto text-center relative z-10">
          <Sparkles className="mx-auto mb-8 text-black" size={48} />
          <h2 className="text-5xl md:text-8xl lg:text-9xl font-black uppercase mb-8 animate-on-scroll opacity-0 leading-[0.9]">
            Let's Create
            <br />
            Something
            <br />
            <span className="text-gray-400">Extraordinary</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto animate-on-scroll opacity-0 delay-100">
            Ready to transform your vision into a digital masterpiece that captivates and converts?
          </p>
          <Link 
            to="/contact"
            className="inline-block bg-black text-white px-12 py-6 rounded-full text-lg font-bold hover:scale-105 smooth-transition animate-on-scroll opacity-0 delay-200"
          >
            Start Your Project
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
