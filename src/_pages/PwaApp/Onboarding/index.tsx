'use client'
import React, {useMemo} from 'react'
import Box from '@libs/components/atoms/Box'
import Step1 from './step1/Step1Update'
import Step2 from './Step2'
import useOnboarding from './useOnboarding'
import Step1Register from './step1/Step1Register'
import Step3 from './Step3'
import Step4 from './Step4'

export default function Onboarding() {
  const {step, mustRegisterUser, ...rest} = useOnboarding()

  const currentStep = useMemo(() => {
    switch (step) {
      case 1: {
        if (mustRegisterUser) {
          return <Step1Register {...rest} activeStep={step} stepsCount={4} />
        } else {
          return <Step1 {...rest} activeStep={step} stepsCount={4} />
        }
      }
      case 2: {
        return <Step2 activeStep={step} stepsCount={4} {...rest} />
      }
      case 3: {
        return <Step3 activeStep={step} {...rest} stepsCount={4} />
      }
      case 4: {
        return <Step4 activeStep={step} {...rest} stepsCount={4} />
      }
    }
  }, [mustRegisterUser, rest, step])

  return <Box>{currentStep}</Box>
}
