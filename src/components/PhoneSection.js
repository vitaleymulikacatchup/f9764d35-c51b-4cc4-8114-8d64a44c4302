import React from 'react';

const PhoneSection = () => {
  return (
    <section className="py-16 bg-bitso-light-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center">
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-md">
            <img 
              src="/images/phone-mockup.jpg" 
              alt="Bitso app on phone" 
              className="w-full h-auto rounded-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default PhoneSection;