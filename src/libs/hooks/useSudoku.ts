"use client";

import { useCallback, useEffect, useRef } from "react";

import { useImmerReducer } from "use-immer";

import {
	type Board,
	type CellValue,
	type Coordinate,
	type Difficulty,
	type Index,
	SIZE,
	TARGET_CELLS_BY_DIFFICULTY,
	TIME_LIMIT_BY_DIFFICULTY,
	makePuzzle,
	pluck,
} from "@/libs/utils/sudoku-generation";
import {
	deserializeGameState,
	useSudokuStore,
} from "@/libs/utils/sudoku-storage";

// ----------------------------------------------------------------------
// Types
// ----------------------------------------------------------------------
export type CellMeta = {
	value: CellValue | null;
	prefilled: boolean;
	notes: Set<CellValue> | null;
};

export type BoardWithMeta = CellMeta[][];
export type GroupCounts = number[][]; // 9 x 10, index 0 unused
export type GameStatus = "menu" | "playing" | "won" | "lost";

export interface GameState {
	// Core board data
	solution: Board;
	board: BoardWithMeta;
	selectedCell: Coordinate | null;
	rowCounts: GroupCounts;
	colCounts: GroupCounts;
	squareCounts: GroupCounts;
	history: BoardWithMeta[];
	historyIndex: number;

	// New game progress features
	difficulty: Difficulty | null;
	status: GameStatus;
	mistakes: number; // cumulative mistakes (0..3)
	timeRemaining: number; // seconds
	maxMistakes: 3;
	maxTime: number; // initial time limit for current difficulty

	// Derived data
	conflicts: boolean[][];
	numberProgress: number[];
}

type GameAction =
	| {
			type: "START_GAME";
			payload: { puzzle: Board; solution: Board; difficulty: Difficulty };
	  }
	| { type: "SELECT_CELL"; payload: { x: Index; y: Index } }
	| { type: "FILL_CELL"; payload: { value: CellValue } }
	| { type: "ERASE_CELL" }
	| { type: "TOGGLE_NOTE"; payload: { value: CellValue } }
	| { type: "HINT" }
	| { type: "UNDO" }
	| { type: "REDO" }
	| { type: "TICK" } // timer decrement
	| { type: "EXIT_TO_MENU" };

// ----------------------------------------------------------------------
// Pure helper functions (unchanged)
// ----------------------------------------------------------------------
function initializeBoard(puzzle: Board): {
	board: BoardWithMeta;
	rowCounts: GroupCounts;
	colCounts: GroupCounts;
	squareCounts: GroupCounts;
} {
	const board: BoardWithMeta = Array.from({ length: SIZE }, () =>
		Array.from({ length: SIZE }, () => ({
			value: null,
			prefilled: false,
			notes: null,
		})),
	);
	const rowCounts: GroupCounts = Array.from({ length: SIZE }, () =>
		Array(10).fill(0),
	);
	const colCounts: GroupCounts = Array.from({ length: SIZE }, () =>
		Array(10).fill(0),
	);
	const squareCounts: GroupCounts = Array.from({ length: SIZE }, () =>
		Array(10).fill(0),
	);

	for (let i = 0; i < SIZE; i++) {
		for (let j = 0; j < SIZE; j++) {
			const cellValue = puzzle[i][j];
			if (cellValue !== 0) {
				board[i][j] = {
					value: cellValue,
					prefilled: true,
					notes: null,
				};
				rowCounts[i][cellValue] += 1;
				colCounts[j][cellValue] += 1;
				const squareIdx = Math.floor(i / 3) * 3 + Math.floor(j / 3);
				squareCounts[squareIdx][cellValue] += 1;
			}
		}
	}
	return { board, rowCounts, colCounts, squareCounts };
}

function computeConflicts(
	board: BoardWithMeta,
	rowCounts: GroupCounts,
	colCounts: GroupCounts,
	squareCounts: GroupCounts,
): boolean[][] {
	const conflicts: boolean[][] = Array.from({ length: SIZE }, () =>
		Array(SIZE).fill(false),
	);
	for (let i = 0; i < SIZE; i++) {
		for (let j = 0; j < SIZE; j++) {
			const cell = board[i][j];
			if (!cell.value) continue;
			const v = cell.value;
			const squareIdx = Math.floor(i / 3) * 3 + Math.floor(j / 3);
			conflicts[i][j] =
				rowCounts[i][v] > 1 ||
				colCounts[j][v] > 1 ||
				squareCounts[squareIdx][v] > 1;
		}
	}
	return conflicts;
}

