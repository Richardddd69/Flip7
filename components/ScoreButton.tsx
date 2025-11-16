import React from 'react';

interface ScoreButtonProps {
  points: number;
  onClick: () => void;
}

export const ScoreButton: React.FC<ScoreButtonProps> = ({ points, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="w-10 h-10 text-sm flex items-center justify-center bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-lg transition-all transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-teal-400"
    >
      +{points}
    </button>
  );
};
