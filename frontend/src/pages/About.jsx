import React, { useEffect } from 'react';
import { team, processSteps } from '../data/mockData';
import { Heart, Lightbulb, Zap, Target } from 'lucide-react';

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach((el, index) => {
      setTimeout(() => {
        el.classList.add('animate-fade-in-up');
      }, index * 100);
    });
  }, []);

  const values = [
    {
      icon: <Lightbulb size={40} />,
      title: "Curiosity-Driven",
      description: "We ask questions, challenge assumptions, and never stop learning."
    },
    {
      icon: <Heart size={40} />,
      title: "Human-Centered",
      description: "Every design decision starts with empathy and ends with impact."
    },
    {
      icon: <Zap size={40} />,
      title: "Speed & Quality",
      description: "We move fast without compromising on craft or attention to detail."
    },
    {
      icon: <Target size={40} />,
      title: "Results-Focused",
      description: "Beautiful design that doesn't perform is just decoration."
    }
  ];

  return (
    <div className="bg-[#1a1c1b] text-white min-h-screen pt-32 pb-20">
      <div className="max-w-[87.5rem] mx-auto px-8 md:px-12">
        {/* Header */}
        <div className="mb-20 max-w-4xl">
          <h1 className="text-6xl md:text-8xl font-black uppercase mb-6 animate-text-reveal">
            About <span className="text-[#125CFA]">Wormit</span>
          </h1>
          <p className="text-2xl text-[#888680] leading-relaxed">
            We're a design agency that believes great work comes from curiosity, 
            craft, and continuous learning.
          </p>
        </div>

        {/* Story Section */}
        <div className="mb-32 animate-fade-in-up">
          <div className="bg-[#302f2c] rounded-3xl p-12 md:p-20">
            <h2 className="text-4xl md:text-5xl font-black uppercase mb-8">
              Our Story
            </h2>
            <div className="space-y-6 text-lg text-[#888680] leading-relaxed">
              <p>
                Founded in 2020, Wormit started with a simple belief: design should be more than 
                just aesthetics. It should solve problems, tell stories, and create meaningful connections 
                between brands and people.
              </p>
              <p>
                Like a worm that enriches the soil beneath our feet, we work beneath the surface—digging 
                deep into research, strategy, and user insights. We move with agility and purpose, 
                transforming challenges into opportunities and ideas into reality.
              </p>
              <p>
                Today, we're a team of designers, strategists, and developers who are passionate about 
                creating work that matters. We partner with ambitious brands and startups who aren't 
                afraid to challenge the status quo.
              </p>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mb-32">
          <h2 className="text-4xl md:text-5xl font-black uppercase mb-16 animate-on-scroll opacity-0">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div 
                key={value.title}
                className="bg-[#302f2c] rounded-2xl p-8 hover-lift animate-on-scroll opacity-0"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-[#125CFA] mb-4">
                  {value.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3">{value.title}</h3>
                <p className="text-[#888680] leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="mb-32">
          <h2 className="text-4xl md:text-5xl font-black uppercase mb-16 animate-on-scroll opacity-0">
            Meet the Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div 
                key={member.name}
                className="bg-[#302f2c] rounded-2xl overflow-hidden hover-lift animate-on-scroll opacity-0"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="aspect-square bg-gradient-to-br from-[#125CFA]/20 to-[#125CFA]/5 flex items-center justify-center">
                  <div className="w-32 h-32 rounded-full bg-[#125CFA] flex items-center justify-center text-4xl font-black text-[#1a1c1b]">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                  <p className="text-[#125CFA] text-sm mb-3">{member.role}</p>
                  <p className="text-[#888680] text-sm leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Process Loop */}
        <div className="bg-[#125CFA] rounded-3xl p-12 md:p-20 text-center">
          <h2 className="text-4xl md:text-5xl font-black uppercase mb-8 text-[#1a1c1b]">
            How We Work
          </h2>
          <p className="text-xl text-[#1a1c1b]/80 mb-12 max-w-2xl mx-auto">
            Our process is a continuous loop of curiosity, craft, shipping, and learning.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-6 text-2xl font-bold text-[#1a1c1b]">
            {processSteps.map((step, index) => (
              <React.Fragment key={step.step}>
                <span>{step.title}</span>
                {index < processSteps.length - 1 && <span>→</span>}
              </React.Fragment>
            ))}
            <span>→</span>
            <span className="text-4xl">∞</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