function computeNumberProgress(
	rowCounts: GroupCounts,
	colCounts: GroupCounts,
	squareCounts: GroupCounts,
): number[] {
	const progress = Array(10).fill(0);
	for (let num = 1; num <= 9; num++) {
		const rowsWithNum = rowCounts.filter((row) => row[num] > 0).length;
		const colsWithNum = colCounts.filter((col) => col[num] > 0).length;
		const squaresWithNum = squareCounts.filter((sq) => sq[num] > 0).length;
		progress[num] = Math.min(rowsWithNum, colsWithNum, squaresWithNum);
	}
	return progress;
}

/**
 * Check if the board is completely and correctly filled (no conflicts, all cells non‑zero).
 */
function isBoardCompleteAndValid(
	board: BoardWithMeta,
	rowCounts: GroupCounts,
	colCounts: GroupCounts,
	squareCounts: GroupCounts,
): boolean {
	// All cells must have a value
	for (let i = 0; i < SIZE; i++) {
		for (let j = 0; j < SIZE; j++) {
			if (!board[i][j].value) return false;
		}
	}
	// No conflicts
	const conflicts = computeConflicts(board, rowCounts, colCounts, squareCounts);
	for (let i = 0; i < SIZE; i++) {
		for (let j = 0; j < SIZE; j++) {
			if (conflicts[i][j]) return false;
		}
	}
	return true;
}

