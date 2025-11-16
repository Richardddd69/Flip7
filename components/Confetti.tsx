import React from 'react';

const confettiPieces = Array.from({ length: 100 }, (_, i) => i);

const colors = ['#fde047', '#86efac', '#67e8f9', '#a78bfa', '#f472b6'];

const ConfettiPiece: React.FC<{ index: number }> = ({ index }) => {
  const style = {
    left: `${Math.random() * 100}%`,
    animationDelay: `${Math.random() * 5}s`,
    animationDuration: `${3 + Math.random() * 3}s`,
    backgroundColor: colors[index % colors.length],
    transform: `rotate(${Math.random() * 360}deg)`,
    width: `${Math.floor(Math.random() * 8) + 8}px`,
    height: `${Math.floor(Math.random() * 5) + 5}px`,
  };
  return <div className="confetti" style={style}></div>;
};

export const Confetti: React.FC = () => {
  return (
    <>
      <style>{`
        .confetti-container {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          overflow: hidden;
          pointer-events: none;
        }
        .confetti {
          position: absolute;
          top: -20px;
          opacity: 0.8;
          animation: fall linear infinite;
        }
        @keyframes fall {
          to {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }
      `}</style>
      <div className="confetti-container">
        {confettiPieces.map((i) => (
          <ConfettiPiece key={i} index={i} />
        ))}
      </div>
    </>
  );
};
