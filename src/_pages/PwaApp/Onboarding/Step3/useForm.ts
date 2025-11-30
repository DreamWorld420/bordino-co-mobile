import {useForm} from 'react-hook-form'
import {step3Schema, type Step3FormValue} from './validations'
import {yupResolver} from '@hookform/resolvers/yup'

export default function useStep3Form() {
  return useForm<Step3FormValue>({
    mode: 'onChange',
    resolver: yupResolver(step3Schema),
  })
}