// ----------------------------------------------------------------------
// Immer reducer (full state management)
// ----------------------------------------------------------------------
function gameReducer(draft: GameState, action: GameAction): void {
	switch (action.type) {
		case "START_GAME": {
			const { puzzle, solution, difficulty } = action.payload;
			const { board, rowCounts, colCounts, squareCounts } =
				initializeBoard(puzzle);
			draft.solution = solution;
			draft.board = board;
			draft.rowCounts = rowCounts;
			draft.colCounts = colCounts;
			draft.squareCounts = squareCounts;
			draft.selectedCell = null;
			draft.history = [board];
			draft.historyIndex = 0;
			draft.difficulty = difficulty;
			draft.status = "playing";
			draft.mistakes = 0;
			draft.maxTime = TIME_LIMIT_BY_DIFFICULTY[difficulty];
			draft.timeRemaining = draft.maxTime;
			draft.conflicts = computeConflicts(
				board,
				rowCounts,
				colCounts,
				squareCounts,
			);
			draft.numberProgress = computeNumberProgress(
				rowCounts,
				colCounts,
				squareCounts,
			);
			break;
		}

		case "SELECT_CELL": {
			draft.selectedCell = action.payload;
			break;
		}

		case "FILL_CELL": {
			if (!draft.selectedCell) break;
			if (draft.status !== "playing") break;

			const { x, y } = draft.selectedCell;
			const cell = draft.board[x][y];
			if (cell.prefilled) break;
			const { value } = action.payload;

			// Remember old conflict state for this cell (to detect new mistake)
			const oldConflict = draft.conflicts[x][y];

			// Remove current value if exists
			if (cell.value) {
				const oldVal = cell.value;
				draft.rowCounts[x][oldVal] -= 1;
				draft.colCounts[y][oldVal] -= 1;
				const squareIdx = Math.floor(x / 3) * 3 + Math.floor(y / 3);
				draft.squareCounts[squareIdx][oldVal] -= 1;
				cell.value = null;
				cell.notes = null;
			}

			// Set new value if different
			if (cell.value !== value) {
				cell.value = value;
				cell.notes = null;
				draft.rowCounts[x][value] += 1;
				draft.colCounts[y][value] += 1;
				const squareIdx = Math.floor(x / 3) * 3 + Math.floor(y / 3);
				draft.squareCounts[squareIdx][value] += 1;
			}

			// Recompute conflicts and progress
			draft.conflicts = computeConflicts(
				draft.board,
				draft.rowCounts,
				draft.colCounts,
				draft.squareCounts,
			);
			draft.numberProgress = computeNumberProgress(
				draft.rowCounts,
				draft.colCounts,
				draft.squareCounts,
			);

			// Mistake detection: if this cell now has a conflict AND it didn't have one before,
			// and we actually set a value (not erased), then increment mistakes.
			if (value !== null) {
				const newConflict = draft.conflicts[x][y];
				if (!oldConflict && newConflict) {
					draft.mistakes += 1;
					if (draft.mistakes >= draft.maxMistakes) {
						draft.status = "lost";
					}
				}
			}

			// Win detection
			if (
				draft.status === "playing" &&
				isBoardCompleteAndValid(
					draft.board,
					draft.rowCounts,
					draft.colCounts,
					draft.squareCounts,
				)
			) {
				draft.status = "won";
			}

			// History (only if game still active)
			if (draft.status === "playing" || draft.status === "won") {
				draft.history = draft.history.slice(0, draft.historyIndex + 1);
				draft.history.push(JSON.parse(JSON.stringify(draft.board)));
				draft.historyIndex = draft.history.length - 1;
			}
			break;
		}

		case "ERASE_CELL": {
			if (!draft.selectedCell) break;
			if (draft.status !== "playing") break;
			const { x, y } = draft.selectedCell;
			const cell = draft.board[x][y];
			if (cell.prefilled || !cell.value) break;

			const oldVal = cell.value;
			draft.rowCounts[x][oldVal] -= 1;
			draft.colCounts[y][oldVal] -= 1;
			const squareIdx = Math.floor(x / 3) * 3 + Math.floor(y / 3);
			draft.squareCounts[squareIdx][oldVal] -= 1;

			cell.value = null;
			cell.notes = null;

			draft.conflicts = computeConflicts(
				draft.board,
				draft.rowCounts,
				draft.colCounts,
				draft.squareCounts,
			);
			draft.numberProgress = computeNumberProgress(
				draft.rowCounts,
				draft.colCounts,
				draft.squareCounts,
			);

			draft.history = draft.history.slice(0, draft.historyIndex + 1);
			draft.history.push(JSON.parse(JSON.stringify(draft.board)));
			draft.historyIndex = draft.history.length - 1;
			break;
		}

		case "TOGGLE_NOTE": {
			if (!draft.selectedCell) break;
			if (draft.status !== "playing") break;
			const { x, y } = draft.selectedCell;
			const cell = draft.board[x][y];
			if (cell.prefilled || cell.value) break;

			if (!cell.notes) cell.notes = new Set<CellValue>();
			if (cell.notes.has(action.payload.value)) {
				cell.notes.delete(action.payload.value);
				if (cell.notes.size === 0) cell.notes = null;
			} else {
				cell.notes.add(action.payload.value);
			}

			draft.history = draft.history.slice(0, draft.historyIndex + 1);
			draft.history.push(JSON.parse(JSON.stringify(draft.board)));
			draft.historyIndex = draft.history.length - 1;
			break;
		}

		case "HINT": {
			if (!draft.selectedCell) break;
			if (draft.status !== "playing") break;
			const { x, y } = draft.selectedCell;
			const cell = draft.board[x][y];
			if (cell.prefilled || cell.value) break;

			const solutionValue = draft.solution[x][y] as CellValue;
			const oldConflict = draft.conflicts[x][y];

			if (cell.value) {
				const oldVal = cell.value;
				draft.rowCounts[x][oldVal] -= 1;
				draft.colCounts[y][oldVal] -= 1;
				const squareIdx = Math.floor(x / 3) * 3 + Math.floor(y / 3);
				draft.squareCounts[squareIdx][oldVal] -= 1;
				cell.value = null;
				cell.notes = null;
			}

			cell.value = solutionValue;
			cell.notes = null;
			draft.rowCounts[x][solutionValue] += 1;
			draft.colCounts[y][solutionValue] += 1;
			const squareIdx = Math.floor(x / 3) * 3 + Math.floor(y / 3);
			draft.squareCounts[squareIdx][solutionValue] += 1;

			draft.conflicts = computeConflicts(
				draft.board,
				draft.rowCounts,
				draft.colCounts,
				draft.squareCounts,
			);
			draft.numberProgress = computeNumberProgress(
				draft.rowCounts,
				draft.colCounts,
				draft.squareCounts,
			);

			// Mistake detection (hint might create conflict if board state is inconsistent)
			const newConflict = draft.conflicts[x][y];
			if (!oldConflict && newConflict) {
				draft.mistakes += 1;
				if (draft.mistakes >= draft.maxMistakes) {
					draft.status = "lost";
				}
			}

			if (
				draft.status === "playing" &&
				isBoardCompleteAndValid(
					draft.board,
					draft.rowCounts,
					draft.colCounts,
					draft.squareCounts,
				)
			) {
				draft.status = "won";
			}

			draft.history = draft.history.slice(0, draft.historyIndex + 1);
			draft.history.push(JSON.parse(JSON.stringify(draft.board)));
			draft.historyIndex = draft.history.length - 1;
			break;
		}

		case "UNDO": {
			if (draft.historyIndex > 0) {
				draft.historyIndex -= 1;
				draft.board = JSON.parse(
					JSON.stringify(draft.history[draft.historyIndex]),
				);
				const { rowCounts, colCounts, squareCounts } = initializeBoard(
					draft.board.map((row) =>
						row.map((cell) => (cell.value ? cell.value : 0)),
					) as Board,
				);
				draft.rowCounts = rowCounts;
				draft.colCounts = colCounts;
				draft.squareCounts = squareCounts;
				draft.conflicts = computeConflicts(
					draft.board,
					rowCounts,
					colCounts,
					squareCounts,
				);
				draft.numberProgress = computeNumberProgress(
					rowCounts,
					colCounts,
					squareCounts,
				);
				// Note: mistakes are NOT decreased on undo – they remain cumulative.
			}
			break;
		}

		case "REDO": {
			if (draft.historyIndex < draft.history.length - 1) {
				draft.historyIndex += 1;
				draft.board = JSON.parse(
					JSON.stringify(draft.history[draft.historyIndex]),
				);
				const { rowCounts, colCounts, squareCounts } = initializeBoard(
					draft.board.map((row) =>
						row.map((cell) => (cell.value ? cell.value : 0)),
					) as Board,
				);
				draft.rowCounts = rowCounts;
				draft.colCounts = colCounts;
				draft.squareCounts = squareCounts;
				draft.conflicts = computeConflicts(
					draft.board,
					rowCounts,
					colCounts,
					squareCounts,
				);
				draft.numberProgress = computeNumberProgress(
					rowCounts,
					colCounts,
					squareCounts,
				);
			}
			break;
		}

		case "TICK": {
			if (draft.status === "playing" && draft.timeRemaining > 0) {
				draft.timeRemaining -= 1;
				if (draft.timeRemaining <= 0) {
					draft.timeRemaining = 0;
					draft.status = "lost";
				}
			}
			break;
		}

		case "EXIT_TO_MENU": {
			draft.status = "menu";
			draft.difficulty = null;
			draft.board = [];
			draft.selectedCell = null;
			break;
		}

		default:
			break;
	}
}

