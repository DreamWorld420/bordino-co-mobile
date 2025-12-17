'use client'
import React, {useEffect, useState, useCallback} from 'react'
import {useRouter} from 'next/navigation'
import OtpInput from 'react-otp-input'
import styled, {useTheme} from '@libs/styles/styled'
import Box from '@libs/components/atoms/Box'
import Typography from '@libs/components/atoms/Typography'
import ImageBox from '@/libs/components/ImageBox'
import Button from '@libs/components/atoms/Button'
import PwaOnBoardingPageLayout from '@/libs/components/layouts/PwaOnBoardingPageLayout'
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
    <PwaOnBoardingPageLayout>
      <ImageBox src={PANDA_AUTH} width={280} height={320} />
      <Wrapper>
        <ContentWrapper>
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
          </Box>
          <Box
            display='flex'
            flexDirection='column'
            gap={3}
            alignItems='center'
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
        </ContentWrapper>
        <LoadingButton
          disabled={otp.length !== 6 || !phone_number}
          onClick={handleSubmit(submitHandler)}
          isLoading={isSending || isLoading}
        >
          تایید و ادامه
        </LoadingButton>
      </Wrapper>
    </PwaOnBoardingPageLayout>
  )
}

const Wrapper = styled(Box)(({theme}) => ({
  display: 'flex',
  gap: theme.spacing(6),
  flexDirection: 'column',
  paddingBlock: theme.spacing(6),
}))

const ContentWrapper = styled(Box)(({theme}) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(3),
}))
