import React from 'react';
import { CheckCircle } from 'lucide-react';

const StatsSection = () => {
  const stats = [
    {
      title: "Our Bitso app since 2014",
      subtitle: "We became the most trusted crypto platform in LATAM.",
      description: "More than 6 million users trust us to buy, sell and store their crypto safely.",
      verified: true
    },
    {
      title: "Funding",
      subtitle: "We have raised more than $250M from top investors.",
      description: "Leading investors like Coinbase Ventures, Pantera Capital, and others have backed our vision.",
      verified: true
    },
    {
      title: "Global reach",
      subtitle: "We operate in 4 countries across Latin America.",
      description: "Serving customers in Mexico, Argentina, Colombia, and Brazil with localized solutions.",
      verified: true
    }
  ];

  return (
    <section className="py-16 bg-bitso-light-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-gray-900">
                  {stat.title}
                </h3>
                <p className="text-gray-700 font-medium">
                  {stat.subtitle}
                </p>
                <p className="text-gray-600 text-sm">
                  {stat.description}
                </p>
                {stat.verified && (
                  <div className="flex items-center space-x-2 text-green-600">
                    <CheckCircle className="w-5 h-5" />
                    <span className="text-sm font-medium">Verified</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;