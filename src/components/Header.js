import React, { useState } from 'react';
import { ChevronDown, Menu, X, Globe } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-bitso-blue rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">b</span>
              </div>
              <span className="text-xl font-bold text-gray-900">bitso</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <div className="flex items-center space-x-1 text-gray-700 hover:text-gray-900 cursor-pointer">
              <span>About Bitso</span>
              <ChevronDown className="w-4 h-4" />
            </div>
            <a href="#" className="text-gray-700 hover:text-gray-900">Prices</a>
            <div className="flex items-center space-x-1 text-gray-700 hover:text-gray-900 cursor-pointer">
              <span>Products</span>
              <ChevronDown className="w-4 h-4" />
            </div>
            <div className="flex items-center space-x-1 text-gray-700 hover:text-gray-900 cursor-pointer">
              <span>Support</span>
              <ChevronDown className="w-4 h-4" />
            </div>
            <a href="#" className="text-gray-700 hover:text-gray-900">Bitso Business</a>
          </nav>

          {/* Right side buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center space-x-1 text-gray-700 hover:text-gray-900 cursor-pointer">
              <span>Download app</span>
              <ChevronDown className="w-4 h-4" />
            </div>
            <div className="flex items-center space-x-1 text-gray-700 hover:text-gray-900 cursor-pointer">
              <Globe className="w-4 h-4" />
              <span>US</span>
              <ChevronDown className="w-4 h-4" />
            </div>
            <a href="#" className="text-gray-700 hover:text-gray-900">Log in</a>
            <button className="btn-primary">
              Sign up
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-gray-900"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <div className="flex flex-col space-y-4">
              <div className="flex items-center space-x-1 text-gray-700">
                <span>About Bitso</span>
                <ChevronDown className="w-4 h-4" />
              </div>
              <a href="#" className="text-gray-700">Prices</a>
              <div className="flex items-center space-x-1 text-gray-700">
                <span>Products</span>
                <ChevronDown className="w-4 h-4" />
              </div>
              <div className="flex items-center space-x-1 text-gray-700">
                <span>Support</span>
                <ChevronDown className="w-4 h-4" />
              </div>
              <a href="#" className="text-gray-700">Bitso Business</a>
              <div className="pt-4 border-t border-gray-100">
                <div className="flex flex-col space-y-3">
                  <a href="#" className="text-gray-700">Log in</a>
                  <button className="btn-primary w-full">
                    Sign up
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;