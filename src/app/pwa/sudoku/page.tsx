"use client";

import React, { useState } from "react";

import CloseIcon from "@mui/icons-material/Close";
import DeleteIcon from "@mui/icons-material/Delete";
import HomeIcon from "@mui/icons-material/Home";
import SearchIcon from "@mui/icons-material/Search";
import UndoIcon from "@mui/icons-material/Undo";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";

import { type CellMeta, useSudoku } from "@/libs/hooks/useSudoku";
import type { CellValue } from "@/libs/utils/sudoku-generation";
import { type Index, isPeer, range } from "@/libs/utils/sudoku-generation";
import { useSudokuStore } from "@/libs/utils/sudoku-storage";
import {
	ControlNumberColor,
	DeepOrange200,
	DeepOrange600,
	LightBlue100,
	LightBlue200,
	LightBlue300,
} from "@/libs/utils/sudoku-theme";

// ----------------------------------------------------------------------
// Styled components (pixel‑perfect replica of original)
// ----------------------------------------------------------------------
const BASE_CELL_SIZE = 2.5; // em

const getCellSize = (): string => `${BASE_CELL_SIZE}em`;

const StyledBoard = styled(Paper)(({ theme }) => ({
	width: `${BASE_CELL_SIZE * 9}em`,
	marginTop: theme.spacing(0.5),
	boxShadow: "0 3px 6px rgba(0,0,0,0.16), 0 3px 6px rgba(0,0,0,0.23)",
	backgroundColor: "transparent",
	"@media (min-width: 800px) and (min-height: 930px)": { fontSize: "1.5em" },
	"@media (max-width: 800px) and (min-width: 600px)": { fontSize: "1.2em" },
	"@media (max-height: 930px) and (min-height: 800px) and (min-width: 600px)": {
		fontSize: "1.2em",
	},
	"@media (max-height: 800px) and (min-height: 600px) and (min-width: 370px)": {
		fontSize: "1em",
	},
	"@media (max-width: 370px)": { fontSize: ".8em" },
	"@media (max-height: 600px)": { fontSize: ".8em" },
}));

const Row = styled("div")({
	display: "flex",
	width: "100%",
	"&:not(:last-child)": { borderBottom: "1px solid black" },
	"&:nth-of-type(3n+3):not(:last-child)": {
		borderBottom: "2px solid black !important",
	},
});

const CellButton = styled("button")({
	width: getCellSize(),
	height: getCellSize(),
	display: "flex",
	flexWrap: "wrap",
	alignItems: "center",
	justifyContent: "center",
	fontSize: "1.1em",
	fontWeight: "bold",
	border: "none",
	padding: 0,
	background: "none",
	cursor: "pointer",
	transition: "background-color .3s ease-in-out",
	fontFamily: "inherit",
	"&:not(:last-child)": { borderRight: "1px solid black" },
	"&:nth-of-type(3n+3):not(:last-child)": { borderRight: "2px solid black" },
});

const NoteGrid = styled("div")({
	width: "100%",
	height: "100%",
	display: "flex",
	flexWrap: "wrap",
	alignItems: "center",
	justifyContent: "center",
});

const NoteNumber = styled("div")({
	fontSize: ".6em",
	width: "33%",
	height: "33%",
	display: "flex",
	alignItems: "center",
	justifyContent: "center",
	boxSizing: "border-box",
});

const Header = styled("header")({
	display: "flex",
	width: "100%",
	justifyContent: "space-between",
	maxWidth: "500px",
	padding: "0 0.5em",
	boxSizing: "border-box",
});

const ExitButton = styled("div")({
	cursor: "pointer",
	marginTop: ".2em",
	display: "inline-flex",
	justifyContent: "center",
	alignItems: "center",
	padding: ".2em 0",
	"& svg": { height: "1em", marginBottom: ".3em" },
});

const ActionsContainer = styled("div")({
	display: "flex",
	alignItems: "center",
	justifyContent: "space-between",
	width: "100%",
	maxWidth: "400px",
	marginTop: ".5em",
	padding: "0 .6em",
});

const Action = styled("div")({
	display: "flex",
	alignItems: "center",
	flexDirection: "column",
	cursor: "pointer",
	"& svg": { width: "2.5em", marginBottom: ".2em" },
});

