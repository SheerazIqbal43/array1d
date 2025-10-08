import React from 'react';

interface Array1DVisualizerProps {
  array: (string | number)[];
  highlightIndex?: number | null;
  manipulatedIndex?: number | null;
  foundIndex?: number | null;
  animationDelay?: number;
}

export const Array1DVisualizer: React.FC<Array1DVisualizerProps> = ({ array, highlightIndex, manipulatedIndex, foundIndex, animationDelay = 100 }) => {
  return (
    <div className="flex flex-wrap justify-center items-center gap-2 p-4 bg-sky-200 rounded-lg shadow-inner min-h-[80px]">
      {array.map((value, index) => {
        const isFound = index === foundIndex;
        const isHighlighted = index === highlightIndex && !isFound;
        const isManipulated = index === manipulatedIndex;
        
        let dynamicClass = 'bg-white text-sky-800';
        if (isFound) {
            dynamicClass = 'bg-yellow-400 text-black ring-4 ring-yellow-500 scale-110';
        } else if (isHighlighted) {
            dynamicClass = 'bg-green-400 text-white ring-4 ring-green-500';
        }

        return (
            <div key={index} className="flex flex-col items-center transition-transform duration-300 transform hover:scale-110">
              <div 
                className={`w-16 h-16 flex justify-center items-center font-mono text-xl font-bold rounded-md border-2 border-sky-500 transition-all duration-300 ${dynamicClass} ${isManipulated ? 'animate-flash' : ''}`}
                style={{ animationDelay: `${animationDelay * (index + 1)}ms`, opacity: 0, animationName: isManipulated ? 'flash, pop-in' : 'pop-in', animationFillMode: 'forwards' }}
              >
                {value}
              </div>
              <span className="text-sm font-semibold mt-1 text-gray-600">[{index}]</span>
            </div>
        );
      })}
      <style>{`
        @keyframes pop-in {
          0% { transform: scale(0.5); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes flash {
          50% {
            background-color: #facc15; /* yellow-400 */
            transform: scale(1.15);
            border-color: #eab308; /* yellow-500 */
          }
        }
        .animate-flash {
          animation: flash 0.5s ease-out;
        }
      `}</style>
    </div>
  );
};

interface Array2DVisualizerProps {
  matrix: (string | number)[][];
  highlightCoords?: { row: number; col: number } | null;
  manipulatedCoords?: { row: number; col: number } | null;
}

export const Array2DVisualizer: React.FC<Array2DVisualizerProps> = ({ matrix, highlightCoords, manipulatedCoords }) => {
  return (
    <div className="flex flex-col gap-2 p-4 bg-sky-200 rounded-lg shadow-inner">
      {matrix.map((row, rowIndex) => (
        <div key={rowIndex} className="flex justify-center gap-2">
          {row.map((value, colIndex) => {
             const isHighlighted = highlightCoords?.row === rowIndex && highlightCoords?.col === colIndex;
             const isManipulated = manipulatedCoords?.row === rowIndex && manipulatedCoords?.col === colIndex;
            return (
                <div key={`${rowIndex}-${colIndex}`} className="flex flex-col items-center">
                  <div 
                    className={`w-16 h-16 flex justify-center items-center font-mono text-xl font-bold rounded-md border-2 border-sky-500 transition-all duration-300 ${isHighlighted ? 'bg-green-400 text-white ring-4 ring-green-500' : 'bg-white text-sky-800'} ${isManipulated ? 'animate-flash' : ''}`}
                  >
                    {value}
                  </div>
                  <span className="text-xs font-semibold mt-1 text-gray-600">[{rowIndex}][{colIndex}]</span>
                </div>
            )
          })}
        </div>
      ))}
       <style>{`
        @keyframes flash {
          50% {
            background-color: #facc15; /* yellow-400 */
            transform: scale(1.15);
            border-color: #eab308; /* yellow-500 */
          }
        }
        .animate-flash {
          animation: flash 0.5s ease-out;
        }
      `}</style>
    </div>
  );
};