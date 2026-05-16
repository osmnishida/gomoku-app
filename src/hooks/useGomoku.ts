'use client';
import { useState, useCallback } from 'react';
import {
  Board,
  Player,
  WinResult,
  createBoard,
  checkWinner,
  isDraw as checkDraw,
} from '@/lib/gomoku';

export interface MoveRecord {
  board: Board;
  player: Player;
  row: number;
  col: number;
  moveNumber: number;
  winResult: WinResult | null;
  isDraw: boolean;
}

const initialRecord: MoveRecord = {
  board: createBoard(),
  player: 'black',
  row: -1,
  col: -1,
  moveNumber: 0,
  winResult: null,
  isDraw: false,
};

export function useGomoku() {
  const [history, setHistory] = useState<MoveRecord[]>([initialRecord]);
  const [currentStep, setCurrentStep] = useState(0);

  const current = history[currentStep];
  const board = current.board;
  const currentPlayer: Player = currentStep % 2 === 0 ? 'black' : 'white';
  const winResult = current.winResult;
  const drawState = current.isDraw;
  const isGameOver = winResult !== null || drawState;
  const lastMove = current.row >= 0 ? { row: current.row, col: current.col } : null;

  const placeStone = useCallback(
    (row: number, col: number) => {
      if (isGameOver || board[row][col] !== null) return;

      const nextBoard: Board = board.map(r => [...r]);
      nextBoard[row][col] = currentPlayer;

      const win = checkWinner(nextBoard, row, col, currentPlayer);
      const draw = win === null ? checkDraw(nextBoard) : false;

      const record: MoveRecord = {
        board: nextBoard,
        player: currentPlayer,
        row,
        col,
        moveNumber: currentStep + 1,
        winResult: win,
        isDraw: draw,
      };

      setHistory(prev => [...prev.slice(0, currentStep + 1), record]);
      setCurrentStep(prev => prev + 1);
    },
    [board, currentPlayer, currentStep, isGameOver]
  );

  const undo = useCallback(() => {
    if (currentStep > 0) setCurrentStep(s => s - 1);
  }, [currentStep]);

  const reset = useCallback(() => {
    setHistory([initialRecord]);
    setCurrentStep(0);
  }, []);

  const goToStep = useCallback((step: number) => {
    setCurrentStep(step);
  }, []);

  return {
    board,
    currentPlayer,
    moveNumber: currentStep,
    history,
    currentStep,
    winResult,
    isDraw: drawState,
    isGameOver,
    lastMove,
    placeStone,
    undo,
    reset,
    goToStep,
  };
}