const RedoAction = styled(Action)({ "& svg": { transform: "scaleX(-1)" } });

const NumberPadContainer = styled("div")({
	cursor: "pointer",
	display: "inline-flex",
	alignItems: "center",
	flexWrap: "wrap",
	justifyContent: "center",
	fontFamily: '"Special Elite", cursive',
	transition: "filter .5s ease-in-out",
	width: "100%",
});

const NumberButton = styled("div")<{ disabled?: boolean }>(({ disabled }) => ({
	display: "flex",
	position: "relative",
	justifyContent: "center",
	alignItems: "center",
	fontSize: "2em",
	margin: ".1em",
	width: "1.5em",
	height: "1.5em",
	color: ControlNumberColor,
	boxShadow: "0 1px 2px rgba(0,0,0,0.16), 0 1px 2px rgba(0,0,0,0.23)",
	borderRadius: "50%",
	cursor: disabled ? "not-allowed" : "pointer",
	opacity: disabled ? 0.5 : 1,
	"& > div": { marginTop: ".3em" },
}));

const CircularPathD =
	"M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831";
const CircularSvg = styled("svg")({
	display: "block",
	width: "100%",
	height: "100%",
	position: "absolute",
	top: 0,
	left: 0,
	transition: "filter .4s ease-in-out",
});
const CircleBg = styled("path")({
	fill: "none",
	stroke: "#eee",
	strokeWidth: 3.8,
});
const Circle = styled("path")({
	stroke: ControlNumberColor,
	transition: "stroke-dasharray .4s ease-in-out",
	fill: "none",
	strokeWidth: 2.8,
	strokeLinecap: "round",
});

// ----------------------------------------------------------------------
// Reusable Components
// ----------------------------------------------------------------------
function CircularProgress({ percent }: { percent: number }) {
	return (
		<CircularSvg viewBox="0 0 36 36">
			<CircleBg d={CircularPathD} />
			<Circle d={CircularPathD} strokeDasharray={`${percent * 100}, 100`} />
		</CircularSvg>
	);
}

interface CellProps {
	cell: CellMeta;
	x: Index;
	y: Index;
	isSelected: boolean;
	isPeer: boolean;
	sameValue: boolean;
	conflict: boolean;
	onClick: () => void;
}

function Cell({
	cell,
	isSelected,
	isPeer,
	sameValue,
	conflict,
	onClick,
}: CellProps) {
	const { value, prefilled, notes } = cell;
	let backgroundColor = "initial";
	if (conflict && isPeer && sameValue) backgroundColor = DeepOrange200;
	else if (sameValue) backgroundColor = LightBlue300;
	else if (isSelected) backgroundColor = LightBlue200;
	else if (isPeer) backgroundColor = LightBlue100;

	let color = "initial";
	if (conflict && !prefilled) color = DeepOrange600;
	else if (!prefilled && value) color = ControlNumberColor;

	return (
		<CellButton onClick={onClick} style={{ backgroundColor, color }}>
			{notes ? (
				<NoteGrid>
					{range(9).map((i) => (
						<NoteNumber key={i}>
							{notes.has((i + 1) as CellValue) ? i + 1 : ""}
						</NoteNumber>
					))}
				</NoteGrid>
			) : (
				value || ""
			)}
		</CellButton>
	);
}

interface NumberControlProps {
	number: number;
	completion: number;
	onClick?: () => void;
	onDoubleClick?: () => void;
	disabled?: boolean;
}

function NumberControl({
	number,
	completion,
	onClick,
	onDoubleClick,
	disabled,
}: NumberControlProps) {
	return (
		<NumberButton
			disabled={disabled}
			onClick={onClick}
			onDoubleClick={onDoubleClick}
		>
			<div>{number}</div>
			<CircularProgress percent={completion} />
		</NumberButton>
	);
}

