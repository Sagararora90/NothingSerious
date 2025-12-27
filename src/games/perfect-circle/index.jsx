import { useState, useRef, useEffect, useMemo } from 'react';

export default function PerfectCircle() {
  const [points, setPoints] = useState([]);
  const [status, setStatus] = useState('IDLE'); // IDLE, DRAWING, ANALYZING, RESULT
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [stats, setStats] = useState(null);
  const [bestScore, setBestScore] = useState(0);
  const [penColor, setPenColor] = useState('#3b82f6');
  const [penSize, setPenSize] = useState(4);
  const [showSettings, setShowSettings] = useState(false);
  const canvasRef = useRef(null);
  const isDrawingRef = useRef(false);
  const cursorRef = useRef(null);

  const MIN_POINTS = 30;

  const colors = [
    { name: 'Blue', value: '#3b82f6' },
    { name: 'Purple', value: '#a855f7' },
    { name: 'Pink', value: '#ec4899' },
    { name: 'Red', value: '#ef4444' },
    { name: 'Orange', value: '#f97316' },
    { name: 'Yellow', value: '#eab308' },
    { name: 'Green', value: '#10b981' },
    { name: 'Cyan', value: '#06b6d4' },
    { name: 'White', value: '#ffffff' },
    { name: 'Black', value: '#000000' },
  ];

  const penSizes = [
    { name: 'Thin', value: 2 },
    { name: 'Normal', value: 4 },
    { name: 'Bold', value: 8 },
  ];

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === 'Space' && status === 'RESULT') {
        e.preventDefault();
        resetGame();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [status]);

  const getCoordinates = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    
    let clientX, clientY;
    if (e.touches && e.touches[0]) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }
    
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY
    };
  };

  const calculateCircleMetrics = (currentPoints) => {
    if (currentPoints.length < 5) return { score: 0, center: null, radius: 0 };

    // 1. Calculate center
    const center = currentPoints.reduce(
      (a, p) => ({ x: a.x + p.x, y: a.y + p.y }),
      { x: 0, y: 0 }
    );
    center.x /= currentPoints.length;
    center.y /= currentPoints.length;

    // 2. Calculate distances from center
    const distances = currentPoints.map((p) =>
      Math.hypot(p.x - center.x, p.y - center.y)
    );
    const avgRadius =
      distances.reduce((a, b) => a + b, 0) / distances.length;

    // 3. Calculate error (RMSE)
    const variance =
      distances.reduce((a, d) => a + (d - avgRadius) ** 2, 0) /
      distances.length;
    const rmse = Math.sqrt(variance);
    const normalizedError = rmse / avgRadius;

    // 4. Score calculation - lenient scoring
    let currentScore = 100 * Math.exp(-4 * normalizedError);
    currentScore = Math.max(0, Math.min(100, currentScore));

    return { score: currentScore, center, radius: avgRadius };
  };

  const handleStart = (e) => {
    e.preventDefault();
    if (status === 'ANALYZING' || showSettings) return;
    
    const coords = getCoordinates(e);
    if (!coords) return;
    
    isDrawingRef.current = true;
    setStatus('DRAWING');
    setPoints([coords]);
    setScore(0);
    setStats(null);
  };

  const handleMove = (e) => {
    e.preventDefault();
    if (!isDrawingRef.current || status !== 'DRAWING') return;
    
    const coords = getCoordinates(e);
    if (!coords) return;
    
    const newPoints = [...points, coords];
    setPoints(newPoints);

    // Real-time scoring every few points to keep performance high
    if (newPoints.length > 10 && newPoints.length % 3 === 0) {
        const metrics = calculateCircleMetrics(newPoints);
        setScore(Math.round(metrics.score));
    }
  };

  const handleEnd = (e) => {
    e.preventDefault();
    if (!isDrawingRef.current || status !== 'DRAWING') return;
    
    isDrawingRef.current = false;
    
    if (points.length < MIN_POINTS) {
      setFeedback("Too small!");
      setScore(0);
      setStatus('RESULT');
      return;
    }

    setStatus('ANALYZING');
    
    // Final Calculation with closure penalty
    const metrics = calculateCircleMetrics(points);
    let finalScore = metrics.score;

    // Closure penalty
    const start = points[0];
    const end = points[points.length - 1];
    const closure = Math.hypot(start.x - end.x, start.y - end.y);
    const closurePenalty = (closure / metrics.radius) * 15;
    
    finalScore = Math.max(0, finalScore - closurePenalty);
    finalScore = Math.round(finalScore * 10) / 10;

    setScore(finalScore);
    if (finalScore > bestScore) {
      setBestScore(finalScore);
    }
    setStats({ center: metrics.center, radius: metrics.radius });
    
    // Feedback
    if (finalScore >= 95) setFeedback("UNREAL! 🤯");
    else if (finalScore >= 90) setFeedback("Incredible! 🤩");
    else if (finalScore >= 80) setFeedback("Great job! 🔥");
    else if (finalScore >= 70) setFeedback("Not bad! 👍");
    else if (finalScore >= 50) setFeedback("Getting there... 🤔");
    else if (finalScore >= 30) setFeedback("Keep it going! 🤔");
    else if (finalScore >= 10) setFeedback("woop! 🤔");
    else setFeedback("Oops! 😅");

    setStatus('RESULT');
  };

  const resetGame = () => {
    setPoints([]);
    setStatus('IDLE');
    setScore(0);
    setFeedback('');
    setStats(null);
    isDrawingRef.current = false;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      drawCanvas();
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    return () => window.removeEventListener('resize', resizeCanvas);
  }, []);

  useEffect(() => {
    drawCanvas();
  }, [points, stats, score, penColor, penSize]);

  const drawCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw Ideal Circle
    if (stats && status === 'RESULT') {
      ctx.beginPath();
      ctx.arc(stats.center.x, stats.center.y, stats.radius, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(128, 128, 128, 0.3)'; // Discrete gray for guides
      ctx.lineWidth = 2;
      ctx.setLineDash([10, 10]);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Draw User Path
    if (points.length > 1) {
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i].x, points[i].y);
      }
      
      // Chalk/Marker style
      ctx.strokeStyle = penColor;
      ctx.lineWidth = penSize;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      
      // Shadow to simulate chalk/marker thickness/bleed
      ctx.shadowBlur = 2;
      ctx.shadowColor = penColor;
      
      ctx.stroke();
      ctx.shadowBlur = 0;
    }
  };



  const updateCursor = (e) => {
    if (cursorRef.current) {
        const { clientX, clientY } = e.touches ? e.touches[0] : e;
        cursorRef.current.style.transform = `translate(${clientX}px, ${clientY}px)`;
    }
  };

  return (
    <div 
        className={`relative w-full h-screen flex flex-col items-center justify-center overflow-hidden transition-colors duration-500
        bg-[#f0f2f5] dark:bg-[#1a1a1a] cursor-none
        `}
        onMouseMove={updateCursor}
        onTouchMove={updateCursor}
    >
      
      {/* Custom Crosshair Cursor */}
      <div 
        ref={cursorRef} 
        className="fixed top-0 left-0 w-8 h-8 pointer-events-none z-50 -ml-4 -mt-4 mix-blend-difference"
      >
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white"></div>
        <div className="absolute left-1/2 top-0 h-full w-0.5 bg-white"></div>
      </div>

      {/* Board Texture Overlay for realism */}
      <div className="absolute inset-0 opacity-5 pointer-events-none bg-noise z-0 mix-blend-overlay"></div>

      {/* Real-time Center Score & Feedback Overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10 gap-8">
            
            {/* Score */}
            {(status === 'DRAWING' || status === 'RESULT') && (
                 <div className={`text-9xl font-black tabular-nums tracking-tighter transition-all duration-300
                    ${status === 'RESULT' ? 'scale-125' : 'scale-90 opacity-50'}
                    text-gray-900 dark:text-white/90
                `}>
                    {Math.round(score)}%
                </div>
            )}

            {/* Result Details */}
            {status === 'RESULT' && (
                 <div className="flex flex-col items-center gap-6 animate-fade-in pointer-events-auto">
                    <div className="text-3xl font-bold uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-gray-600 to-gray-900 dark:from-gray-300 dark:to-white">
                        {feedback}
                    </div>
                    <button 
                        onClick={resetGame}
                        className="bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-10 py-4 rounded-full font-bold text-xl shadow-2xl hover:scale-105 active:scale-95 transition-all outline-none focus:ring-4 ring-offset-2 ring-gray-500"
                    >
                        Try Again
                    </button>
                 </div>
            )}
      </div>

      {/* Header Controls */}
      <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-20 pointer-events-none">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200 pointer-events-auto opacity-50 hover:opacity-100 transition-opacity">
          Perfect Circle
        </h1>
        
        <div className="flex gap-4 pointer-events-auto">
             {/* Restart Hint */}
             {/* Restart Hint removed from header, moved to center */}
            
            {/* Settings Toggle */}
            <button
                onClick={() => setShowSettings(!showSettings)}
                className="bg-white/80 dark:bg-gray-800/80 backdrop-blur p-3 rounded-full shadow-sm hover:shadow-md transition-all text-xl"
            >
                🎨
            </button>
        </div>
      </div>

      {/* Settings Panel */}
      {showSettings && (
        <div className="absolute top-20 right-6 z-30 bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl p-6 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 w-72 animate-fade-in origin-top-right pointer-events-auto">
          <div className="mb-4">
            <label className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2 block">Chalk Color</label>
            <div className="grid grid-cols-5 gap-2">
              {colors.map((color) => (
                <button
                  key={color.value}
                  onClick={() => {
                    setPenColor(color.value);
                    setTimeout(() => setShowSettings(false), 300);
                  }}
                  className={`w-10 h-10 rounded-full border-2 transition-all hover:scale-110 ${
                    penColor === color.value ? 'border-gray-900 dark:border-white scale-110' : 'border-transparent'
                  }`}
                  style={{ backgroundColor: color.value }}
                />
              ))}
            </div>
          </div>
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2 block">Thickness</label>
            <div className="flex gap-2">
              {penSizes.map((size) => (
                <button
                  key={size.value}
                  onClick={() => {
                    setPenSize(size.value);
                    setTimeout(() => setShowSettings(false), 300);
                  }}
                  className={`flex-1 py-2 rounded-lg font-bold text-sm transition-colors ${
                      penSize === size.value 
                      ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900' 
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                  }`}
                >
                  {size.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full cursor-none touch-none z-0"
        onMouseDown={handleStart}
        onMouseMove={handleMove}
        onMouseUp={handleEnd}
        onMouseLeave={handleEnd}
        onTouchStart={handleStart}
        onTouchMove={handleMove}
        onTouchEnd={handleEnd}
        onTouchCancel={handleEnd}
      />
      
      {/* Starting Hint */}
      {status === 'IDLE' && (
        <div className="absolute pointer-events-none animate-pulse text-gray-400 dark:text-gray-600 text-xl font-medium tracking-wide">
            Draw a circle
        </div>
      )}

    </div>
  );
}