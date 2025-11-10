import React from 'react';

const LatamSection = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-bitso-beige rounded-3xl p-8 md:p-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Bitso: where LATAM invests
            </h2>
            <p className="text-gray-700 text-lg mb-8">
              A world-class trading platform that brings you the best of both worlds: the most popular cryptocurrencies and the most important stocks in the world.
            </p>
            <button className="btn-primary">
              Download the app
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LatamSection;