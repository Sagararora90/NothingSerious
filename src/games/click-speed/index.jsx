import { useState, useEffect, useRef } from 'react';

export default function ClickSpeedTest() {
  const [status, setStatus] = useState('IDLE'); // IDLE, PLAYING, RESULT
  const [clicks, setClicks] = useState(0);
  const [timeLeft, setTimeLeft] = useState(5.00);
  const [bestScore, setBestScore] = useState(0);
  const [selectedDuration, setSelectedDuration] = useState(5);
  const [motivation, setMotivation] = useState('');
  const timerRef = useRef(null);
  
  const DURATIONS = [5, 10, 30];

  useEffect(() => {
    return () => clearInterval(timerRef.current);
  }, []);

  const startGame = () => {
    setStatus('PLAYING');
    setClicks(0);
    setTimeLeft(selectedDuration);
    setMotivation('');
    
    // Tiny delay to ensure clicks start registering after state update
    setTimeout(() => {
        const startTime = Date.now();
        timerRef.current = setInterval(() => {
            const elapsed = (Date.now() - startTime) / 1000;
            const remaining = Math.max(0, selectedDuration - elapsed);
            setTimeLeft(remaining);
            
            // Random motivation near end logic removed from timer to smooth performance
            // and moved to click handler for better responsiveness

            if (remaining <= 0) {
            endGame();
            }
        }, 10);
    }, 10);
  };

  const endGame = () => {
    clearInterval(timerRef.current);
    setStatus('RESULT');
  };

  const handleClick = () => {
    if (status === 'IDLE') {
        startGame();
        setClicks(1);
    } else if (status === 'PLAYING') {
        setClicks(prev => prev + 1);
        
        // Show motivation on click if time is running out (less than 5 seconds)
        // If duration is 5s, it shows from start (which is fine, "under 5 sec" was the request)
        if (timeLeft < 5) {
             const msgs = ["ALMOST THERE!", "FASTER!", "GO GO GO!", "DON'T STOP!", "MAX SPEED!", "PUSH IT!", "LIGHTSPEED!", "HYPERDRIVE!"];
             setMotivation(msgs[Math.floor(Math.random() * msgs.length)]);
        }
    }
  };

  useEffect(() => {
    if (status === 'RESULT') {
        const cps = clicks / selectedDuration;
        if (cps > bestScore) {
            setBestScore(cps);
        }
    }
  }, [status, clicks, selectedDuration, bestScore]);

  const resetGame = () => {
    setStatus('IDLE');
    setClicks(0);
    setTimeLeft(selectedDuration);
    setMotivation('');
  };

  return (
    <div className="w-full h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-900 transition-colors duration-300 relative overflow-hidden select-none fixed inset-0">
      
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none opacity-5 dark:opacity-10 flex items-center justify-center">
         <span className="text-[20rem] font-black text-gray-900 dark:text-gray-100 animate-pulse">⚡</span>
      </div>

      {/* Header */}
      <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-20 pointer-events-none sticky-header-protection">
        <h1 className="text-4xl font-black text-gray-900 dark:text-white pointer-events-auto">
          Click Speed
        </h1>
        {bestScore > 0 && (
          <div className="bg-white dark:bg-gray-800 px-4 py-2 rounded-xl shadow-md border border-gray-100 dark:border-gray-700 pointer-events-auto">
            <span className="text-gray-900 dark:text-white font-bold">🏆 Best: {bestScore.toFixed(1)} CPS</span>
          </div>
        )}
      </div>

      {/* Main Game Area */}
      <div className="z-10 flex flex-col items-center gap-8 w-full max-w-md px-4">
        
        {/* Timer & Score Display */}
        <div className="flex gap-8 text-center bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm p-4 rounded-2xl border border-gray-200 dark:border-gray-700 w-full justify-center">
            <div className="flex flex-col">
                <span className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Time</span>
                <span className={`text-3xl font-black font-mono ${timeLeft < 2 ? 'text-red-500 animate-pulse' : 'text-gray-900 dark:text-white'}`}>{timeLeft.toFixed(2)}s</span>
            </div>
            <div className="w-px bg-gray-300 dark:bg-gray-600"></div>
            <div className="flex flex-col">
                <span className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Clicks</span>
                <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500 font-mono">{clicks}</span>
            </div>
        </div>

        {/* Duration Selector (Only in IDLE) */}
        {status === 'IDLE' && (
            <div className="flex gap-2">
                {DURATIONS.map(dur => (
                    <button
                        key={dur}
                        onClick={() => { setSelectedDuration(dur); setTimeLeft(dur); }}
                        className={`px-4 py-2 rounded-lg font-bold text-sm transition-all ${
                            selectedDuration === dur 
                            ? 'bg-blue-500 text-white shadow-lg scale-105' 
                            : 'bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                        }`}
                    >
                        {dur}s
                    </button>
                ))}
            </div>
        )}

        {/* Interaction Area */}
        {status !== 'RESULT' ? (
            <div className="relative flex items-center justify-center">
                
                {/* SVG Progress Circle */}
                {status === 'PLAYING' && (
                    <div className="absolute inset-[-20px] pointer-events-none">
                        <svg className="w-[300px] h-[300px] rotate-[-90deg]">
                            <circle
                                cx="150"
                                cy="150"
                                r="140"
                                stroke="currentColor"
                                strokeWidth="8"
                                fill="transparent"
                                className="text-gray-200 dark:text-gray-800"
                            />
                            <circle
                                cx="150"
                                cy="150"
                                r="140"
                                stroke="currentColor"
                                strokeWidth="8"
                                fill="transparent"
                                strokeLinecap="round"
                                className="text-blue-500 transition-all duration-100 ease-linear"
                                strokeDasharray={2 * Math.PI * 140}
                                strokeDashoffset={(2 * Math.PI * 140) * (1 - timeLeft / selectedDuration)}
                            />
                        </svg>
                    </div>
                )}

                {/* Motivation Text Overlay - Fixed Position to avoid overlap */}
                {motivation && (
                    <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 whitespace-nowrap z-30 animate-bounce pointer-events-none">
                        <span className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-yellow-500 drop-shadow-xl stroke-white">
                            {motivation}
                        </span>
                    </div>
                )}
                
                <button 
                    onMouseDown={handleClick}
                    className={`
                        w-64 h-64 rounded-full shadow-2xl flex flex-col items-center justify-center transition-all duration-75 active:scale-95 touch-manipulation z-20 relative
                        ${status === 'IDLE' 
                            ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-700 border-4 border-gray-100 dark:border-gray-600 animate-pulse' 
                            : 'bg-gradient-to-br from-blue-500 to-purple-600 text-white border-4 border-white/20 scale-105 shadow-blue-500/50'
                        }
                    `}
                >
                    {status === 'IDLE' ? (
                        <>
                            <span className="text-5xl mb-2">👆</span>
                            <span className="text-xl font-bold">Click to Start</span>
                        </>
                    ) : (
                        <span className="text-6xl font-black">{clicks}</span>
                    )}
                </button>
            </div>
        ) : (
            <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-2xl border border-gray-100 dark:border-gray-700 text-center w-full animate-bounce-in">
                <h2 className="text-2xl font-bold text-gray-500 dark:text-gray-400 mb-2">Score</h2>
                <div className="text-7xl font-black mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">
                    {(clicks / selectedDuration).toFixed(1)} <span className="text-2xl text-gray-400 font-bold">CPS</span>
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-8 font-medium">
                    {clicks} clicks in {selectedDuration} seconds
                </p>
                <button 
                    onClick={resetGame}
                    className="w-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 py-4 rounded-xl font-bold text-lg hover:scale-105 active:scale-95 transition-transform shadow-lg"
                >
                    Try Again
                </button>
            </div>
        )}

        {status === 'PLAYING' && !motivation && (
            <p className="text-gray-400 animate-pulse font-medium">Click as fast as you can!</p>
        )}
      </div>

    </div>
  );
}
