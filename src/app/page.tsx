'use client';
import { useState, useRef, useCallback } from 'react';
import { Player } from '@/lib/gomoku';
import { useGomoku } from '@/hooks/useGomoku';
import Board from '@/components/Board';
import GameStatus from '@/components/GameStatus';
import Controls from '@/components/Controls';
import MoveHistory from '@/components/MoveHistory';

function CelebrationOverlay({ winner }: { winner: Player }) {
  return (
    <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-50">
      <div
        className="bg-black/85 rounded-2xl px-12 py-8 text-center border border-yellow-400/60"
        style={{ animation: 'celebrate 0.5s cubic-bezier(0.34,1.56,0.64,1) forwards' }}
      >
        <div className="text-5xl mb-3">
          {winner === 'black' ? '⚫' : '⚪'}
        </div>
        <p className="text-2xl font-bold text-yellow-400 mb-1">
          {winner === 'black' ? '黒' : '白'}の勝利！
        </p>
        <p className="text-stone-400 text-sm">下のボタンで新しいゲームを開始</p>
      </div>
    </div>
  );
}

export default function Home() {
  const {
    board,
    currentPlayer,
    moveNumber,
    history,
    currentStep,
    winResult,
    isDraw,
    isGameOver,
    lastMove,
    placeStone,
    undo,
    reset,
    goToStep,
  } = useGomoku();

  const [hoveredCell, setHoveredCell] = useState<{ row: number; col: number } | null>(null);
  const [focusedCell, setFocusedCell] = useState<{ row: number; col: number }>({ row: 7, col: 7 });
  const boardRef = useRef<HTMLDivElement>(null!);

  const handleCellClick = useCallback(
    (row: number, col: number) => {
      placeStone(row, col);
      setFocusedCell({ row, col });
      boardRef.current?.focus();
    },
    [placeStone]
  );

  const handleCellHover = useCallback((row: number, col: number) => {
    setHoveredCell({ row, col });
  }, []);

  const handleCellLeave = useCallback(() => {
    setHoveredCell(null);
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      const { row, col } = focusedCell;
      switch (e.key) {
        case 'ArrowUp':
          e.preventDefault();
          setFocusedCell({ row: Math.max(0, row - 1), col });
          break;
        case 'ArrowDown':
          e.preventDefault();
          setFocusedCell({ row: Math.min(14, row + 1), col });
          break;
        case 'ArrowLeft':
          e.preventDefault();
          setFocusedCell({ row, col: Math.max(0, col - 1) });
          break;
        case 'ArrowRight':
          e.preventDefault();
          setFocusedCell({ row, col: Math.min(14, col + 1) });
          break;
        case 'Enter':
        case ' ':
          e.preventDefault();
          placeStone(row, col);
          break;
      }
    },
    [focusedCell, placeStone]
  );

  return (
    <main className="min-h-screen bg-[#0f0f0f] text-[#f0f0f0] flex flex-col items-center py-8 px-4 gap-5">
      <div className="flex flex-col items-center gap-1">
        <h1 className="text-3xl font-bold tracking-tight">五目並べ</h1>
        <p className="text-stone-500 text-sm">Gomoku — 2人対戦 · 15×15</p>
      </div>

      <GameStatus
        currentPlayer={currentPlayer}
        winResult={winResult}
        isDraw={isDraw}
        moveNumber={moveNumber}
      />

      <div className="flex flex-col lg:flex-row gap-5 items-start">
        <div className="flex flex-col gap-3">
          <Board
            board={board}
            winningCells={winResult?.winningCells ?? null}
            lastMove={lastMove}
            currentPlayer={currentPlayer}
            isGameOver={isGameOver}
            focusedCell={focusedCell}
            hoveredCell={hoveredCell}
            onCellClick={handleCellClick}
            onCellHover={handleCellHover}
            onCellLeave={handleCellLeave}
            onKeyDown={handleKeyDown}
            boardRef={boardRef}
          />
          <Controls
            onReset={reset}
            onUndo={undo}
            canUndo={currentStep > 0}
            isGameOver={isGameOver}
          />
        </div>

        <MoveHistory
          history={history}
          currentStep={currentStep}
          onGoToStep={goToStep}
        />
      </div>

      {winResult && <CelebrationOverlay winner={winResult.winner} />}
    </main>
  );
}
