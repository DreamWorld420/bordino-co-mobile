'use client'
import {HeaderWrapper} from '@/_pages/PwaApp/Wallet'
import {MAIN_APP, PROFILE, REGISTER} from '@/constants/routes'
import useAuthStore from '@/libs/stores/authStore'
import Box, {type BoxProps} from '@libs/components/atoms/Box'
import styled from '@libs/styles/styled'
import Link from 'next/link'

import {useRouter} from 'next/navigation'
import {memo, useEffect} from 'react'

import Image from 'next/image'

/**
 * @component
 * @param props - component props
 * @param rightAction - custom component placed right side the header
 */
function PwaAppPageLayout({
  children,
  rightAction,
  ...restProps
}: Readonly<BoxProps> & {
  rightAction?: React.ReactNode
}) {
  const {isLoggedIn} = useAuthStore()
  const {push} = useRouter()

  useEffect(() => {
    if (!isLoggedIn) {
      push(REGISTER.path)
    }
  }, [isLoggedIn, push])

  return (
    <Wrapper {...restProps}>
      <Box display={'flex'} justifyContent={'center'}>
        <HeaderWrapper
          sx={{
            justifyContent: !!rightAction ? 'space-between' : 'end',
            alignItems: 'center',
            height: '32px',
            maxHeight: '32px',
            paddingInlineStart: '12px',
            paddingInlineEnd: '20px',
            paddingTop: '12px',
            width: '100%',
          }}
        >
          {rightAction}

          <Box display={'flex'} alignItems={'center'} gap={1.5}>
            <Link
              href={MAIN_APP.path}
              style={{
                height: 24,
                maxHeight: 24,
                minHeight: 24,
              }}
            >
              <Image
                quality={100}
                width={24}
                height={24}
                alt='home'
                src={'/media/App/fairy-wheel.svg'}
              />
            </Link>

            <Link
              href={PROFILE.path}
              style={{
                height: 32,
                maxHeight: 32,
                minHeight: 32,
              }}
            >
              <Image
                quality={100}
                width={32}
                height={32}
                alt='profile'
                src={'/media/App/default-user-avatar-male.svg'}
              />
            </Link>
          </Box>
        </HeaderWrapper>
      </Box>

      {children}
    </Wrapper>
  )
}

const Wrapper = styled(Box)(({theme}) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(4),
  marginInline: theme.spacing(2),
}))

export default memo(PwaAppPageLayout)
