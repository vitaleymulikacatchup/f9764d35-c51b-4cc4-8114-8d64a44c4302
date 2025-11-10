import React from 'react';

const StocksSection = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-bitso-blue rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">
                U.S. stocks are coming to your Bitso app
              </h2>
              <p className="text-blue-100 text-lg">
                Get ready to invest in your favorite companies. Access thousands of U.S. stocks and ETFs, all in one place with your crypto.
              </p>
              <button className="bg-white text-bitso-blue px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                Learn more
              </button>
            </div>
            <div className="relative">
              <img 
                src="/images/stocks-illustration.png" 
                alt="Stocks illustration" 
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StocksSection;