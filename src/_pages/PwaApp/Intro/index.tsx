'use client'
import Stepper from '@/libs/components/Stepper/DotsStepper'
import {useRouter} from 'next/navigation'
import React, {useCallback} from 'react'
import {INTRO_DATA} from './constants'
import {REGISTER} from '@/constants/routes'

export default function Intro() {
  const {push} = useRouter()

  const onComplete = useCallback(() => {
    push(REGISTER.path)
  }, [push])

  return <Stepper steps={INTRO_DATA} onComplete={onComplete} />
}
