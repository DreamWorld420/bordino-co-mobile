import React from "react";

import PwaAppLayout from "@/libs/components/layouts/PwaAppLayout";
import ThemeProvider from "@/libs/styles/ThemeProvider";
import theme from "@/libs/utils/sudoku-theme";

export default async function SudokuLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<ThemeProvider theme={theme}>
			<PwaAppLayout>{children}</PwaAppLayout>
		</ThemeProvider>
	);
}
