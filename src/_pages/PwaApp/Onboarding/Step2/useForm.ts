import {useForm} from 'react-hook-form'
import {step2Schema, type Step2FormValue} from './validations'
import {yupResolver} from '@hookform/resolvers/yup'

export default function useStep2Form() {
  return useForm<Step2FormValue>({
    mode: 'onBlur',
    resolver: yupResolver(step2Schema),
  })
}
