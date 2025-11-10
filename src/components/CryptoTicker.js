import React from 'react';

const CryptoTicker = () => {
  const cryptos = [
    { symbol: 'BTC', name: 'Bitcoin', color: 'bg-yellow-100', textColor: 'text-yellow-800' },
    { symbol: 'ETH', name: 'Ethereum', color: 'bg-blue-100', textColor: 'text-blue-800' },
    { symbol: 'USDT', name: 'Tether', color: 'bg-green-100', textColor: 'text-green-800' },
    { symbol: 'BNB', name: 'BNB', color: 'bg-yellow-100', textColor: 'text-yellow-800' },
    { symbol: 'SOL', name: 'Solana', color: 'bg-purple-100', textColor: 'text-purple-800' },
    { symbol: 'XRP', name: 'XRP', color: 'bg-blue-100', textColor: 'text-blue-800' },
    { symbol: 'USDC', name: 'USD Coin', color: 'bg-blue-100', textColor: 'text-blue-800' },
    { symbol: 'STETH', name: 'Lido Staked ETH', color: 'bg-blue-100', textColor: 'text-blue-800' },
    { symbol: 'ADA', name: 'Cardano', color: 'bg-blue-100', textColor: 'text-blue-800' },
    { symbol: 'AVAX', name: 'Avalanche', color: 'bg-red-100', textColor: 'text-red-800' },
    { symbol: 'DOGE', name: 'Dogecoin', color: 'bg-yellow-100', textColor: 'text-yellow-800' },
    { symbol: 'TRX', name: 'TRON', color: 'bg-red-100', textColor: 'text-red-800' },
    { symbol: 'WBTC', name: 'Wrapped Bitcoin', color: 'bg-orange-100', textColor: 'text-orange-800' },
    { symbol: 'TON', name: 'Toncoin', color: 'bg-blue-100', textColor: 'text-blue-800' },
    { symbol: 'LINK', name: 'Chainlink', color: 'bg-blue-100', textColor: 'text-blue-800' },
    { symbol: 'MATIC', name: 'Polygon', color: 'bg-purple-100', textColor: 'text-purple-800' }
  ];

  return (
    <section className="py-8 bg-white overflow-hidden">
      <div className="relative">
        <div className="flex space-x-4 ticker-scroll">
          {[...cryptos, ...cryptos].map((crypto, index) => (
            <div key={index} className={`crypto-card ${crypto.color} flex-shrink-0`}>
              <div className={`text-sm font-bold ${crypto.textColor}`}>
                {crypto.symbol}
              </div>
              <div className="text-xs text-gray-600 mt-1">
                {crypto.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CryptoTicker;