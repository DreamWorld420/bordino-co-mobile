'use client'
import React, {useMemo} from 'react'
import Box from '@libs/components/atoms/Box'
import Step1 from './step1/Step1Update'
import Step2 from './Step2'
import useOnboarding from './useOnboarding'
import Step1Register from './step1/Step1Register'
import Step3 from './Step3'
import Step4 from './Step4'
import Step5 from './Step5'
import Step6 from './Step6'
import Step7 from './Step7'

export default function Onboarding() {
  const {step, mustRegisterUser, ...rest} = useOnboarding()

  const currentStep = useMemo(() => {
    switch (step) {
      case 1: {
        if (mustRegisterUser) {
          return <Step1Register {...rest} activeStep={step} stepsCount={7} />
        } else {
          return <Step1 {...rest} activeStep={step} stepsCount={7} />
        }
      }
      case 2: {
        return <Step2 activeStep={step} stepsCount={7} {...rest} />
      }
      case 3: {
        return <Step3 activeStep={step} {...rest} stepsCount={7} />
      }
      case 4: {
        return <Step4 activeStep={step} {...rest} stepsCount={7} />
      }
      case 5: {
        return <Step5 activeStep={step} {...rest} stepsCount={7} />
      }
      case 6: {
        return <Step6 activeStep={step} {...rest} stepsCount={7} />
      }
      case 7: {
        return <Step7 activeStep={step} {...rest} stepsCount={7} />
      }
    }
  }, [mustRegisterUser, rest, step])

  return <Box>{currentStep}</Box>
}
