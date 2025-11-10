import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="hero-gradient min-h-[600px] flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              5,000 stocks to grow your portfolio
            </h1>
            <p className="text-lg text-gray-600 max-w-lg">
              Your full portfolio, finally, in one place. Invest in more than 5000 global stocks and ETFs together with your favorite crypto, anywhere.
            </p>
            <button className="btn-primary text-lg px-8 py-4">
              Download the app now
            </button>
          </div>

          {/* Right content - Woman with phone */}
          <div className="relative">
            <img 
              src="/images/hero-woman.jpg" 
              alt="Woman holding phone" 
              className="w-full h-auto rounded-lg"
            />
          </div>
        </div>

        {/* Carousel indicators */}
        <div className="flex items-center justify-center mt-12 space-x-4">
          <button className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors">
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div className="flex space-x-2">
            <div className="w-2 h-2 rounded-full bg-gray-400"></div>
            <div className="w-8 h-2 rounded-full bg-bitso-blue"></div>
            <div className="w-2 h-2 rounded-full bg-gray-400"></div>
            <div className="w-2 h-2 rounded-full bg-gray-400"></div>
          </div>
          <button className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors">
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;