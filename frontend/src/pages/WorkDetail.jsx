import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { workProjects } from '../data/mockData';
import { ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react';

const WorkDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = workProjects.find(p => p.id === parseInt(id));

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!project) {
      navigate('/work');
    }
  }, [project, navigate]);

  if (!project) return null;

  const currentIndex = workProjects.findIndex(p => p.id === project.id);
  const nextProject = workProjects[(currentIndex + 1) % workProjects.length];

  return (
    <div className="bg-[#1a1c1b] text-white min-h-screen pt-32 pb-20">
      <div className="max-w-[87.5rem] mx-auto px-8 md:px-12">
        {/* Back Button */}
        <Link 
          to="/work"
          className="inline-flex items-center space-x-2 text-[#125CFA] hover:underline mb-12 animate-fade-in"
        >
          <ArrowLeft size={20} />
          <span>Back to Work</span>
        </Link>

        {/* Hero Image */}
        <div className="relative aspect-[16/9] overflow-hidden rounded-3xl mb-16 animate-scale-in">
          <img 
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Project Info */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 mb-20">
          <div className="lg:col-span-2 space-y-12">
            <div className="animate-fade-in-up">
              <div className="flex items-center space-x-4 text-sm text-[#888680] mb-4">
                <span className="text-[#125CFA] font-semibold uppercase">{project.category}</span>
                <span>•</span>
                <span>{project.year}</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-black uppercase mb-6">
                {project.title}
              </h1>
              <p className="text-xl text-[#888680] leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Challenge */}
            <div className="animate-fade-in-up delay-100">
              <h2 className="text-3xl font-bold mb-4">The Challenge</h2>
              <p className="text-[#888680] text-lg leading-relaxed">
                {project.challenge}
              </p>
            </div>

            {/* Solution */}
            <div className="animate-fade-in-up delay-200">
              <h2 className="text-3xl font-bold mb-4">The Solution</h2>
              <p className="text-[#888680] text-lg leading-relaxed">
                {project.solution}
              </p>
            </div>

            {/* Results */}
            <div className="animate-fade-in-up delay-300">
              <h2 className="text-3xl font-bold mb-4">The Results</h2>
              <p className="text-[#888680] text-lg leading-relaxed mb-6">
                {project.results}
              </p>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="bg-[#302f2c] rounded-2xl p-8 animate-fade-in-right">
              <h3 className="text-xl font-bold mb-4">Client</h3>
              <p className="text-[#888680]">{project.client}</p>
            </div>

            <div className="bg-[#302f2c] rounded-2xl p-8 animate-fade-in-right delay-100">
              <h3 className="text-xl font-bold mb-4">Services</h3>
              <ul className="space-y-3">
                {project.services.map((service, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <CheckCircle className="text-[#125CFA] flex-shrink-0 mt-1" size={20} />
                    <span className="text-[#888680]">{service}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#302f2c] rounded-2xl p-8 animate-fade-in-right delay-200">
              <h3 className="text-xl font-bold mb-4">Year</h3>
              <p className="text-[#888680]">{project.year}</p>
            </div>
          </div>
        </div>

        {/* Next Project */}
        <div className="border-t border-[#302f2c] pt-20">
          <h3 className="text-2xl font-bold mb-8">Next Project</h3>
          <Link 
            to={`/work/${nextProject.id}`}
            className="group block relative aspect-[21/9] overflow-hidden rounded-2xl hover-lift"
          >
            <img 
              src={nextProject.thumbnail}
              alt={nextProject.title}
              className="w-full h-full object-cover group-hover:scale-105 smooth-transition-long"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1a1c1b] via-[#1a1c1b]/60 to-transparent flex items-end p-12">
              <div className="flex items-center justify-between w-full">
                <div>
                  <div className="text-[#125CFA] text-sm uppercase mb-2">{nextProject.category}</div>
                  <h4 className="text-4xl font-bold">{nextProject.title}</h4>
                </div>
                <ArrowRight className="text-[#125CFA] group-hover:translate-x-2 smooth-transition" size={40} />
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default WorkDetail;
