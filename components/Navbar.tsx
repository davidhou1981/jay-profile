import React, { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Overview', href: '#home' },
    { name: 'Athletics', href: '#athletics' },
    { name: 'Journey', href: '#journey' },
    { name: 'Academics', href: '#academics' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <a href="#home" className={`font-bold text-2xl tracking-tight ${isScrolled ? 'text-primary' : 'text-white drop-shadow-md'}`}>
              JAY HOU
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-secondary ${isScrolled ? 'text-slate-700' : 'text-slate-100 hover:text-white drop-shadow-sm'}`}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-secondary hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-secondary shadow-sm"
              onClick={(e) => { e.preventDefault(); alert("Mock download started: Jay_Hou_Profile.pdf"); }}
            >
              <Download className="w-4 h-4 mr-2" />
              PDF Profile
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`inline-flex items-center justify-center p-2 rounded-md ${isScrolled ? 'text-slate-700' : 'text-white'} hover:text-secondary focus:outline-none`}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-xl">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-secondary hover:bg-slate-50"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#"
              className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-white bg-secondary hover:bg-blue-600"
              onClick={(e) => { e.preventDefault(); alert("Mock download started: Jay_Hou_Profile.pdf"); setIsOpen(false); }}
            >
              Download PDF Profile
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
