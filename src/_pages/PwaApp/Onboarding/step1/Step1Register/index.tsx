'use client'
import type {StepProps} from '@/libs/components/Stepper/LinearStepper/interfaces'
import useStep1 from '../useStep1'
import BaseStep1 from '../BaseStep1'
import {CUSTOMER_URLS} from '@/api/urls'
import {memo, useCallback, useState} from 'react'
import useMutate from '@/libs/http/useMutate'
import useOnboarding from '@pages/PwaApp/Onboarding/useOnboarding'

function Step1Register({
  activeStep,
  stepsCount,
  handlePrev,
}: Readonly<Omit<StepProps, 'handleNext'>>) {
  const step1CommonProps = useStep1()
  const {setStepDirectly} = useOnboarding()
  const [showWelcomeDialog, setShowWelcomeDialog] = useState(false)

  // After welcome dialog closes, go to Step5 (first description page)
  const handleWelcomeDialogClose = useCallback(() => {
    setShowWelcomeDialog(false)
    // Jump directly to Step5 (skip Step2, Step3, Step4)
    // Step5 is the first description page
    setStepDirectly(5)
  }, [setStepDirectly])

  const {submitHandler, isSending} = useMutate({
    url: CUSTOMER_URLS.CUSTOMER_REGISTER,
    hasHeader: true,
    onSuccess: () => {
      // Show welcome dialog after successful submission
      setShowWelcomeDialog(true)
    },
  })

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
  )
}

export default memo(Step1Register)
