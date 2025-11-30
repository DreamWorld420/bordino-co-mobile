'use client'
import {REGISTER} from '@/constants/routes'
import useAuthStore from '@/libs/stores/authStore'
import Box, {type BoxProps} from '@libs/components/atoms/Box'
import styled from '@libs/styles/styled'
import {useRouter} from 'next/navigation'
import {memo, useEffect} from 'react'

function PwaAppPageLayout({children, ...restProps}: Readonly<BoxProps>) {
  const {isLoggedIn} = useAuthStore()
  const {push} = useRouter()

  useEffect(() => {
    if (!isLoggedIn) {
      push(REGISTER.path)
    }
  }, [isLoggedIn, push])

  return <Wrapper {...restProps}>{children}</Wrapper>
}

const Wrapper = styled(Box)(({theme}) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(4),
  marginInline: theme.spacing(2),
}))

export default memo(PwaAppPageLayout)
