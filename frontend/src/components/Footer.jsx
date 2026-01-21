import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Linkedin, Twitter, Instagram } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1a1c1b] border-t border-[#302f2c] pt-20 pb-8">
      <div className="max-w-[87.5rem] mx-auto px-8 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <img 
              src="https://customer-assets.emergentagent.com/job_066b353f-8743-4520-b157-4df2cff483c4/artifacts/av3gyn8v_Property%201%3DFrame%20502.svg"
              alt="Wormit"
              className="h-12 mb-6"
            />
            <p className="text-[#888680] text-base mb-6 max-w-md">
              A design agency powered by curiosity, craft, and continuous learning. 
              We turn ideas into impactful digital experiences.
            </p>
            <div className="flex space-x-4">
              <a 
                href="mailto:hello@wormit.design" 
                className="p-3 bg-[#302f2c] text-white rounded-full hover:bg-[#125CFA] smooth-transition hover-scale"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 bg-[#302f2c] text-white rounded-full hover:bg-[#125CFA] smooth-transition hover-scale"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 bg-[#302f2c] text-white rounded-full hover:bg-[#125CFA] smooth-transition hover-scale"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 bg-[#302f2c] text-white rounded-full hover:bg-[#125CFA] smooth-transition hover-scale"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/work" className="text-[#888680] hover:text-[#125CFA] smooth-transition">
                  Work
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-[#888680] hover:text-[#125CFA] smooth-transition">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-[#888680] hover:text-[#125CFA] smooth-transition">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-[#888680] hover:text-[#125CFA] smooth-transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Get in Touch</h3>
            <ul className="space-y-3 text-[#888680]">
              <li>
                <a href="mailto:hello@wormit.design" className="hover:text-[#125CFA] smooth-transition">
                  hello@wormit.design
                </a>
              </li>
              <li>
                <a href="tel:+1234567890" className="hover:text-[#125CFA] smooth-transition">
                  +1 (234) 567-890
                </a>
              </li>
              <li className="pt-2">
                123 Design Street<br />
                Creative District<br />
                San Francisco, CA 94102
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#302f2c] flex flex-col md:flex-row justify-between items-center">
          <p className="text-[#888680] text-sm mb-4 md:mb-0">
            © {currentYear} Wormit. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="text-[#888680] hover:text-[#125CFA] smooth-transition">
              Privacy Policy
            </a>
            <a href="#" className="text-[#888680] hover:text-[#125CFA] smooth-transition">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
