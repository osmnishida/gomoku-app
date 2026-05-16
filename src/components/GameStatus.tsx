import { Player, WinResult } from '@/lib/gomoku';

interface GameStatusProps {
  currentPlayer: Player;
  winResult: WinResult | null;
  isDraw: boolean;
  moveNumber: number;
}

function StoneIndicator({ player, size = 'md' }: { player: Player; size?: 'sm' | 'md' }) {
  const sz = size === 'sm' ? 'w-4 h-4' : 'w-6 h-6';
  const style =
    player === 'black'
      ? {
          background: 'radial-gradient(circle at 35% 35%, #666, #111, #000)',
          boxShadow: '1px 2px 4px rgba(0,0,0,0.8)',
        }
      : {
          background: 'radial-gradient(circle at 35% 35%, #fff, #e0e0e0, #bbb)',
          boxShadow: '1px 2px 4px rgba(0,0,0,0.4)',
        };
  return <div className={`${sz} rounded-full inline-block`} style={style} />;
}

export default function GameStatus({ currentPlayer, winResult, isDraw, moveNumber }: GameStatusProps) {
  return (
    <div className="flex items-center gap-6 px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-sm">
      <div className="flex items-center gap-2">
        <span className="text-stone-400">手数</span>
        <span className="text-white font-mono font-semibold tabular-nums w-8 text-center">
          {moveNumber}
        </span>
      </div>

      <div className="w-px h-5 bg-white/10" />

      {winResult ? (
        <div className="flex items-center gap-2">
          <StoneIndicator player={winResult.winner} />
          <span className="text-yellow-400 font-semibold">
            {winResult.winner === 'black' ? '黒' : '白'}の勝利！
          </span>
        </div>
      ) : isDraw ? (
        <span className="text-stone-400 font-semibold">引き分け</span>
      ) : (
        <div className="flex items-center gap-2">
          <StoneIndicator player={currentPlayer} />
          <span className="text-white">
            {currentPlayer === 'black' ? '黒' : '白'}の番
          </span>
        </div>
      )}
    </div>
  );
}
