import React from 'react';
import { Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold text-white mb-4">
              Nishanth Vallapu
            </h3>
            <p className="text-sm mb-4">
              Technical Product Manager specializing in AI-powered SaaS platforms,
              fintech innovation, and digital transformation.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.linkedin.com/in/nishanth-r-vallapu"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-400 transition-colors"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:nishanthvr94@gmail.com"
                className="hover:text-blue-400 transition-colors"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/" className="hover:text-blue-400 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/case-studies"
                  className="hover:text-blue-400 transition-colors"
                >
                  Case Studies
                </a>
              </li>
              <li>
                <a href="/skills" className="hover:text-blue-400 transition-colors">
                  Skills & Frameworks
                </a>
              </li>
              <li>
                <a
                  href="/experience"
                  className="hover:text-blue-400 transition-colors"
                >
                  Experience
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center space-x-2">
                <MapPin size={16} />
                <span>Plano, TX</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone size={16} />
                <a
                  href="tel:+15515802970"
                  className="hover:text-blue-400 transition-colors"
                >
                  +1 (551) 580-2970
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail size={16} />
                <a
                  href="mailto:nishanthvr94@gmail.com"
                  className="hover:text-blue-400 transition-colors"
                >
                  nishanthvr94@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm">
              {currentYear} Nishanth Vallapu. All rights reserved.
            </p>
            <p className="text-sm">
              CSPO® & PMP Certified Product Manager
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
