import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { workProjects } from '../data/mockData';
import { ArrowRight } from 'lucide-react';

const Work = () => {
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
        <div className="mb-20">
          <h1 className="text-6xl md:text-8xl font-black uppercase mb-6 animate-text-reveal">
            Our <span className="text-[#125CFA]">Work</span>
          </h1>
          <p className="text-xl text-[#888680] max-w-2xl">
            A collection of projects where curiosity met craft, and ideas became reality.
          </p>
        </div>

        {/* Work Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {workProjects.map((project, index) => (
            <Link
              key={project.id}
              to={`/work/${project.id}`}
              className="group animate-on-scroll opacity-0"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl mb-6 hover-lift">
                <img 
                  src={project.thumbnail}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 smooth-transition-long"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1c1b] via-transparent to-transparent opacity-0 group-hover:opacity-100 smooth-transition">
                  <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                    <span className="text-[#125CFA] font-semibold">View Project</span>
                    <ArrowRight className="text-[#125CFA]" size={24} />
                  </div>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center space-x-4 text-sm text-[#888680]">
                  <span className="text-[#125CFA] font-semibold uppercase">{project.category}</span>
                  <span>•</span>
                  <span>{project.year}</span>
                </div>
                <h3 className="text-3xl font-bold group-hover:text-[#125CFA] smooth-transition">
                  {project.title}
                </h3>
                <p className="text-[#888680] line-clamp-2">
                  {project.description}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-32 text-center bg-[#302f2c] rounded-3xl p-16">
          <h2 className="text-4xl md:text-5xl font-black uppercase mb-6">
            Have a Project in Mind?
          </h2>
          <p className="text-[#888680] mb-8 text-lg">
            Let's discuss how we can bring your vision to life.
          </p>
          <Link 
            to="/contact"
            className="inline-block bg-[#125CFA] text-white px-10 py-4 rounded-full font-semibold hover-scale smooth-transition"
          >
            Get in Touch
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Work;
