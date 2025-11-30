'use client'
import type {StepProps} from '@/libs/components/Stepper/LinearStepper/interfaces'
import useStep1 from '../useStep1'
import BaseStep1 from '../BaseStep1'
import {CUSTOMER_URLS} from '@/api/urls'
import {memo} from 'react'
import useGeneralStepOnSuccess from '@pages/PwaApp/Onboarding/useGeneralStepOnSuccess'
import useMutate from '@/libs/http/useMutate'

function Step1Register({
  activeStep,
  handleNext,
  stepsCount,
  handlePrev,
}: Readonly<StepProps>) {
  const step1CommonProps = useStep1()

  const {onSuccess} = useGeneralStepOnSuccess({handleNext})

  const {submitHandler, isSending} = useMutate({
    url: CUSTOMER_URLS.CUSTOMER_REGISTER,
    hasHeader: true,
    onSuccess,
  })

  return (
    <BaseStep1
      handlePrev={handlePrev}
      activeStep={activeStep}
      stepsCount={stepsCount}
      {...step1CommonProps}
      submitHandler={submitHandler}
      isSubmitting={isSending}
    />
  )
}

export default memo(Step1Register)
