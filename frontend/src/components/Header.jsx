import React from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { useState } from 'react';

const Header = ({ onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('home')}>
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
            <span className="font-bold text-indigo-600">🎬</span>
          </div>
          <h1 className="text-2xl font-bold">AI Video Generator</h1>
        </div>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-6">
          <button
            onClick={() => onNavigate('home')}
            className="hover:text-indigo-200 transition"
          >
            Generate
          </button>
          <button
            onClick={() => onNavigate('library')}
            className="hover:text-indigo-200 transition"
          >
            Library
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <nav className="md:hidden bg-indigo-700 px-4 py-4 space-y-2">
          <button
            onClick={() => {
              onNavigate('home');
              setIsOpen(false);
            }}
            className="block w-full text-left hover:text-indigo-200 transition"
          >
            Generate
          </button>
          <button
            onClick={() => {
              onNavigate('library');
              setIsOpen(false);
            }}
            className="block w-full text-left hover:text-indigo-200 transition"
          >
            Library
          </button>
        </nav>
      )}
    </header>
  );
};

export default Header;
