"use client";

import { memo, useCallback, useState } from "react";

import BaseStep1 from "@/_pages/PwaApp/Onboarding/step1/BaseStep1";
import useStep1 from "@/_pages/PwaApp/Onboarding/step1/useStep1";
import { CUSTOMER_URLS } from "@/api/urls";
import type { StepProps } from "@/libs/components/Stepper/LinearStepper/interfaces";
import useMutate from "@/libs/http/useMutate";

interface Step1RegisterProps extends Omit<StepProps, "handleNext"> {
	setStepDirectly?: (stepNumber: number) => void;
}

function Step1Register({
	activeStep,
	stepsCount,
	handlePrev,
	setStepDirectly,
}: Readonly<Step1RegisterProps>) {
	const step1CommonProps = useStep1();
	const [showWelcomeDialog, setShowWelcomeDialog] = useState(false);

	const handleWelcomeDialogClose = useCallback(() => {
		setShowWelcomeDialog(false);
		if (setStepDirectly) {
			setStepDirectly(5);
		}
	}, [setStepDirectly]);

	const { submitHandler, isSending } = useMutate({
		url: CUSTOMER_URLS.CUSTOMER_REGISTER,
		hasHeader: true,
		onSuccess: () => {
			setShowWelcomeDialog(true);
		},
	});

	return (
		<BaseStep1
			handlePrev={handlePrev}
			activeStep={activeStep}
			stepsCount={stepsCount}
			{...step1CommonProps}
			submitHandler={submitHandler}
			isSubmitting={isSending}
			onWelcomeDialogClose={handleWelcomeDialogClose}
			showWelcomeDialog={showWelcomeDialog}
		/>
	);
}

export default memo(Step1Register);
