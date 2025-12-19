'use client'
import React, {useEffect, useState, useCallback} from 'react'
import {useRouter} from 'next/navigation'
import OtpInput from 'react-otp-input'
import {useTheme} from '@libs/styles/styled'
import Box from '@libs/components/atoms/Box'
import Typography from '@libs/components/atoms/Typography'
import ImageBox from '@/libs/components/ImageBox'
import Button from '@libs/components/atoms/Button'
import {useRegisterPhoneNumberStore} from '@/libs/stores/useUerRegisterPhoneNumber'
import useVariants from '@/libs/uiHooks/useVariants'
import useCounter from '@/libs/uiHooks/useCounter'
import useAuthStore from '@/libs/stores/authStore'
import useLoginForm from './loginForm/useForm'
import {AUTH_URLS, CUSTOMER_URLS} from '@/api/urls'
import {PANDA_AUTH} from '@/constants/imagePaths'
import {MAIN_APP, ONBOARDING, REGISTER} from '@/constants/routes'
import {persianNumberConverter} from '@/libs/utils/persianNumberConverter'
import type {loginFormValue} from './loginForm/validations'
import useResendOtp from '@/api/login/hooks/useResendOtp'
import type {LoginApiDataResponse} from '@/api/login/types/loginType'
import type {ApiError} from '@/libs/http/requester'
import requester from '@/libs/http/requester'
import type {
  CustomerProfileApiData,
  RegistrationStepName,
} from '@/api/customer/types/getCustomerProfileType'
import {RegistrationStepEnum} from '@/api/customer/types/getCustomerProfileType'
import type {AxiosResponse} from 'axios'
import useMutate from '@/libs/http/useMutate'
import LoadingButton from '@/libs/components/loading/LoadingButton'

export default function SendOtp() {
  const [otp, setOtp] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const {push} = useRouter()
  const {phone_number} = useRegisterPhoneNumberStore()
  const {bold20, regular16, regular12} = useVariants()
  const theme = useTheme()
  const {time, counter, resetCounter} = useCounter()
  const {resendOtp} = useResendOtp()
  const {login, accessToken} = useAuthStore()
  const {handleSubmit, setValue} = useLoginForm()

  useEffect(() => {
    if (phone_number) {
      setValue('phone_number', persianNumberConverter(phone_number))
    } else {
      push(REGISTER.path)
    }
  }, [phone_number, push, setValue])

  const {submitHandler, isSending, response} = useMutate<
    LoginApiDataResponse,
    loginFormValue
  >({
    url: AUTH_URLS.LOGIN,
    hasHeader: false,
  })

  useEffect(() => {
    const tokens = response?.result?.tokens
    if (tokens) {
      login(tokens.access_token, tokens.refresh_token)
    }
  }, [response?.result?.tokens, login])

  useEffect(() => {
    const fetchProfileData = async () => {
      if (!accessToken) return
      setIsLoading(true)
      try {
        const response: AxiosResponse<CustomerProfileApiData> =
          await requester.get(CUSTOMER_URLS.PROFILE, {
            headers: {Authorization: `Bearer ${accessToken}`},
          })

        const stepNumber =
          RegistrationStepEnum[
            response.data.result.registration_step as RegistrationStepName
          ]

        if (stepNumber !== RegistrationStepEnum['InterestSelection']) {
          push(ONBOARDING.path)
        } else {
          push(MAIN_APP.path)
        }
      } catch (error: unknown) {
        const err = error as ApiError<unknown>
        if (err.status === 404) {
          push(ONBOARDING.path)
        }
      } finally {
        setIsLoading(false)
      }
    }

    fetchProfileData()
  }, [accessToken, push])

  const handleChangeOtp = useCallback(
    (otp: string) => {
      setOtp(otp)
      setValue('otp', otp)
    },
    [setValue]
  )

  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        maxHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#E9EEF3',
        overflow: 'hidden',
      }}
    >
      <Box
        sx={{
          flex: '1 1 auto',
          minHeight: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          paddingTop: {xs: 2, sm: 3},
          paddingX: {xs: 2, sm: 3},
          overflow: 'hidden',
        }}
      >
        <ImageBox
          src={PANDA_AUTH}
          sx={{
            width: {xs: '280px'},
            maxWidth: '100%',
            height: 'auto',
            aspectRatio: 'auto',
            objectFit: 'contain',
          }}
        />
      </Box>
      <Box
        sx={{
          width: '100%',
          flexShrink: 0,
          backgroundColor: 'common.white',
          padding: {xs: '20px 18px'},
          borderRadius: {xs: '40px 40px 0 0', sm: '40px 60px 0 0'},
          boxSizing: 'border-box',
          boxShadow: '0px 2px 4px -1px #00000033, 0px 4px 5px 0px #00000024',
          display: 'flex',
          flexDirection: 'column',
          gap: {xs: 2.5, sm: 3},
          height: {xs: '55vh'},
          overflowY: 'auto',
          justifyContent: 'space-between',
        }}
      >
        <Box display='flex' flexDirection='column' gap={1.5}>
          <Typography variant={bold20}>تایید شماره موبایل</Typography>
          <Typography variant={regular16} color='grey.500'>
            کد ارسال شده به شماره {phone_number} را وارد کنید.
          </Typography>
          <Typography
            sx={{cursor: 'pointer'}}
            onClick={() => push(REGISTER.path)}
            color='secondary.600'
          >
            ویرایش شماره
          </Typography>
          <Box
            display='flex'
            flexDirection='column'
            gap={3}
            alignItems='center'
            sx={{paddingTop: 2}}
          >
            <OtpInput
              value={otp}
              inputType='tel'
              onChange={handleChangeOtp}
              numInputs={6}
              renderInput={props => <input {...props} />}
              containerStyle={{gap: 12, flexDirection: 'row-reverse'}}
              inputStyle={{
                width: 32,
                height: 32,
                fontSize: 14,
                borderRadius: 12,
                textAlign: 'center',
                border: `1px solid ${theme.palette.grey[200]}`,
                WebkitAppearance: 'none',
                MozAppearance: 'textfield',
              }}
            />
            {counter ? (
              <Typography variant={regular12}>
                {time} ثانیه تا ارسال دوباره کد
              </Typography>
            ) : (
              <Button
                variant='text'
                size='small'
                onClick={() =>
                  resendOtp(phone_number, {
                    onSuccess: () => {
                      resetCounter()
                    },
                  })
                }
              >
                ارسال مجدد
              </Button>
            )}
          </Box>
        </Box>
        <LoadingButton
          disabled={otp.length !== 6 || !phone_number}
          onClick={handleSubmit(submitHandler)}
          isLoading={isSending || isLoading}
          fullWidth
          sx={{borderRadius: '12px', mb: '16px'}}
        >
          تایید و ادامه
        </LoadingButton>
      </Box>
    </Box>
  )
}
