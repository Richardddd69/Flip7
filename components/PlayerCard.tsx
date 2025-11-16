import React, { useState, useEffect } from 'react';
import { Player } from '../types';
import { XCircleIcon } from './icons/XCircleIcon';
import { useTranslation } from '../hooks/useTranslation';

interface PlayerCardProps {
  player: Player;
  isWinner: boolean;
  onScoreUpdate: (playerId: number, points: number) => void;
  onResetPlayer: (playerId: number) => void;
  onNameChange: (playerId: number, newName: string) => void;
}

export const PlayerCard: React.FC<PlayerCardProps> = ({ player, isWinner, onScoreUpdate, onResetPlayer, onNameChange }) => {
  const { t } = useTranslation();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(player.name);
  const [customPoints, setCustomPoints] = useState('');

  useEffect(() => {
    setName(player.name);
  }, [player.name]);

  const handleNameSubmit = () => {
    if (name.trim()) {
      onNameChange(player.id, name.trim());
    } else {
      setName(player.name); // Revert if empty
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleNameSubmit();
    } else if (e.key === 'Escape') {
      setName(player.name);
      setIsEditing(false);
    }
  };

  const handleCustomPointsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const pointsToAdd = parseInt(customPoints, 10);
    if (!isNaN(pointsToAdd) && pointsToAdd >= 0) {
      onScoreUpdate(player.id, pointsToAdd);
      setCustomPoints('');
    }
  };

  const cardClasses = `
    bg-slate-800/60 backdrop-blur-sm rounded-xl shadow-lg p-4 flex flex-col items-center gap-2
    transition-all duration-300 relative border-2
    ${isWinner ? 'border-amber-400 animate-pulse-glow' : 'border-slate-700/80'}
  `;

  const pointsToGo = 200 - player.score;

  return (
    <div className={cardClasses}>
      <button 
        onClick={() => onResetPlayer(player.id)} 
        className="absolute top-3 right-3 text-slate-500 hover:text-red-500 transition-colors focus:outline-none focus:ring-2 focus:ring-red-400 rounded-full"
        aria-label={t('resetPlayerAriaLabel', { playerName: player.name })}
      >
        <XCircleIcon />
      </button>

      {isWinner && (
        <div className="absolute top-3 left-3 text-amber-300 text-xs font-bold uppercase tracking-wider bg-amber-900/50 px-2 py-1 rounded-full">{t('winnerTitle')}</div>
      )}

      <div className="mt-2 h-8 flex items-center justify-center w-full">
        {isEditing ? (
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onBlur={handleNameSubmit}
            onKeyDown={handleKeyDown}
            autoFocus
            className="text-2xl font-bold text-white text-center bg-slate-700/80 rounded-md p-1 w-full max-w-[90%] outline-none focus:ring-2 focus:ring-teal-500"
            aria-label={t('editNameAriaLabel', { playerName: player.name })}
          />
        ) : (
          <h2
            className="text-2xl font-bold text-white cursor-pointer hover:text-teal-300 transition-colors truncate px-2"
            onClick={() => setIsEditing(true)}
            title={t('editNameTooltip')}
          >
            {player.name}
          </h2>
        )}
      </div>
      
      <div className="text-6xl font-mono font-extrabold text-teal-400 my-1">
        <span key={player.score} className="inline-block animate-score-pop">{player.score}</span>
      </div>
      <p className="text-slate-500 text-xs -mt-2">
        {pointsToGo > 0 ? t('pointsToGo', { points: pointsToGo }) : t('goalReached')}
      </p>
      <p className="text-slate-400 text-sm mb-2">{t('gamesPlayed')}: {player.gamesPlayed}</p>
      
      <form onSubmit={handleCustomPointsSubmit} className="w-full flex gap-2 mt-auto">
        <input
          type="number"
          value={customPoints}
          onChange={(e) => setCustomPoints(e.target.value)}
          placeholder={t('customPointsPlaceholder')}
          className="flex-grow w-full bg-slate-700/80 text-white rounded-lg p-2 text-center outline-none focus:ring-2 focus:ring-teal-500 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
          aria-label={t('customPointsAriaLabel', { playerName: player.name })}
        />
        <button
          type="submit"
          className="flex-shrink-0 bg-sky-600 hover:bg-sky-500 border border-sky-500/50 text-white font-bold py-2 px-4 rounded-lg transition-all transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-sky-400"
          aria-label={t('addCustomPointsAriaLabel')}
        >
          {t('add')}
        </button>
      </form>
    </div>
  );
};
