import React from "react";

import { CellButton, NoteGrid, NoteNumber } from "./styles";

import { type CellMeta } from "@/libs/hooks/useSudoku";
import type { CellValue } from "@/libs/utils/sudoku-generation";
import { type Index, range } from "@/libs/utils/sudoku-generation";
import {
	ControlNumberColor,
	DeepOrange200,
	DeepOrange600,
	LightBlue100,
	LightBlue200,
	LightBlue300,
} from "@/libs/utils/sudoku-theme";

export interface CellComponentProps {
	cell: CellMeta;
	x: Index;
	y: Index;
	isSelected: boolean;
	isPeer: boolean;
	sameValue: boolean;
	conflict: boolean;
	onClick: () => void;
}

export function Cell({
	cell,
	isSelected,
	isPeer,
	sameValue,
	conflict,
	onClick,
}: CellComponentProps) {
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
