"use client";

import { type ReactNode, useMemo } from "react";

import { Fonts } from "./Font";
import Rtl from "./Rtl";
import useDynamicTheme from "./useThemeGenerator";
import {
	ThemeProvider as MuiThemeProvider,
	createTheme,
} from "@mui/material/styles";

interface Props {
	children: ReactNode;
}

export default function ThemeProvider({ children }: Readonly<Props>) {
	const dynamicTheme = useDynamicTheme();
	const theme = useMemo(() => createTheme(dynamicTheme), [dynamicTheme]);
	return (
		<Rtl>
			<Fonts />
			<MuiThemeProvider theme={theme}>{children}</MuiThemeProvider>
		</Rtl>
	);
}
