import { Link } from 'react-router-dom';

export default function GameCard({ game }) {
  return (
    <Link 
      to={`/experiment/${game.id}`}
      className="group block bg-white dark:bg-gray-800 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border-2 border-black dark:border-gray-700 overflow-hidden"
    >
      <div className={`h-32 ${game.color} flex items-center justify-center relative overflow-hidden`}>
        {game.thumbnail ? (
          <img 
            src={game.thumbnail} 
            alt={game.title} 
            className="w-full h-full object-cover opacity-90 group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="text-white text-5xl font-bold opacity-100">{game.title.charAt(0)}</div>
        )}
      </div>
      <div className="p-4 transition-colors">
        <div className="flex justify-between items-center mb-1">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">{game.title}</h3>
          {game.status === 'DEMO' && (
            <span className="px-2 py-1 text-xs font-semibold bg-gray-100 text-gray-500 rounded-full">
              DEMO
            </span>
          )}
        </div>
        <p className="text-gray-400 text-sm">Interactive Experiment</p>
      </div>
    </Link>
  );
}
