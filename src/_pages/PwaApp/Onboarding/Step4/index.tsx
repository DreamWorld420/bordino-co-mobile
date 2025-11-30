import LinearStepper from '@/libs/components/Stepper/LinearStepper'
import type {StepProps} from '@/libs/components/Stepper/LinearStepper/interfaces'
import React, {useCallback, useEffect} from 'react'
import useGeneralStepOnSuccess from '../useGeneralStepOnSuccess'
import useGetInterestSelection from '@/api/customer/hooks/useGetInterestSelection'
import useStep4Form from './useForm'
import {CUSTOMER_URLS} from '@/api/urls'
import MultiPictureChoiceFields from '@/libs/components/fields/Choice/Multi/MultiPictureChoiceFields'
import useStep4 from './useStep4'
import {useRouter} from 'next/navigation'
import {MAIN_APP} from '@/constants/routes'
import useMutate from '@/libs/http/useMutate'

export default function Step4({
  activeStep,
  handlePrev,
  stepsCount,
}: Readonly<Omit<StepProps, 'handleNext'>>) {
  const form = useStep4Form()
  const {data} = useGetInterestSelection()
  const {STEP4_OPTIONS} = useStep4()
  const {push} = useRouter()

  useEffect(() => {
    if (data?.result) {
      form.reset(data.result)
    }
  }, [data?.result, form])

  const {onSuccess} = useGeneralStepOnSuccess()

  const handleOnSuccess = useCallback(() => {
    onSuccess()
    push(MAIN_APP.path)
  }, [onSuccess, push])

  const {submitHandler, isSending} = useMutate({
    url: CUSTOMER_URLS.INTEREST_SELECTION,
    hasHeader: true,
    onSuccess: handleOnSuccess,
    method: 'PATCH',
  })

  return (
    <LinearStepper
      form={form}
      activeStep={activeStep}
      stepsCount={stepsCount}
      handlePrev={handlePrev}
      title='چرا دارید از برنامه ما استفاده میکنید ؟'
      submitHandler={submitHandler}
      isSubmitting={isSending}
    >
      <MultiPictureChoiceFields
        form={form}
        name='favorite_categories'
        options={STEP4_OPTIONS}
      />
    </LinearStepper>
  )
}
