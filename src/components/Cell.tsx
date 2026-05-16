import { memo } from 'react';
import { CellValue, Player } from '@/lib/gomoku';
import Stone from './Stone';

interface CellProps {
  row: number;
  col: number;
  value: CellValue;
  isWinning: boolean;
  isLastMove: boolean;
  isFocused: boolean;
  isHovered: boolean;
  currentPlayer: Player;
  isGameOver: boolean;
  onClick: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

const BOARD_SIZE = 15;

const Cell = memo(function Cell({
  row,
  col,
  value,
  isWinning,
  isLastMove,
  isFocused,
  isHovered,
  currentPlayer,
  isGameOver,
  onClick,
  onMouseEnter,
  onMouseLeave,
}: CellProps) {
  const isTop = row === 0;
  const isBottom = row === BOARD_SIZE - 1;
  const isLeft = col === 0;
  const isRight = col === BOARD_SIZE - 1;

  return (
    <div
      className="relative aspect-square cursor-pointer"
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {/* 横線 */}
      <div
        className="absolute top-1/2 -translate-y-1/2 bg-stone-600/70"
        style={{
          left: isLeft ? '50%' : '0',
          right: isRight ? '50%' : '0',
          height: '1px',
        }}
      />
      {/* 縦線 */}
      <div
        className="absolute left-1/2 -translate-x-1/2 bg-stone-600/70"
        style={{
          top: isTop ? '50%' : '0',
          bottom: isBottom ? '50%' : '0',
          width: '1px',
        }}
      />

      {/* 星点（天元・星） */}
      {((row === 7 && col === 7) ||
        (row === 3 && col === 3) ||
        (row === 3 && col === 11) ||
        (row === 11 && col === 3) ||
        (row === 11 && col === 11)) && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[14%] h-[14%] rounded-full bg-stone-600/80" />
      )}

      {/* 石 or プレビュー */}
      {value !== null ? (
        <Stone player={value} isWinning={isWinning} isLastMove={isLastMove} />
      ) : isHovered && !isGameOver ? (
        <Stone player={currentPlayer} isPreview />
      ) : null}

      {/* キーボードフォーカスリング */}
      {isFocused && (
        <div className="absolute inset-[15%] rounded-full ring-2 ring-yellow-400 ring-offset-1 ring-offset-transparent z-10 pointer-events-none" />
      )}
    </div>
  );
});

export default Cell;
