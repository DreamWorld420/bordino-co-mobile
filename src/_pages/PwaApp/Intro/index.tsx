'use client'
import {REGISTER} from '@/constants/routes'
import {useRouter} from 'next/navigation'
import {useEffect} from 'react'

export default function Intro() {
  const {push} = useRouter()

  useEffect(() => {
    push(REGISTER.path)
  }, [push])

  return null
}
