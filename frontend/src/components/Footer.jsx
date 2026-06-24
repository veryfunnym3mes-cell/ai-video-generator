import React from 'react';
import { FiGithub, FiTwitter, FiMail, FiHeart } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-3xl">🎬</span>
              AI Video Generator
            </h3>
            <p className="text-gray-400">Create stunning videos from text descriptions using AI technology.</p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#features" className="hover:text-white transition">Features</a></li>
              <li><a href="#pricing" className="hover:text-white transition">Pricing</a></li>
              <li><a href="#docs" className="hover:text-white transition">Documentation</a></li>
              <li><a href="#api" className="hover:text-white transition">API</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#blog" className="hover:text-white transition">Blog</a></li>
              <li><a href="#tutorials" className="hover:text-white transition">Tutorials</a></li>
              <li><a href="#support" className="hover:text-white transition">Support</a></li>
              <li><a href="#faq" className="hover:text-white transition">FAQ</a></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <div className="flex gap-4">
              <a href="#github" className="text-gray-400 hover:text-white transition text-2xl">
                <FiGithub />
              </a>
              <a href="#twitter" className="text-gray-400 hover:text-white transition text-2xl">
                <FiTwitter />
              </a>
              <a href="#email" className="text-gray-400 hover:text-white transition text-2xl">
                <FiMail />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
            <p className="flex items-center gap-1">
              Made with <FiHeart className="text-red-500" /> by the AI Video Generator team
            </p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#privacy" className="hover:text-white transition">Privacy Policy</a>
              <a href="#terms" className="hover:text-white transition">Terms of Service</a>
              <a href="#cookies" className="hover:text-white transition">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
