"use client";

import { useEffect } from "react";

import { useRouter } from "next/navigation";

import { REGISTER } from "@/constants/routes";

export default function Intro() {
	const { push } = useRouter();

	useEffect(() => {
		push(REGISTER.path);
	}, [push]);

	return null;
}