// ----------------------------------------------------------------------
// Main Page
// ----------------------------------------------------------------------
export default function SudokuPage() {
	const {
		board,
		selectedCell,
		conflicts,
		numberProgress,
		difficulty,
		status,
		mistakes,
		timeRemaining,
		maxMistakes,
		canUndo,
		canRedo,
		generateGame,
		selectCell,
		fillCell,
		eraseCell,
		toggleNote,
		hint,
		undo,
		redo,
		exitToMenu,
	} = useSudoku();

	const [exitDialogOpen, setExitDialogOpen] = useState(false);
	const [gameOverDialogOpen, setGameOverDialogOpen] = useState(false);
	const { isHardUnlocked, isMediumUnlocked, getCompletionCounts } =
		useSudokuStore();

	// Unlock status (re‑read on each render to stay in sync)
	const mediumUnlocked = isMediumUnlocked();
	const hardUnlocked = isHardUnlocked();
	const completions = getCompletionCounts();

	// Format time as MM:SS
	const formatTime = (seconds: number): string => {
		const mins = Math.floor(seconds / 60);
		const secs = seconds % 60;
		return `${mins.toString().padStart(2, "0")}:${secs
			.toString()
			.padStart(2, "0")}`;
	};

	// Timer color: red when less than 60 seconds
	const timerColor = timeRemaining < 60 ? DeepOrange600 : "inherit";

	// Mistake indicators
	const mistakeIcons = Array.from({ length: maxMistakes }, (_, i) => (
		<span
			key={i}
			style={{
				color: i < mistakes ? DeepOrange600 : "#ccc",
				fontSize: "1.5em",
			}}
		>
			✕
		</span>
	));

	// Show game over dialog when status becomes 'lost'
	React.useEffect(() => {
		if (status === "lost") {
			setGameOverDialogOpen(true);
		} else {
			setGameOverDialogOpen(false);
		}
	}, [status]);

	// ---------- Menu screen (no active game) ----------
	if (status === "menu" || board.length === 0) {
		return (
			<Container
				maxWidth="sm"
				sx={{
					display: "flex",
					flexDirection: "column",
					alignItems: "center",
					justifyContent: "center",
					minHeight: "100vh",
					py: 4,
				}}
			>
				<Typography
					variant="h4"
					gutterBottom
					fontFamily='"Special Elite", cursive'
				>
					Sudoku Evolved
				</Typography>
				<Typography
					variant="body1"
					paragraph
					align="center"
					fontFamily='"Special Elite", cursive'
				>
					Discover the next evolution of Sudoku. Beat Easy to unlock Medium,
					beat Medium twice to unlock Hard.
				</Typography>

				<Box sx={{ width: "100%", maxWidth: 300, mt: 4 }}>
					<Typography variant="h6" gutterBottom align="center">
						Select Difficulty
					</Typography>

					{/* Easy – always unlocked */}
					<Button
						fullWidth
						variant="contained"
						size="large"
						sx={{ mb: 2, fontFamily: '"Special Elite", cursive' }}
						onClick={() => generateGame("easy")}
					>
						Easy
						{completions.easy > 0 && (
							<Typography variant="caption" sx={{ ml: 1 }}>
								({completions.easy} {completions.easy === 1 ? "win" : "wins"})
							</Typography>
						)}
					</Button>

					{/* Medium – locked until 1 Easy win */}
					<Button
						fullWidth
						variant={mediumUnlocked ? "contained" : "outlined"}
						size="large"
						sx={{ mb: 2, fontFamily: '"Special Elite", cursive' }}
						disabled={!mediumUnlocked}
						onClick={() => mediumUnlocked && generateGame("medium")}
					>
						Medium
						{!mediumUnlocked && " (Locked)"}
						{mediumUnlocked && completions.medium > 0 && (
							<Typography variant="caption" sx={{ ml: 1 }}>
								({completions.medium}/2 wins)
							</Typography>
						)}
					</Button>

					{/* Hard – locked until 2 Medium wins */}
					<Button
						fullWidth
						variant={hardUnlocked ? "contained" : "outlined"}
						size="large"
						sx={{ fontFamily: '"Special Elite", cursive' }}
						disabled={!hardUnlocked}
						onClick={() => hardUnlocked && generateGame("hard")}
					>
						Hard
						{!hardUnlocked && " (Locked)"}
					</Button>
				</Box>
			</Container>
		);
	}

	// ---------- Active game screen ----------
	const selectedCoords = selectedCell
		? { x: selectedCell.x, y: selectedCell.y }
		: null;
	const selectedValue = selectedCoords
		? board[selectedCoords.x][selectedCoords.y].value
		: null;

	const handleCellClick = (x: Index, y: Index) => selectCell(x, y);
	const handleNumberClick = (num: number) => {
		if (selectedCoords) {
			const cell = board[selectedCoords.x][selectedCoords.y];
			if (!cell.prefilled) fillCell(num as CellValue);
		}
	};
	const handleNumberDoubleClick = (num: number) => {
		if (selectedCoords) {
			const cell = board[selectedCoords.x][selectedCoords.y];
			if (!cell.prefilled && !cell.value) toggleNote(num as CellValue);
		}
	};

	const handleExitClick = () => setExitDialogOpen(true);
	const handleExitConfirm = () => {
		exitToMenu();
		setExitDialogOpen(false);
	};
	const handleExitCancel = () => setExitDialogOpen(false);

	const handleGameOverNewGame = () => {
		setGameOverDialogOpen(false);
		// Return to menu to select difficulty
		exitToMenu();
	};

	const handleGameOverExit = () => {
		setGameOverDialogOpen(false);
		exitToMenu();
	};

	return (
		<Container
			maxWidth={false}
			disableGutters
			sx={{
				display: "flex",
				flexDirection: "column",
				gap: "0.5em",
				alignItems: "center",
				justifyContent: "center",
				position: "relative",
			}}
		>
			{/* Header with Exit button and Timer / Mistakes */}
			<Header>
				<ExitButton onClick={handleExitClick}>
					<HomeIcon />
					<div style={{ marginLeft: "0.2em" }}>Exit</div>
				</ExitButton>

				<Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
					{/* Timer */}
					<Typography
						variant="h6"
						sx={{ color: timerColor, fontFamily: '"Special Elite", cursive' }}
					>
						{formatTime(timeRemaining)}
					</Typography>
					{/* Mistake indicators */}
					<Box sx={{ display: "flex", gap: 0.5 }}>{mistakeIcons}</Box>
				</Box>
			</Header>

			{/* Sudoku Board */}
			<StyledBoard elevation={0}>
				{board.map((row, i) => (
					<Row key={i}>
						{row.map((cell, j) => {
							const isSelected =
								selectedCoords?.x === i && selectedCoords?.y === j;
							const peer = selectedCoords
								? isPeer(selectedCoords, { x: i as Index, y: j as Index })
								: false;
							const sameValue = !!(
								selectedValue &&
								cell.value &&
								selectedValue === cell.value
							);
							const conflict = conflicts[i]?.[j] ?? false;
							return (
								<Cell
									key={j}
									cell={cell}
									x={i as Index}
									y={j as Index}
									isSelected={isSelected}
									isPeer={peer}
									sameValue={sameValue}
									conflict={conflict}
									onClick={() => handleCellClick(i as Index, j as Index)}
								/>
							);
						})}
					</Row>
				))}
			</StyledBoard>

			{/* Number Pad */}
			<NumberPadContainer>
				{range(9).map((i) => {
					const num = i + 1;
					const disabled =
						!selectedCoords ||
						board[selectedCoords.x][selectedCoords.y].prefilled ||
						status !== "playing";
					return (
						<NumberControl
							key={num}
							number={num}
							completion={numberProgress[num] / 9}
							onClick={() => !disabled && handleNumberClick(num)}
							onDoubleClick={() => !disabled && handleNumberDoubleClick(num)}
							disabled={disabled}
						/>
					);
				})}
			</NumberPadContainer>

			{/* Action Buttons */}
			<ActionsContainer>
				<Action
					onClick={canUndo && status === "playing" ? undo : undefined}
					style={{ opacity: canUndo && status === "playing" ? 1 : 0.5 }}
				>
					<UndoIcon />
					<div>Undo</div>
				</Action>
				<RedoAction
					onClick={canRedo && status === "playing" ? redo : undefined}
					style={{ opacity: canRedo && status === "playing" ? 1 : 0.5 }}
				>
					<UndoIcon />
					<div>Redo</div>
				</RedoAction>
				<Action
					onClick={
						!selectedCoords ||
						board[selectedCoords.x][selectedCoords.y].prefilled ||
						status !== "playing"
							? undefined
							: eraseCell
					}
					style={{
						opacity:
							!selectedCoords ||
							board[selectedCoords.x][selectedCoords.y].prefilled ||
							status !== "playing"
								? 0.5
								: 1,
					}}
				>
					<DeleteIcon />
					<div>Erase</div>
				</Action>
				<Action
					onClick={
						!selectedCoords ||
						board[selectedCoords.x][selectedCoords.y].prefilled ||
						status !== "playing"
							? undefined
							: hint
					}
					style={{
						opacity:
							!selectedCoords ||
							board[selectedCoords.x][selectedCoords.y].prefilled ||
							status !== "playing"
								? 0.5
								: 1,
					}}
				>
					<SearchIcon />
					<div>Hint</div>
				</Action>
			</ActionsContainer>

			{/* Game Over Dialog */}
			<Dialog open={gameOverDialogOpen} onClose={handleGameOverExit}>
				<DialogTitle sx={{ fontFamily: '"Special Elite", cursive' }}>
					Game Over
					<IconButton
						aria-label="close"
						onClick={handleGameOverExit}
						sx={{ position: "absolute", right: 8, top: 8 }}
					>
						<CloseIcon />
					</IconButton>
				</DialogTitle>
				<DialogContent sx={{ fontFamily: '"Special Elite", cursive' }}>
					<Paper sx={{ p: 2, bgcolor: DeepOrange200 }}>
						<Typography variant="h6" align="center">
							{mistakes >= maxMistakes ? "Too many mistakes!" : "Time's up!"}
						</Typography>
						<Typography variant="body1" align="center" sx={{ mt: 1 }}>
							Would you like to try again?
						</Typography>
					</Paper>
				</DialogContent>
				<DialogActions>
					<Button onClick={handleGameOverNewGame} variant="contained">
						New Game
					</Button>
					<Button onClick={handleGameOverExit} variant="outlined">
						Exit to Menu
					</Button>
				</DialogActions>
			</Dialog>

			{/* Victory Message */}
			{status === "won" && (
				<Paper
					sx={{
						mt: 2,
						p: 2,
						bgcolor: LightBlue200,
						maxWidth: "400px",
						textAlign: "center",
					}}
				>
					<Typography variant="h6" align="center">
						🎉 Puzzle solved! 🎉
					</Typography>
					{difficulty === "easy" &&
						!mediumUnlocked &&
						completions.easy === 1 && (
							<Typography variant="body2" align="center" sx={{ mt: 1 }}>
								Congratulations! Medium difficulty is now unlocked.
							</Typography>
						)}
					{difficulty === "medium" && completions.medium === 1 && (
						<Typography variant="body2" align="center" sx={{ mt: 1 }}>
							Great! One more Medium win to unlock Hard.
						</Typography>
					)}
					{difficulty === "medium" &&
						completions.medium === 2 &&
						hardUnlocked && (
							<Typography variant="body2" align="center" sx={{ mt: 1 }}>
								Amazing! Hard difficulty is now unlocked.
							</Typography>
						)}
					<Button variant="contained" onClick={handleExitClick} sx={{ mt: 2 }}>
						Continue
					</Button>
				</Paper>
			)}

			{/* Exit Confirmation Dialog */}
			<Dialog open={exitDialogOpen} onClose={handleExitCancel}>
				<DialogTitle sx={{ fontFamily: '"Special Elite", cursive' }}>
					Exit to menu?
					<IconButton
						aria-label="close"
						onClick={handleExitCancel}
						sx={{ position: "absolute", right: 8, top: 8 }}
					>
						<CloseIcon />
					</IconButton>
				</DialogTitle>
				<DialogContent sx={{ fontFamily: '"Special Elite", cursive' }}>
					Your current progress will be lost.
				</DialogContent>
				<DialogActions>
					<Button onClick={handleExitCancel}>Cancel</Button>
					<Button
						onClick={handleExitConfirm}
						variant="contained"
						color="primary"
					>
						Exit
					</Button>
				</DialogActions>
			</Dialog>
		</Container>
	);
}
