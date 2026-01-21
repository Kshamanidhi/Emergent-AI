import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLogoHovered, setIsLogoHovered] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Work', path: '/work' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 smooth-transition ${
      scrolled ? 'pt-6' : 'pt-8'
    }`}>
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        {/* Floating Nav Container */}
        <div className={`smooth-transition ${
          scrolled 
            ? 'bg-[#0a0a0a]/60 backdrop-blur-2xl border border-white/10 shadow-2xl shadow-black/50' 
            : 'bg-transparent'
        } rounded-full px-6 md:px-8`}>
          <div className="flex items-center justify-between h-20">
            {/* Logo with smooth transition */}
            <Link 
              to="/" 
              className="flex items-center relative"
              onMouseEnter={() => setIsLogoHovered(true)}
              onMouseLeave={() => setIsLogoHovered(false)}
            >
              <div className="relative w-[51px] h-12">
                <img 
                  src="https://customer-assets.emergentagent.com/job_066b353f-8743-4520-b157-4df2cff483c4/artifacts/av3gyn8v_Property%201%3DFrame%20502.svg"
                  alt="Wormit"
                  className={`absolute inset-0 h-12 smooth-transition ${
                    isLogoHovered ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
                  }`}
                />
                <img 
                  src="https://customer-assets.emergentagent.com/job_066b353f-8743-4520-b157-4df2cff483c4/artifacts/fygt2exc_Property%201%3DFrame%20501.svg"
                  alt="Wormit Wordmark"
                  className={`absolute inset-0 h-12 smooth-transition ${
                    isLogoHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                  }`}
                  style={{ width: 'auto' }}
                />
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-5 py-2.5 rounded-full font-medium smooth-transition text-sm ${
                    isActive(link.path) 
                      ? 'bg-white text-black' 
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-white p-2.5 hover:bg-white/5 rounded-full smooth-transition"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isOpen && (
            <div className="md:hidden pb-6 pt-2 animate-fade-in">
              {navLinks.map((link, index) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block py-3 px-5 rounded-xl smooth-transition mb-2 text-sm ${
                    isActive(link.path)
                      ? 'bg-white text-black'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
