import {useForm} from 'react-hook-form'
import {step1Schema, type Step1FormValue} from './validations'
import {yupResolver} from '@hookform/resolvers/yup'

export default function useStep1Form() {
  return useForm<Step1FormValue>({
    mode: 'onBlur',
    resolver: yupResolver(step1Schema),
  })
}
