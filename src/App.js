import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CryptoTicker from './components/CryptoTicker';
import StocksSection from './components/StocksSection';
import PhoneSection from './components/PhoneSection';
import LatamSection from './components/LatamSection';
import StatsSection from './components/StatsSection';
import AppSection from './components/AppSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <CryptoTicker />
      <StocksSection />
      <PhoneSection />
      <LatamSection />
      <StatsSection />
      <AppSection />
      <Footer />
    </div>
  );
}

export default App;