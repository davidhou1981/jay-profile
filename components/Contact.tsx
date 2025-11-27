import React from 'react';
import { Mail, Phone, FileText, ExternalLink, Lock } from 'lucide-react';

interface ContactProps {
  onLoginClick: () => void;
  isLoggedIn: boolean;
  onLogoutClick: () => void;
}

const Contact: React.FC<ContactProps> = ({ onLoginClick, isLoggedIn, onLogoutClick }) => {
  return (
    <footer id="contact" className="bg-slate-900 text-white py-20 border-t border-slate-800 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <h2 className="text-3xl font-bold mb-4">Ready for the Next Level</h2>
        <p className="text-slate-400 mb-12 text-lg">
          I am actively seeking a program where I can contribute to team points, academic excellence, and positive culture.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-slate-800 p-8 rounded-xl border border-slate-700 hover:border-secondary transition-colors">
            <Mail className="w-10 h-10 text-secondary mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Email Me</h3>
            <a href="mailto:jay.hou.swim@example.com" className="text-slate-300 hover:text-white hover:underline text-lg">
              jay.hou.swim@example.com
            </a>
          </div>
          <div className="bg-slate-800 p-8 rounded-xl border border-slate-700 hover:border-secondary transition-colors">
            <Phone className="w-10 h-10 text-secondary mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Call Me</h3>
            <a href="tel:+15551234567" className="text-slate-300 hover:text-white hover:underline text-lg">
              (555) 123-4567
            </a>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-6">
          <button 
            className="flex items-center justify-center w-full md:w-auto px-8 py-4 bg-secondary text-white font-bold rounded-lg hover:bg-blue-600 transition-colors shadow-lg shadow-blue-900/50"
             onClick={() => alert("Mock PDF Download Triggered")}
          >
            <FileText className="w-5 h-5 mr-2" />
            Download Full Profile PDF
          </button>
          
          <a 
            href="#"
            className="flex items-center justify-center w-full md:w-auto px-8 py-4 bg-transparent border-2 border-slate-600 text-slate-300 font-bold rounded-lg hover:border-white hover:text-white transition-colors"
            onClick={(e) => e.preventDefault()}
          >
            <ExternalLink className="w-5 h-5 mr-2" />
            View SwimCloud Profile
          </a>
        </div>

        <div className="mt-16 pt-8 border-t border-slate-800 text-slate-500 text-sm flex flex-col items-center">
          <p>© 2025 Jay Hou. All Rights Reserved.</p>
          <p className="mt-2">Designed for College Recruitment.</p>
          
          <div className="mt-6">
            {isLoggedIn ? (
              <button 
                onClick={onLogoutClick}
                className="flex items-center text-xs text-red-400 hover:text-red-300 transition-colors"
              >
                <Lock className="w-3 h-3 mr-1" /> Admin Logout
              </button>
            ) : (
              <button 
                onClick={onLoginClick}
                className="flex items-center text-xs text-slate-700 hover:text-slate-500 transition-colors"
              >
                <Lock className="w-3 h-3 mr-1" /> Admin Login
              </button>
            )}
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Contact;