'use client'
import React, {memo, useCallback, useState} from 'react'
import BaseStepper, {Step, StepLabel} from '@libs/components/atoms/Stepper'
import Box from '@libs/components/atoms/Box'
import Typography from '@libs/components/atoms/Typography'
import Button from '@libs/components/atoms/Button'
import ImageBox from '@libs/components/ImageBox'
import StepIcon from './StepIcon'
import PwaOnBoardingPageLayout from '@libs/components/layouts/PwaOnBoardingPageLayout'
interface StepProps {
  title: string
  message: string
  image: string
}
interface Props {
  steps: StepProps[]
  onComplete: () => void
}
function Stepper({steps, onComplete}: Readonly<Props>) {
  const [activeStep, setActiveStep] = useState(0)

  const handleNext = useCallback(() => {
    if (activeStep === steps.length - 1) {
      onComplete()
    } else {
      setActiveStep(prevActiveStep => prevActiveStep + 1)
    }
  }, [activeStep, onComplete, steps.length])

  const handlePrev = useCallback(() => {
    if (activeStep > 0) {
      setActiveStep(prevActiveStep => prevActiveStep - 1)
    }
  }, [activeStep])

  const handleSwipe = useCallback(
    (direction: 'left' | 'right') => {
      if (direction === 'left') {
        handleNext()
      } else if (direction === 'right') {
        handlePrev()
      }
    },
    [handleNext, handlePrev]
  )

  let startX: number
  const handleTouchStart = (e: React.TouchEvent) => {
    startX = e.touches[0].clientX
  }
  const handleTouchMove = (e: React.TouchEvent) => {
    const currentX = e.touches[0].clientX
    const diffX = startX - currentX
    if (diffX > 50) {
      handleSwipe('left')
    } else if (diffX < -50) {
      handleSwipe('right')
    }
  }
  return (
    <PwaOnBoardingPageLayout>
      <Box
        display={'flex'}
        flexDirection={'column'}
        gap={2}
        alignItems={'center'}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
      >
        <ImageBox
          src={steps[activeStep].image}
          alt={steps[activeStep].title}
          width={280}
          height={320}
        />
        <Typography variant={'20-bold'}>{steps[activeStep].title}</Typography>
        <Typography textAlign={'center'} variant={'16-regular'}>
          {steps[activeStep].message}
        </Typography>
      </Box>
      <BaseStepper
        activeStep={activeStep}
        sx={{
          '& .MuiStepConnector-root': {
            display: 'none',
          },
          '& .MuiStep-root': {
            padding: 0,
            margin: 0,
          },
          '&.MuiStepper-root': {flexDirection: 'row-reverse'},
        }}
      >
        {steps.map((step, index) => (
          <Step key={step.title}>
            <StepLabel
              sx={{
                padding: 0,
                '& .MuiStepLabel-iconContainer': {
                  padding: 0,
                },
              }}
              icon={<StepIcon active={activeStep === index} />}
            />
          </Step>
        ))}
      </BaseStepper>
      <Button
        onClick={handleNext}
        fullWidth
        variant='contained'
        color='primary'
      >
        {activeStep === steps.length - 1 ? 'شروع' : 'ادامه'}
      </Button>
    </PwaOnBoardingPageLayout>
  )
}

export default memo(Stepper)
