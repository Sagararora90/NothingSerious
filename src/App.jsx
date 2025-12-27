import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import GamePage from './pages/GamePage';
import BuyMeCoffee from './pages/BuyMeCoffee';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-neal-white via-neal-gray to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-black text-neal-text dark:text-white font-sans selection:bg-fun-purple selection:text-white transition-colors duration-500">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/experiment/:id" element={<GamePage />} />
          <Route path="/buy-coffee" element={<BuyMeCoffee />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
