'use client'

import LandingButton from '@/libs/components/atoms/LandingButton'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Image from 'next/image'

export default function Home() {
  return (
    <Stack position='relative'>
      <Box
        sx={{
          backgroundColor: theme => theme.palette['primary-light'][800],
          width: '500px',
          height: '600px',
          borderRadius: '50%',
          position: 'absolute',
          zIndex: -10,
          filter: 'blur(300px)',
          top: '200px',
          left: '-100px',
        }}
      />
      <Box
        sx={{
          backgroundColor: theme => theme.palette.blue[800],
          width: '300px',
          height: '400px',
          borderRadius: '50%',
          position: 'absolute',
          zIndex: -10,
          filter: 'blur(300px)',
          top: '500px',
          right: '-100px',
        }}
      />

      <Stack alignItems={'center'} width={'100%'} marginTop={{lg: '100px'}}>
        <Stack maxWidth={'891px'} alignItems={'center'}>
          <Typography fontSize={{lg: 20}} textAlign={'center'} fontWeight={500}>
            <Typography
              component='span'
              fontSize={'inherit'}
              color='primary.main'
              fontWeight={700}
            >
              بوردینو
            </Typography>
            &nbsp;پلتفرم سرگرمی–تسک محور است که به کاربران اجازه میدهد با انجام
            ماموریت ها امتیاز کسب کنند. این امتیازها را کاربر می‌تواند به بلیط
            قرعه کشی یا شانس چرخاندن گردونه تبدیل و جایزه دریافت کند.
          </Typography>
          <LandingButton
            sx={{
              maxWidth: 'fit-content',
              paddingY: '7.5px',
              paddingX: '38px',
              fontSize: 18,
              lineHeight: '25px',
              marginTop: '24px',
            }}
          >
            شروع کن
          </LandingButton>
          <Box
            sx={{
              position: 'relative',
              width: {xs: '211px', lg: '282px'},
              height: {xs: '432px', lg: '577px'},
              marginTop: '32px',
            }}
          >
            <Image
              src='/media/home/hero-mobile.svg'
              alt='hero image'
              fill
              objectFit='contain'
            />
          </Box>
        </Stack>
      </Stack>
    </Stack>
  )
}
