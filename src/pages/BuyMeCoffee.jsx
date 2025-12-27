import { useState } from 'react';
import { Link } from 'react-router-dom';
import ThemeToggle from '../components/ThemeToggle';

export default function BuyMeCoffee() {
  const [coffeeCount, setCoffeeCount] = useState(1);
  const coffeePrice = 100; // Price in dollars (or whatever currency)

  const increment = () => setCoffeeCount(prev => prev + 1);
  const decrement = () => setCoffeeCount(prev => (prev > 1 ? prev - 1 : 1));

  return (
    <>
      <ThemeToggle className="fixed top-6 right-6 z-50" />
      <div className="min-h-screen flex flex-col items-center justify-center p-4 relative">
        <Link to="/" className="absolute top-6 left-6 text-gray-500 hover:text-black dark:text-gray-400 dark:hover:text-white transition-colors font-medium">
          ← Back to Games
        </Link>
        
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 max-w-md w-full border border-gray-100 dark:border-gray-700 text-center">
          <div className="text-6xl mb-4">☕</div>
          <h1 className="text-3xl font-black mb-2 text-gray-900 dark:text-white">Buy me a Coffee</h1>
          <p className="text-gray-500 dark:text-gray-400 mb-8">
            If you enjoy these weird web toys, support my caffeine addiction!
          </p>

          <div className="flex items-center justify-center gap-6 mb-8">
            <button 
              onClick={decrement}
              className="w-12 h-12 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 flex items-center justify-center text-2xl font-bold text-gray-700 dark:text-white transition-colors"
            >
              -
            </button>
            <div className="text-center">
              <div className="text-4xl font-bold text-gray-900 dark:text-white">{coffeeCount}</div>
              <div className="text-xs text-gray-400 font-bold uppercase tracking-wider">Coffees</div>
            </div>
            <button 
              onClick={increment}
              className="w-12 h-12 rounded-full bg-yellow-100 dark:bg-yellow-900/30 hover:bg-yellow-200 dark:hover:bg-yellow-900/50 flex items-center justify-center text-2xl font-bold text-yellow-600 dark:text-yellow-400 transition-colors"
            >
              +
            </button>
          </div>

          <div className="bg-gray-50 dark:bg-gray-900/50 rounded-2xl p-6 mb-6 border border-dashed border-gray-300 dark:border-gray-700">
             <p className="text-sm text-gray-400 mb-4 font-medium uppercase tracking-widest">Scan to Pay RS.{coffeeCount * coffeePrice}</p>
             {/* QR Code Placeholder */}
             <div className="w-48 h-48 bg-white mx-auto rounded-xl p-2 shadow-sm flex items-center justify-center">
                {/* User should replace this img src with their actual QR code */}
                <div className="w-full h-full bg-gray-200 flex items-center justify-center rounded-lg text-gray-400 text-center text-xs p-4">
                  QR Code Image Here
                </div>
             </div>
          </div>

          <p className="text-xs text-center text-gray-400">
            Thanks for your support! ❤️
          </p>
        </div>
      </div>
    </>
  );
}
