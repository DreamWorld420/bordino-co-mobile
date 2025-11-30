import useGetCustomerProfile from '@/api/customer/hooks/useGetCustomerProfile'
import type {RegistrationStepName} from '@/api/customer/types/getCustomerProfileType'
import {RegistrationStepEnum} from '@/api/customer/types/getCustomerProfileType'
import {MAIN_APP} from '@/constants/routes'
import {useRouter} from 'next/navigation'
import {useCallback, useEffect, useMemo, useState} from 'react'

export default function useOnboarding() {
  const {data, error} = useGetCustomerProfile()

  const {push} = useRouter()
  const extractCurrentStep = useMemo(() => {
    const stepName = data?.result.registration_step
    if (stepName) {
      return (
        RegistrationStepEnum[
          data?.result.registration_step as RegistrationStepName
        ] + 1
      )
    } else {
      return 1
    }
  }, [data?.result.registration_step])

  const [step, setStep] = useState(extractCurrentStep)

  useEffect(() => {
    setStep(extractCurrentStep)
  }, [extractCurrentStep])
  useEffect(() => {
    if (step > 4) {
      push(MAIN_APP.path)
    }
  }, [extractCurrentStep, push, step])

  const mustRegisterUser = useMemo(() => {
    if (error && error.status === 404) {
      return true
    }
    if (!error && !data) {
      return true
    }
    return false
  }, [data, error])

  const handleNext = useCallback(() => {
    setStep(prevStep => prevStep + 1)
  }, [])

  const handlePrev = useCallback(() => {
    setStep(prevStep => prevStep - 1)
  }, [])

  return {step, handleNext, handlePrev, mustRegisterUser}
}
