  document.getElementById('restart-btn')!.addEventListener('click', initGame);

  type Cell = 'empty' | 'white' | 'black' | 'arrow';
  type Player = 'white' | 'black';
  type Phase = 'select' | 'move' | 'shoot' | 'gameover';
  interface Pos { row: number; col: number; }

  const SIZE = 10;
  const DIRS: [number, number][] = [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
  const WHITE_START: Pos[] = [{ row:6, col:0 },{ row:9, col:3 },{ row:9, col:6 },{ row:6, col:9 }];
  const BLACK_START: Pos[] = [{ row:3, col:0 },{ row:0, col:3 },{ row:0, col:6 },{ row:3, col:9 }];

  let board: Cell[][];
  let currentPlayer: Player;
  let phase: Phase;
  let selected: Pos | null;
  let movedFrom: Pos | null;
  let movedTo: Pos | null;
  let validMoves: Pos[];

  function posEq(a: Pos, b: Pos) {
    return a.row === b.row && a.col === b.col;
  }

  function inList(list: Pos[], p: Pos) {
    return list.some(q => posEq(q, p));
  }

  function inBounds(r: number, c: number) {
    return r >= 0 && r < SIZE && c >= 0 && c < SIZE;
  }

  function getReachable(b: Cell[][], from: Pos, skip?: Pos): Pos[] {
    const res: Pos[] = [];
    for (const [dr, dc] of DIRS) {
      let r = from.row + dr, c = from.col + dc;
      while (inBounds(r, c)) {
        if (skip && r === skip.row && c === skip.col) res.push({ row: r, col: c });
        else if (b[r][c] !== 'empty') break;
        else res.push({ row: r, col: c });
        r += dr; c += dc;
      }
    }
    return res;
  }

  function hasAnyMove(b: Cell[][], player: Player): boolean {
    for (let r = 0; r < SIZE; r++)
      for (let c = 0; c < SIZE; c++)
        if (b[r][c] === player && getReachable(b, { row: r, col: c }).length > 0) return true;
    return false;
  }

  const boardEl = document.getElementById('board')!;
  const statusEl = document.getElementById('status')!;
  let cells: HTMLDivElement[][] = [];

  function buildBoard() {
    boardEl.innerHTML = '';
    cells = [];
    for (let r = 0; r < SIZE; r++) {
      cells[r] = [];
      for (let c = 0; c < SIZE; c++) {
        const div = document.createElement('div');
        div.className = 'cell ' + ((r + c) % 2 === 0 ? 'light' : 'dark');
        div.addEventListener('click', () => handleClick({ row: r, col: c }));
        boardEl.appendChild(div);
        cells[r][c] = div;
      }
    }
  }

  function renderCell(r: number, c: number) {
    const div = cells[r][c];
    const pos = { row: r, col: c };
    const val = board[r][c];
    div.className = 'cell ' + ((r + c) % 2 === 0 ? 'light' : 'dark');
    if (selected && posEq(selected, pos)) div.classList.add('selected');
    else if (inList(validMoves, pos)) div.classList.add('valid-move');
    if (val === 'white') { div.classList.add('white-piece'); div.innerHTML = '&#9813;'; }
    else if (val === 'black') { div.classList.add('black-piece'); div.innerHTML = '&#9819;'; }
    else if (val === 'arrow') { div.classList.add('arrow-piece'); div.innerHTML = '&#10005;'; }
    else { div.innerHTML = ''; }
  }

  function renderBoard() {
    for (let r = 0; r < SIZE; r++)
      for (let c = 0; c < SIZE; c++)
        renderCell(r, c);
  }

  function renderStatus() {
    const name = currentPlayer === 'white' ? 'Blanques' : 'Negres';
    const msgs: Record<Phase, string> = {
      select: 'Torn: ' + name + ' - Selecciona una amazona',
      move:   'Torn: ' + name + ' - Mou la amazona',
      shoot:  'Torn: ' + name + ' - Llanca la fletxa',
      gameover: 'Guanyen les ' + (currentPlayer === 'white' ? 'Negres' : 'Blanques') + '!',
    };
    statusEl.textContent = msgs[phase];
  }

  function render() {
    renderBoard();
    renderStatus();
  }

  function selectAmazon(pos: Pos) {
    selected = pos;
    validMoves = getReachable(board, pos);
    phase = 'move';
    render();
  }

  function moveAmazon(to: Pos) {
    if (!selected) return;
    board[to.row][to.col] = board[selected.row][selected.col];
    board[selected.row][selected.col] = 'empty';
    movedFrom = selected;
    movedTo = to;
    selected = to;
    validMoves = getReachable(board, to, movedFrom);
    phase = 'shoot';
    render();
  }

  function shootArrow(pos: Pos) {
    board[pos.row][pos.col] = 'arrow';
    validMoves = [];
    selected = null;
    endTurn();
  }

  function handleClick(pos: Pos) {
    if (phase === 'gameover') return;
    if (phase === 'select') {
      if (board[pos.row][pos.col] === currentPlayer) selectAmazon(pos);
      return;
    }
    if (phase === 'move') {
      if (board[pos.row][pos.col] === currentPlayer) { selectAmazon(pos); return; }
      if (selected && inList(validMoves, pos)) moveAmazon(pos);
      return;
    }
    if (phase === 'shoot' && movedTo && inList(validMoves, pos)) shootArrow(pos);
  }

  function endTurn() {
    const next: Player = currentPlayer === 'white' ? 'black' : 'white';
    if (!hasAnyMove(board, next)) { phase = 'gameover'; render(); return; }
    currentPlayer = next;
    phase = 'select';
    selected = null;
    movedFrom = null;
    movedTo = null;
    validMoves = [];
    render();
  }

  function initGame() {
    board = Array.from({ length: SIZE }, () => Array<Cell>(SIZE).fill('empty'));
    for (const p of WHITE_START) board[p.row][p.col] = 'white';
    for (const p of BLACK_START) board[p.row][p.col] = 'black';
    currentPlayer = 'white';
    phase = 'select';
    selected = null;
    movedFrom = null;
    movedTo = null;
    validMoves = [];
    render();
  }

  buildBoard();
  initGame();
