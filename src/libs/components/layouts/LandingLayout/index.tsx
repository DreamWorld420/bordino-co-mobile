'use client'
import type {ReactNode} from 'react'
import Box from '@libs/components/atoms/Box'
import {useDevice} from '@/libs/uiHooks/device'
import styled from '@libs/styles/styled'
import Navbar from '@/libs/components/landing/Navbar'
import {memo} from 'react'

interface Props {
  children: ReactNode
}

function LandingLayout({children}: Readonly<Props>) {
  const {isTablet} = useDevice()
  return (
    <>
      <Navbar />
      <Box display='flex' flexDirection='column' minHeight='100vh'>
        <Box
          component='main'
          flexGrow={1}
          sx={{paddingBottom: isTablet ? 7 : 'inherit'}}
        >
          <PageWrapper isTablet={isTablet}>{children}</PageWrapper>
        </Box>
      </Box>
    </>
  )
}

const PageWrapper = styled(Box, {
  shouldForwardProp: prop => prop !== 'isTablet',
})<{isTablet: boolean}>(({theme, isTablet}) => ({
  maxWidth: 1440,
  display: 'flex',
  flexDirection: 'column',
  margin: 'auto',
  marginBlock: isTablet ? theme.spacing(4) : theme.spacing(8),
  width: '90%',
}))

export default memo(LandingLayout)
