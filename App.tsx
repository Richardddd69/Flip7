
import React, { useState, useMemo, useEffect } from 'react';
import { Player } from './types';
import { PlayerCard } from './components/PlayerCard';
import { RefreshIcon } from './components/icons/RefreshIcon';
import { UndoIcon } from './components/icons/UndoIcon';
import { WinnerModal } from './components/WinnerModal';
import { useTranslation } from './hooks/useTranslation';
import { LanguageSelector } from './components/LanguageSelector';
import { PlusIcon } from './components/icons/PlusIcon';
import { MinusIcon } from './components/icons/MinusIcon';
import { LayoutSelector } from './components/LayoutSelector';

type Layout = 'grid' | 'row' | 'column';

const App: React.FC = () => {
  const { t } = useTranslation();

  const getInitialPlayers = (): Player[] => [
    { id: 1, name: `${t('player')} 1`, score: 0, gamesPlayed: 0 },
    { id: 2, name: `${t('player')} 2`, score: 0, gamesPlayed: 0 },
    { id: 3, name: `${t('player')} 3`, score: 0, gamesPlayed: 0 },
    { id: 4, name: `${t('player')} 4`, score: 0, gamesPlayed: 0 },
  ];

  const [players, setPlayers] = useState<Player[]>(getInitialPlayers());
  const [lastMove, setLastMove] = useState<Player[] | null>(null);
  const [winner, setWinner] = useState<Player | null>(null);
  const [winnerAcknowledged, setWinnerAcknowledged] = useState(false);
  const [layout, setLayout] = useState<Layout>('grid');

  useEffect(() => {
    setPlayers(currentPlayers => 
      currentPlayers.map((p, i) => {
        const defaultNamePattern = /^(Player|Jugador|Spieler) \d+$/;
        if (defaultNamePattern.test(p.name) || p.name.startsWith(t('player'))) {
          return { ...p, name: `${t('player')} ${i + 1}` };
        }
        return p;
      })
    );
  }, [t]);

  useEffect(() => {
    if (winner || winnerAcknowledged) return;

    for (const player of players) {
      if (player.score >= 200) {
        setWinner(player);
        break;
      }
    }
  }, [players, winner, winnerAcknowledged]);

  const handleScoreUpdate = (playerId: number, points: number) => {
    setLastMove(players);
    setPlayers(prevPlayers =>
      prevPlayers.map(player =>
        player.id === playerId ? { ...player, score: player.score + points, gamesPlayed: player.gamesPlayed + 1 } : player
      )
    );
  };
  
  const handleNameChange = (playerId: number, newName: string) => {
    setPlayers(prevPlayers =>
      prevPlayers.map(player =>
        player.id === playerId ? { ...player, name: newName } : player
      )
    );
    setLastMove(null);
  }

  const handleResetPlayer = (playerId: number) => {
    setLastMove(null);
    setPlayers(prevPlayers =>
      prevPlayers.map(player =>
        player.id === playerId ? { ...player, score: 0, gamesPlayed: 0 } : player
      )
    );
    setWinner(null);
    setWinnerAcknowledged(false);
  };

  const handleResetAll = () => {
    setLastMove(null);
    setPlayers(getInitialPlayers());
    setWinner(null);
    setWinnerAcknowledged(false);
  };
  
  const handleCloseModal = () => {
    setWinner(null);
    setWinnerAcknowledged(true);
  };

  const handleUndo = () => {
    if (lastMove) {
      setPlayers(lastMove);
      setLastMove(null);
      setWinner(null);
      setWinnerAcknowledged(false);
    }
  };

  const handleAddPlayer = () => {
    if (players.length >= 8) return;
    setLastMove(players);
    const newPlayer: Player = {
      id: Date.now(),
      name: `${t('player')} ${players.length + 1}`,
      score: 0,
      gamesPlayed: 0,
    };
    setPlayers([...players, newPlayer]);
  };

  const handleRemovePlayer = () => {
    if (players.length <= 2) return;
    setLastMove(players);
    setPlayers(players.slice(0, -1));
  };

  const winningScore = useMemo(() => {
    if (players.every(p => p.score === 0)) {
      return -1; // No winner if all scores are 0
    }
    return Math.max(...players.map(p => p.score));
  }, [players]);

  const layoutClasses = {
    grid: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4',
    row: 'flex overflow-x-auto gap-4 py-4 scrollbar-thin',
    column: 'flex flex-col items-center gap-4 w-full max-w-md mx-auto',
  };

  return (
    <div className="bg-transparent text-white min-h-screen p-4 flex flex-col items-center justify-start">
      <LanguageSelector />
      <div className="container mx-auto relative mt-12 sm:mt-0">
        <header className="text-center mb-6">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-sky-400 drop-shadow-lg">
            {t('title')}
          </h1>
          <p className="text-slate-400 mt-1 text-base">{t('subtitle')}</p>
        </header>
        
        <LayoutSelector layout={layout} setLayout={setLayout} />

        <main className={layoutClasses[layout]}>
          {players.map((player, index) => (
            <div 
              key={player.id} 
              className={`animate-fade-in-scale ${layout === 'row' ? 'w-72 sm:w-80 flex-shrink-0' : 'w-full'}`} 
              style={{ animationDelay: `${index * 75}ms`}}
            >
              <PlayerCard
                player={player}
                isWinner={player.score > 0 && player.score === winningScore}
                onScoreUpdate={handleScoreUpdate}
                onResetPlayer={handleResetPlayer}
                onNameChange={handleNameChange}
              />
            </div>
          ))}
        </main>
        
        <footer className="text-center mt-8">
            <div className="flex justify-center items-center flex-wrap gap-4">
                <button
                    onClick={handleUndo}
                    disabled={!lastMove}
                    className="bg-gray-600/70 backdrop-blur-sm hover:bg-gray-500/80 border border-gray-500/50 text-white font-bold py-3 px-6 rounded-lg transition-all transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-gray-400 flex items-center gap-2 disabled:bg-slate-700/50 disabled:text-slate-500 disabled:cursor-not-allowed disabled:transform-none disabled:border-slate-600"
                    aria-label={t('undoAriaLabel')}
                >
                    <UndoIcon />
                    {t('undo')}
                </button>
                <button
                    onClick={handleResetAll}
                    className="bg-red-600/70 backdrop-blur-sm hover:bg-red-500/80 border border-red-500/50 text-white font-bold py-3 px-6 rounded-lg transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-red-400 flex items-center gap-2"
                    aria-label={t('resetGameAriaLabel')}
                >
                    <RefreshIcon />
                    {t('resetGame')}
                </button>
            </div>
            <div className="flex justify-center items-center gap-4 mt-4">
              <button
                onClick={handleAddPlayer}
                disabled={players.length >= 8}
                className="bg-green-600/70 backdrop-blur-sm hover:bg-green-500/80 border border-green-500/50 text-white font-bold py-3 px-6 rounded-lg transition-all transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-green-400 flex items-center gap-2 disabled:bg-slate-700/50 disabled:text-slate-500 disabled:cursor-not-allowed disabled:transform-none disabled:border-slate-600"
                aria-label={t('addPlayerAriaLabel')}
              >
                <PlusIcon />
                {t('addPlayer')}
              </button>
              <button
                onClick={handleRemovePlayer}
                disabled={players.length <= 2}
                className="bg-yellow-600/70 backdrop-blur-sm hover:bg-yellow-500/80 border border-yellow-500/50 text-white font-bold py-3 px-6 rounded-lg transition-all transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-yellow-400 flex items-center gap-2 disabled:bg-slate-700/50 disabled:text-slate-500 disabled:cursor-not-allowed disabled:transform-none disabled:border-slate-600"
                aria-label={t('removePlayerAriaLabel')}
              >
                <MinusIcon />
                {t('removePlayer')}
              </button>
            </div>
        </footer>
      </div>
      {winner && (
        <WinnerModal 
          winner={winner} 
          onPlayAgain={handleResetAll} 
          onClose={handleCloseModal} 
        />
      )}
    </div>
  );
};

export default App;