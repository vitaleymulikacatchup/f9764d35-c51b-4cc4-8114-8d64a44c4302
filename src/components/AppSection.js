import React from 'react';

const AppSection = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-bitso-blue rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              Invest in Bitso with total peace of mind
            </h3>
            <p className="text-blue-100 mb-6">
              Download our app and start investing in crypto and stocks today.
            </p>
            <button className="bg-white text-bitso-blue px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors">
              Download
            </button>
          </div>
          <div className="bg-yellow-100 rounded-2xl p-8">
            <div className="h-32 bg-yellow-200 rounded-lg mb-4"></div>
            <h3 className="text-xl font-bold text-gray-900">
              Coming soon
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppSection;