export type Player = 'black' | 'white';
export type CellValue = Player | null;
export type Board = CellValue[][];

export interface WinResult {
  winner: Player;
  winningCells: [number, number][];
}

const BOARD_SIZE = 15;

export function createBoard(): Board {
  return Array.from({ length: BOARD_SIZE }, () => Array(BOARD_SIZE).fill(null));
}

function walkDirection(
  board: Board,
  row: number,
  col: number,
  dr: number,
  dc: number,
  player: Player
): [number, number][] {
  const cells: [number, number][] = [];
  let r = row + dr;
  let c = col + dc;
  while (r >= 0 && r < BOARD_SIZE && c >= 0 && c < BOARD_SIZE && board[r][c] === player) {
    cells.push([r, c]);
    r += dr;
    c += dc;
  }
  return cells;
}

export function checkWinner(
  board: Board,
  row: number,
  col: number,
  player: Player
): WinResult | null {
  const directions: [number, number][] = [
    [0, 1],
    [1, 0],
    [1, 1],
    [1, -1],
  ];

  for (const [dr, dc] of directions) {
    const pos = walkDirection(board, row, col, dr, dc, player);
    const neg = walkDirection(board, row, col, -dr, -dc, player);
    const line: [number, number][] = [...neg.reverse(), [row, col], ...pos];
    if (line.length >= 5) {
      return { winner: player, winningCells: line.slice(0, 5) };
    }
  }
  return null;
}

export function isDraw(board: Board): boolean {
  return board.every(row => row.every(cell => cell !== null));
}
