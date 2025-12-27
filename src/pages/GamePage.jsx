import { useParams, Link } from 'react-router-dom';
import { games } from '../games';
import ComingSoon from '../components/ComingSoon';
import ThemeToggle from '../components/ThemeToggle';

export default function GamePage() {
  const { id } = useParams();
  const game = games.find(g => g.id === id);

  if (!game) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-4xl font-bold mb-4">404</h1>
        <p className="mb-4">Experiment not found.</p>
        <Link to="/" className="text-blue-500 hover:underline">Go Home</Link>
      </div>
    );
  }

  const GameComponent = game.component;

  return (
    <div className="min-h-screen flex flex-col">

      <nav className="p-4 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center bg-white/80 dark:bg-gray-900/80 backdrop-blur-md sticky top-0 z-40 transition-colors">
        <Link to="/" className="text-xl font-bold hover:text-gray-600 dark:text-white dark:hover:text-gray-300 transition-colors">
          ← Back
        </Link>
        <span className="font-semibold text-gray-400 dark:text-gray-500">{game.title}</span>
      </nav>
      
      <main className="flex-grow relative overflow-hidden bg-gray-50">
        {game.status === 'ACTIVE' && GameComponent ? (
          <GameComponent />
        ) : (
          <ComingSoon />
        )}
      </main>
    </div>
  );
}
