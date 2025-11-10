import React from 'react';
import { Facebook, Twitter, Youtube, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-bitso-blue text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-5 gap-8">
          {/* About Bitso */}
          <div>
            <h3 className="font-semibold mb-4">About Bitso</h3>
            <ul className="space-y-2 text-blue-200">
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
            </ul>
          </div>

          {/* Prices */}
          <div>
            <h3 className="font-semibold mb-4">Prices</h3>
            <ul className="space-y-2 text-blue-200">
              <li><a href="#" className="hover:text-white transition-colors">Crypto</a></li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-semibold mb-4">Products</h3>
            <ul className="space-y-2 text-blue-200">
              <li><a href="#" className="hover:text-white transition-colors">Crypto</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Stocks</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Earnings</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Transfers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Alpha</a></li>
            </ul>
            <h4 className="font-semibold mt-6 mb-4">Other Products</h4>
            <ul className="space-y-2 text-blue-200">
              <li><a href="#" className="hover:text-white transition-colors">Onchain</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-blue-200">
              <li><a href="#" className="hover:text-white transition-colors">Help center</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Legal information</a></li>
            </ul>
          </div>

          {/* Bitso Group */}
          <div>
            <h3 className="font-semibold mb-4">Bitso Group</h3>
            <ul className="space-y-2 text-blue-200">
              <li><a href="#" className="hover:text-white transition-colors">Bitso Business</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Juno</a></li>
            </ul>
          </div>
        </div>

        {/* Social Media and Copyright */}
        <div className="border-t border-blue-400 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex space-x-4 mb-4 md:mb-0">
              <Facebook className="w-6 h-6 text-blue-200 hover:text-white cursor-pointer transition-colors" />
              <Twitter className="w-6 h-6 text-blue-200 hover:text-white cursor-pointer transition-colors" />
              <Youtube className="w-6 h-6 text-blue-200 hover:text-white cursor-pointer transition-colors" />
              <Instagram className="w-6 h-6 text-blue-200 hover:text-white cursor-pointer transition-colors" />
              <Linkedin className="w-6 h-6 text-blue-200 hover:text-white cursor-pointer transition-colors" />
            </div>
            <div className="text-blue-200 text-sm">
              <span>© 2014 - 2025 Bitso. All rights reserved. Bitso® | </span>
              <a href="#" className="hover:text-white transition-colors">All systems operational</a>
            </div>
          </div>
        </div>

        {/* Legal Text */}
        <div className="mt-8 text-xs text-blue-200 space-y-4">
          <p>
            This website provides information about, and access to accounts, products, and services offered by The Badger Technology Company Limited ("Bitso International") and its affiliates in various countries. It does not constitute, and should not be interpreted as an offer, invitation or solicitation to provide services to individuals or entities outside of the jurisdiction in which we operate.
          </p>
          <p>
            Terms, conditions, and fees applicable to our accounts, products, and services are subject to change. Not all accounts, products, services, or pricing described herein are available in all jurisdictions or to all customers. Eligibility for any product or service is subject to final approval and may depend on your country of citizenship, domicile or residence, as local laws and regulations may affect your ability to access or use certain features.
          </p>
          <p>
            You may consult the specific terms, conditions, fees, and onboarding requirements applicable to each entity and offering in the Legal Information section. Some services are also subject to additional risks disclosure, available within their respective legal pages.
          </p>
          <p>
            Bitso International and its affiliated entities operate in accordance with applicable licensing and regulatory requirements in the countries where services are offered. Licensing status and permissions may vary by jurisdiction and entity. Products and services offered on this website are not guaranteed or insured by any government or public authority.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;