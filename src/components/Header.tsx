import React from 'react';
import { Menu, X, Linkedin, Facebook, Instagram, Twitter } from 'lucide-react';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <header className="fixed w-full bg-white/95 backdrop-blur-sm z-50 shadow-sm">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="text-blue-600 font-bold text-2xl">Robotsurance</div>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#services" className="text-gray-700 hover:text-blue-600">Services</a>
            <a href="#solutions" className="text-gray-700 hover:text-blue-600">Solutions</a>
            <a href="#faq" className="text-gray-700 hover:text-blue-600">FAQ</a>
            <a href="#blog" className="text-gray-700 hover:text-blue-600">Blog</a>
            <a href="#contact" className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700">
              Obtenir un devis
            </a>
          </div>

          <button 
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden mt-4 space-y-4">
            <a href="#services" className="block text-gray-700 hover:text-blue-600">Services</a>
            <a href="#solutions" className="block text-gray-700 hover:text-blue-600">Solutions</a>
            <a href="#faq" className="block text-gray-700 hover:text-blue-600">FAQ</a>
            <a href="#blog" className="block text-gray-700 hover:text-blue-600">Blog</a>
            <a href="#contact" className="block bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 text-center">
              Obtenir un devis
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}