import React, { useState, useEffect } from 'react';
import { Player } from '../types';
import { Confetti } from './Confetti';
import { RefreshIcon } from './icons/RefreshIcon';
import { useTranslation } from '../hooks/useTranslation';
import { TrophyIcon } from './icons/TrophyIcon';

interface WinnerModalProps {
  winner: Player;
  onPlayAgain: () => void;
  onClose: () => void;
}

export const WinnerModal: React.FC<WinnerModalProps> = ({ winner, onPlayAgain, onClose }) => {
  const { t } = useTranslation();
  const [animationClass, setAnimationClass] = useState('opacity-0 scale-95');

  useEffect(() => {
    const timer = setTimeout(() => setAnimationClass('opacity-100 scale-100'), 10);
    return () => clearTimeout(timer);
  }, []);
  
  const handleClose = () => {
    setAnimationClass('opacity-0 scale-95');
    setTimeout(onClose, 300);
  };

  const handlePlayAgain = () => {
    setAnimationClass('opacity-0 scale-95');
    setTimeout(onPlayAgain, 300);
  };
  
  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 transition-opacity duration-300"
      aria-labelledby="modal-title"
      role="dialog"
      aria-modal="true"
    >
      <Confetti />
      <div className={`bg-slate-800/60 backdrop-blur-lg rounded-2xl shadow-2xl p-8 text-center border-2 border-slate-700/80 max-w-sm w-full mx-4 transform transition-all duration-300 ease-in-out ${animationClass}`}>
        <div className="flex justify-center text-amber-400 mb-4">
          <TrophyIcon />
        </div>
        <h2 id="modal-title" className="text-4xl font-extrabold text-amber-400">
          {t('congratulations')}
        </h2>
        <p className="mt-4 text-slate-300 text-lg">
          <span className="font-bold text-teal-300">{winner.name}</span> {t('winnerMessage')}
        </p>
        <div className="text-7xl font-mono font-bold text-white my-4">{winner.score}</div>
        <p className="text-slate-400 -mt-2">{t('points')}</p>
        
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={handlePlayAgain}
            className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-3 px-6 rounded-lg transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-red-400 flex items-center justify-center gap-2"
            aria-label={t('playAgainAriaLabel')}
          >
            <RefreshIcon />
            {t('playAgain')}
          </button>
          <button
            onClick={handleClose}
            className="w-full bg-slate-600 hover:bg-slate-500 text-white font-bold py-3 px-6 rounded-lg transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-slate-400"
            aria-label={t('closeModalAriaLabel')}
          >
            {t('close')}
          </button>
        </div>
      </div>
    </div>
  );
};
