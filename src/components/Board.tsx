import { RefObject } from 'react';
import { Board as BoardType, Player } from '@/lib/gomoku';
import Cell from './Cell';

interface BoardProps {
  board: BoardType;
  winningCells: [number, number][] | null;
  lastMove: { row: number; col: number } | null;
  currentPlayer: Player;
  isGameOver: boolean;
  focusedCell: { row: number; col: number };
  hoveredCell: { row: number; col: number } | null;
  onCellClick: (row: number, col: number) => void;
  onCellHover: (row: number, col: number) => void;
  onCellLeave: () => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
  boardRef: RefObject<HTMLDivElement>;
}

const winningSet = (cells: [number, number][] | null) =>
  new Set(cells?.map(([r, c]) => `${r},${c}`) ?? []);

export default function Board({
  board,
  winningCells,
  lastMove,
  currentPlayer,
  isGameOver,
  focusedCell,
  hoveredCell,
  onCellClick,
  onCellHover,
  onCellLeave,
  onKeyDown,
  boardRef,
}: BoardProps) {
  const winning = winningSet(winningCells);

  return (
    <div
      className="relative rounded-2xl p-4 outline-none select-none"
      style={{
        width: 'min(90vw, 88vh, 600px)',
        aspectRatio: '1',
        background: `
          radial-gradient(ellipse at 20% 25%, rgba(200,140,60,0.2) 0%, transparent 55%),
          radial-gradient(ellipse at 80% 75%, rgba(150,100,35,0.15) 0%, transparent 50%),
          linear-gradient(135deg, #c49340 0%, #a07830 35%, #c8a050 65%, #9a7028 100%)
        `,
        boxShadow:
          'inset 0 0 60px rgba(0,0,0,0.35), 0 12px 48px rgba(0,0,0,0.7), 0 4px 16px rgba(0,0,0,0.5)',
      }}
      tabIndex={0}
      onKeyDown={onKeyDown}
      ref={boardRef}
      aria-label="五目並べ盤面。矢印キーで移動、Enterで石を置く"
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(15, 1fr)',
          width: '100%',
          height: '100%',
        }}
        onMouseLeave={onCellLeave}
      >
        {board.map((row, r) =>
          row.map((cell, c) => {
            const key = `${r},${c}`;
            return (
              <Cell
                key={key}
                row={r}
                col={c}
                value={cell}
                isWinning={winning.has(key)}
                isLastMove={lastMove?.row === r && lastMove?.col === c}
                isFocused={focusedCell.row === r && focusedCell.col === c}
                isHovered={hoveredCell?.row === r && hoveredCell?.col === c}
                currentPlayer={currentPlayer}
                isGameOver={isGameOver}
                onClick={() => onCellClick(r, c)}
                onMouseEnter={() => onCellHover(r, c)}
                onMouseLeave={onCellLeave}
              />
            );
          })
        )}
      </div>
    </div>
  );
}
