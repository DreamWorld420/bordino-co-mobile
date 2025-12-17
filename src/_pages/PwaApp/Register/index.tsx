'use client'
import React, {useCallback, useEffect} from 'react'
import Box from '@libs/components/atoms/Box'
import ImageBox from '@libs/components/ImageBox'
import {PANDA_AUTH} from '@/constants/imagePaths'
import useRegisterForm from './registerForm/useForm'
import {AUTH_URLS} from '@/api/urls'
import Typography from '@libs/components/atoms/Typography'
import TextField from '@/libs/components/fields/Textfield'
import Link from '@/libs/components/Link'
import {OTP, RULES} from '@/constants/routes'
import type {registerFormValue} from './registerForm/validations'
import {useRouter} from 'next/navigation'
import PwaOnBoardingPageLayout from '@/libs/components/layouts/PwaOnBoardingPageLayout'
import {useRegisterPhoneNumberStore} from '@/libs/stores/useUerRegisterPhoneNumber'
import useResendOtp from '@/api/login/hooks/useResendOtp'
import type {RegisterApiDataResponse} from '@/api/login/types/registerType'
import {RegistrationType} from '@/api/login/types/registerType'
import useMutate from '@/libs/http/useMutate'
import LoadingButton from '@/libs/components/loading/LoadingButton'

export default function Register() {
  const form = useRegisterForm()
  const {setPhoneNumber, phone_number} = useRegisterPhoneNumberStore()
  const {push} = useRouter()

  useEffect(() => {
    form.setValue('phone_number', phone_number)
  }, [form, phone_number])

  const {resendOtp} = useResendOtp()

  const registerOnSuccess = useCallback(
    (data: RegisterApiDataResponse) => {
      const phoneNumber = form.getValues('phone_number')
      if (data.result.status === RegistrationType.isRegisteredBefore) {
        resendOtp(phoneNumber, {
          onSuccess: () => push(OTP.path),
          onFinally: () => setPhoneNumber(phoneNumber),
        })
      } else {
        push(OTP.path)
        setPhoneNumber(phoneNumber)
      }
    },
    [form, push, resendOtp, setPhoneNumber]
  )

  const {submitHandler, isSending} = useMutate<
    RegisterApiDataResponse,
    registerFormValue
  >({
    url: AUTH_URLS.REGISTER,
    onSuccess: registerOnSuccess,
    hasHeader: false,
  })

  const handleButtonClick = useCallback(() => {
    form.handleSubmit(submitHandler)()
  }, [form, submitHandler])

  return (
    <PwaOnBoardingPageLayout>
      <ImageBox src={PANDA_AUTH} width={280} height={320} />
      <Box display={'flex'} flexDirection={'column'} gap={4}>
        <Box display={'flex'} flexDirection={'column'} gap={1.5}>
          <Typography variant={'20-bold'}>ورود | ثبت‌نام</Typography>
          <Typography variant={'16-regular'}>
            برای ورود یا ثبت‌نام شماره همراه خود را وارد کنید.
          </Typography>
        </Box>
        <TextField
          maxLen={10}
          name={'phone_number'}
          form={form}
          label='شماره همراه'
          inputType='number'
        />
        <Box
          display={'flex'}
          flexDirection={'column'}
          gap={3}
          alignItems={'center'}
        >
          <LoadingButton
            fullWidth
            onClick={handleButtonClick}
            isLoading={isSending}
          >
            ورود
          </LoadingButton>
          <Typography variant={'12-regular'}>
            با ثبت‌نام در چنسی،
            <Link href={RULES.path}>شرایط و قوانین</Link> را قبول میکنم!
          </Typography>
        </Box>
      </Box>
    </PwaOnBoardingPageLayout>
  )
}
