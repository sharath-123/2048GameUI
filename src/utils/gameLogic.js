
export const generateEmptyBoard = (size = 4) => {
  return Array.from({ length: size }, () => Array.from({ length: size }, () => 0));
};


export const cloneBoard = (board) => board.map(r => r.slice());


export const addRandomTile = (board) => {
  const b = cloneBoard(board);
  const empties = [];
  b.forEach((row, r) => row.forEach((v, c) => {
    if (v === 0) empties.push([r, c]);
  }));
  if (empties.length === 0) return b;
  const [r, c] = empties[Math.floor(Math.random() * empties.length)];
  b[r][c] = Math.random() < 0.9 ? 2 : 4;
  return b;
};


const compressRow = (row) => {
  const newRow = row.filter(v => v !== 0);
  let scoreGain = 0;
  for (let i = 0; i < newRow.length - 1; i++) {
    if (newRow[i] === newRow[i + 1]) {
      newRow[i] *= 2;
      scoreGain += newRow[i];
      newRow.splice(i + 1, 1);
    }
  }
  while (newRow.length < row.length) newRow.push(0);
  return { row: newRow, scoreGain };
};


export const moveLeft = (board) => {
  const b = cloneBoard(board);
  const size = b.length;
  let moved = false;
  let totalGain = 0;

  for (let r = 0; r < size; r++) {
    const { row, scoreGain } = compressRow(b[r]);
    if (row.some((v, i) => v !== b[r][i])) moved = true;
    totalGain += scoreGain;
    b[r] = row;
  }
  return { board: b, moved, scoreGain: totalGain };
};

export const moveRight = (board) => {
  const b = cloneBoard(board).map(r => r.slice().reverse());
  const res = moveLeft(b);
  return {
    board: res.board.map(r => r.slice().reverse()),
    moved: res.moved,
    scoreGain: res.scoreGain
  };
};

const transpose = (board) => {
  const size = board.length;
  const b = generateEmptyBoard(size);
  for (let r = 0; r < size; r++)
    for (let c = 0; c < size; c++)
      b[r][c] = board[c][r];
  return b;
};

export const moveUp = (board) => {
  const t = transpose(board);
  const res = moveLeft(t);
  return { board: transpose(res.board), moved: res.moved, scoreGain: res.scoreGain };
};

export const moveDown = (board) => {
  const t = transpose(board).map(r => r.slice().reverse());
  const res = moveLeft(t);
  return { board: transpose(res.board.map(r => r.slice().reverse())), moved: res.moved, scoreGain: res.scoreGain };
};


export const hasMovesLeft = (board) => {
  // Any empty?
  for (let r = 0; r < board.length; r++)
    for (let c = 0; c < board.length; c++)
      if (board[r][c] === 0) return true;


  for (let r = 0; r < board.length; r++)
    for (let c = 0; c < board.length; c++) {
      const v = board[r][c];
      if (r + 1 < board.length && board[r + 1][c] === v) return true;
      if (c + 1 < board.length && board[r][c + 1] === v) return true;
    }

  return false;
};

export const containsTarget = (board, target) =>
  board.some(row => row.some(v => v === target));
