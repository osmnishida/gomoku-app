import { Player } from '@/lib/gomoku';

interface StoneProps {
  player: Player;
  isWinning?: boolean;
  isLastMove?: boolean;
  isPreview?: boolean;
}

const blackStyle = {
  background: 'radial-gradient(circle at 35% 35%, #666 0%, #1a1a1a 50%, #000 100%)',
  boxShadow: '2px 3px 8px rgba(0,0,0,0.8), inset -1px -1px 3px rgba(255,255,255,0.1)',
};

const whiteStyle = {
  background: 'radial-gradient(circle at 35% 35%, #fff 0%, #e8e8e8 50%, #c0c0c0 100%)',
  boxShadow: '2px 3px 8px rgba(0,0,0,0.5), inset -1px -1px 3px rgba(0,0,0,0.1)',
};

export default function Stone({ player, isWinning, isLastMove, isPreview }: StoneProps) {
  const baseStyle = player === 'black' ? blackStyle : whiteStyle;

  const animationClass = isWinning
    ? '[animation:win-pulse_1s_ease-in-out_infinite]'
    : '[animation:stone-place_0.2s_cubic-bezier(0.34,1.56,0.64,1)_forwards]';

  return (
    <div
      className={`absolute inset-[8%] rounded-full ${animationClass} ${isPreview ? 'opacity-40' : ''}`}
      style={baseStyle}
    >
      {isLastMove && !isPreview && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className={`w-[25%] h-[25%] rounded-full ${
              player === 'black' ? 'bg-white/50' : 'bg-black/30'
            }`}
          />
        </div>
      )}
    </div>
  );
}