// ----------------------------------------------------------------------
// Public hook with persistence
// ----------------------------------------------------------------------
export function useSudoku() {
	const {
		gameState: persistedGame,
		saveGame,
		clearGame,
		recordCompletion,
	} = useSudokuStore();
	const initialLoadDone = useRef(false);

	const [state, dispatch] = useImmerReducer(gameReducer, null as never, () => {
		// Try to restore from persisted state first
		if (persistedGame && !initialLoadDone.current) {
			const deserialized = deserializeGameState(persistedGame);

			// Compute derived data (conflicts and numberProgress) for restored state
			const conflicts = computeConflicts(
				deserialized.board,
				deserialized.rowCounts,
				deserialized.colCounts,
				deserialized.squareCounts,
			);
			const numberProgress = computeNumberProgress(
				deserialized.rowCounts,
				deserialized.colCounts,
				deserialized.squareCounts,
			);

			// Check if game is still valid (not expired)
			const timeElapsed = Math.floor(
				(Date.now() - persistedGame.lastUpdated) / 1000,
			);
			const remaining = Math.max(0, persistedGame.timeRemaining - timeElapsed);

			if (remaining > 0 && persistedGame.status === "playing") {
				// Resume active game with adjusted timer
				return {
					...deserialized,
					timeRemaining: remaining,
					conflicts,
					numberProgress,
				};
			} else if (persistedGame.status === "playing" && remaining <= 0) {
				// Game expired – return to menu
				return {
					solution: [],
					board: [],
					selectedCell: null,
					rowCounts: [],
					colCounts: [],
					squareCounts: [],
					history: [],
					historyIndex: 0,
					difficulty: null,
					status: "menu",
					mistakes: 0,
					timeRemaining: 0,
					maxTime: 0,
					maxMistakes: 3,
					conflicts: Array.from({ length: SIZE }, () =>
						Array(SIZE).fill(false),
					),
					numberProgress: Array(10).fill(0),
				};
			} else {
				// Resume completed or lost game (show results)
				return {
					...deserialized,
					conflicts,
					numberProgress,
				};
			}
		}

		// Fresh start
		return {
			solution: [],
			board: [],
			selectedCell: null,
			rowCounts: [],
			colCounts: [],
			squareCounts: [],
			history: [],
			historyIndex: 0,
			difficulty: null,
			status: "menu",
			mistakes: 0,
			timeRemaining: 0,
			maxTime: 0,
			maxMistakes: 3,
			conflicts: Array.from({ length: SIZE }, () => Array(SIZE).fill(false)),
			numberProgress: Array(10).fill(0),
		} as GameState;
	});

	// Auto-save on any state change
	useEffect(() => {
		if (state.status !== "menu" && state.board.length > 0) {
			saveGame(state);
		} else if (state.status === "menu") {
			// Clear saved game when returning to menu
			clearGame();
		}
	}, [state, saveGame, clearGame]);

	// Record completions when game is won
	useEffect(() => {
		if (state.status === "won" && state.difficulty) {
			recordCompletion(state.difficulty);
		}
	}, [state.status, state.difficulty, recordCompletion]);

	// Timer effect
	useEffect(() => {
		if (state.status !== "playing") return;
		const interval = setInterval(() => {
			dispatch({ type: "TICK" });
		}, 1000);
		return () => clearInterval(interval);
	}, [state.status, dispatch]);

	const generateGame = useCallback(
		(difficulty: Difficulty) => {
			const solution = makePuzzle();
			const targetCells = TARGET_CELLS_BY_DIFFICULTY[difficulty];
			const { puzzle } = pluck(solution, targetCells);
			dispatch({
				type: "START_GAME",
				payload: { puzzle, solution, difficulty },
			});
		},
		[dispatch],
	);

	const selectCell = useCallback(
		(x: Index, y: Index) => {
			dispatch({ type: "SELECT_CELL", payload: { x, y } });
		},
		[dispatch],
	);

	const fillCell = useCallback(
		(value: CellValue) => {
			dispatch({ type: "FILL_CELL", payload: { value } });
		},
		[dispatch],
	);

	const eraseCell = useCallback(() => {
		dispatch({ type: "ERASE_CELL" });
	}, [dispatch]);

	const toggleNote = useCallback(
		(value: CellValue) => {
			dispatch({ type: "TOGGLE_NOTE", payload: { value } });
		},
		[dispatch],
	);

	const hint = useCallback(() => {
		dispatch({ type: "HINT" });
	}, [dispatch]);

	const undo = useCallback(() => {
		dispatch({ type: "UNDO" });
	}, [dispatch]);

	const redo = useCallback(() => {
		dispatch({ type: "REDO" });
	}, [dispatch]);

	const exitToMenu = useCallback(() => {
		dispatch({ type: "EXIT_TO_MENU" });
		clearGame(); // ensure storage is cleared
	}, [dispatch, clearGame]);

	return {
		// state
		solution: state.solution,
		board: state.board as GameState["board"],
		selectedCell: state.selectedCell,
		conflicts: state.conflicts,
		numberProgress: state.numberProgress,
		difficulty: state.difficulty,
		status: state.status,
		mistakes: state.mistakes,
		timeRemaining: state.timeRemaining,
		maxTime: state.maxTime,
		maxMistakes: state.maxMistakes,
		canUndo: state.historyIndex > 0,
		canRedo: state.historyIndex < state.history.length - 1,

		// actions
		generateGame,
		selectCell,
		fillCell,
		eraseCell,
		toggleNote,
		hint,
		undo,
		redo,
		exitToMenu,
	};
}
