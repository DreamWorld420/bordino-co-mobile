'use client'

import {MAIN_APP} from '@/constants/routes'
import LandingButton from '@/libs/components/atoms/LandingButton'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import {styled} from '@mui/material/styles'
import Typography from '@mui/material/Typography'
import Image from 'next/image'
import Link from 'next/link'
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos'
import ImageBox from '@/libs/components/ImageBox'
import {LOGO_ADDRESS} from '@/constants/imagePaths'

const BackgroundBlob = styled(Box)({
  borderRadius: '50%',
  position: 'absolute',
  zIndex: -10,
})

export default function Home() {
  return (
    <Stack position='relative' width={'100%'}>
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
          <Link href={MAIN_APP.path}>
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
          </Link>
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

            <BackgroundBlob
              sx={{
                backgroundColor: theme => theme.palette['primary-light'][800],
                width: '500px',
                height: '600px',
                filter: 'blur(300px)',
                top: '-200px',
                left: '-500px',
              }}
            />
            <BackgroundBlob
              sx={{
                backgroundColor: theme => theme.palette.blue[800],
                width: '300px',
                height: '400px',
                filter: 'blur(300px)',
                top: '200px',
                right: '-100px',
              }}
            />
          </Box>
        </Stack>
      </Stack>

      <Container
        maxWidth='xl'
        sx={{
          marginTop: '200px',
        }}
      >
        <Stack direction='row' justifyContent={'space-between'}>
          <Stack gap={'28px'}>
            <Typography
              sx={{
                backgroundColor: theme => theme.palette['secondary-light'][200],
                borderRadius: '16px',
                paddingY: '4px',
                paddingX: '8px',
                color: theme => theme.palette.blue[900],
                maxWidth: 'fit-content',
              }}
            >
              در این قرعه کشی، همه برنده اند.
            </Typography>
            <Typography
              sx={{
                color: theme => theme.palette['primary-light'][900],
                fontWeight: 700,
                fontSize: '36px',
              }}
            >
              قرعه کشی های خفن و واقعی.
            </Typography>
            <Typography
              sx={{
                color: theme => theme.bdn.grey.g550,
                fontSize: '24px',
                fontWeight: 500,
                maxWidth: {lg: '680px'},
              }}
            >
              در قرعه‌کشی‌های ما، شانس برنده شدن به شما نزدیک‌تر از همیشه است!
              کافی است یکی از شش توپ را به درستی از میان اعداد 1 تا 40 انتخاب
              کنید تا برنده شوید.
            </Typography>
          </Stack>

          <Box
            sx={{
              position: 'relative',
              width: '362px',
              height: '579px',
            }}
          >
            <Image
              src='/media/home/landing-mobile-1.svg'
              alt='mobile landing image'
              fill
              objectFit='contain'
            />
          </Box>
        </Stack>

        <Stack
          direction='row-reverse'
          justifyContent={'space-between'}
          marginTop={'166px'}
          position={'relative'}
        >
          <BackgroundBlob
            sx={{
              backgroundColor: theme => theme.palette['primary-light'][200],
              width: '100%',
              height: '100%',
              filter: 'blur(300px)',
              // top: '-200px',
              // left: '-500px',
              borderRadius: '0',
            }}
          />
          <Stack gap={'28px'}>
            <Typography
              sx={{
                backgroundColor: theme => theme.palette['primary-light'][200],
                borderRadius: '16px',
                paddingY: '4px',
                paddingX: '8px',
                color: theme => theme.palette.primary.main,
                maxWidth: 'fit-content',
              }}
            >
              بازی های هیجان انگیز
            </Typography>
            <Typography
              sx={{
                color: theme => theme.palette.blue[900],
                fontWeight: 700,
                fontSize: '36px',
              }}
            >
              بازی کنید و برنده شوید.
            </Typography>
            <Typography
              sx={{
                color: theme => theme.bdn.grey.g550,
                fontSize: '24px',
                fontWeight: 500,
                maxWidth: {lg: '680px'},
              }}
            >
              با بازی‌های ساده و سرگرم‌کننده مثل پازل و سودوکو هم لذت ببرید و هم
              امتیاز جمع کنید! این امتیازها را می‌توانید به جوایز هیجان‌انگیز
              تبدیل کنید.
            </Typography>
          </Stack>

          <Box
            sx={{
              position: 'relative',
              width: '362px',
              height: '579px',
            }}
          >
            <Image
              src='/media/home/landing-mobile-2.svg'
              alt='mobile landing image'
              fill
              objectFit='contain'
            />
          </Box>
        </Stack>

        <Stack
          direction='row'
          justifyContent={'space-between'}
          marginTop={'138px'}
        >
          <Stack gap={'28px'}>
            <Typography
              sx={{
                backgroundColor: theme => theme.palette['secondary-light'][200],
                borderRadius: '16px',
                paddingY: '4px',
                paddingX: '8px',
                color: theme => theme.palette.blue[900],
                maxWidth: 'fit-content',
              }}
            >
              چالش‌های جذاب و خاص
            </Typography>
            <Typography
              sx={{
                color: theme => theme.palette['primary-light'][900],
                fontWeight: 700,
                fontSize: '36px',
              }}
            >
              هر روز چالش هارو انجام بده و امتیاز بگیر.
            </Typography>
            <Typography
              sx={{
                color: theme => theme.bdn.grey.g550,
                fontSize: '24px',
                fontWeight: 500,
                maxWidth: {lg: '680px'},
              }}
            >
              هر روز با چالش‌های جذاب مثل انجام یک بازی خاص یا تماشای ویدیوی
              کوتاه، امتیاز جمع کنید. این چالش‌ها ساده و سرگرم‌کننده هستند و
              راهی آسان برای کسب جوایز جذاب در اختیار شما می‌گذارند!
            </Typography>
          </Stack>

          <Box
            sx={{
              position: 'relative',
              width: '362px',
              height: '579px',
            }}
          >
            <Image
              src='/media/home/landing-mobile-3.svg'
              alt='mobile landing image'
              fill
              objectFit='contain'
            />
          </Box>
        </Stack>
      </Container>

      <Stack
        sx={{
          backgroundColor: theme => theme.palette.secondary.main,
          width: '100%',
          paddingTop: '32px',
          paddingBottom: '40px',
          alignItems: 'center',
          color: theme => theme.bdn.grey.g25,
          fontSize: 24,
          position: 'relative',
        }}
        gap={'12px'}
      >
        <Box
          sx={{
            position: 'absolute',
            width: '361px',
            height: '90%',
            right: 0,
            top: -30,
            overflow: 'hidden',
          }}
        >
          <Image
            src='/media/home/landing-chevron-up.svg'
            alt='chevron up'
            fill
            objectFit='contain'
            unoptimized
          />
        </Box>

        <Typography
          sx={{
            fontWeight: 700,
            fontSize: 'inherit',
          }}
        >
          بازی کن، امتیاز بگیر، برنده شو
        </Typography>
        <Typography
          sx={{
            fontSize: 'inherit',
          }}
        >
          هر روز چالش‌های جدید، جایزه‌های واقعی و کلی هیجان منتظرته.
        </Typography>
        <LandingButton
          endIcon={
            <ArrowBackIosIcon
              sx={{
                width: '30px',
                height: '30px',
              }}
            />
          }
          sx={{
            marginTop: '12px',
            maxWidth: 'fit-content',
            fontSize: 'inherit',
          }}
        >
          نصب اپلکیشن
        </LandingButton>
      </Stack>

      <Stack
        component={'footer'}
        direction={'row'}
        sx={{
          marginTop: '56px',
          backgroundColor: theme => theme.palette.secondary[50],
          height: '181px',
          alignItems: 'start',
          paddingTop: '46px',
          justifyContent: 'center',
        }}
        gap={'55px'}
      >
        <Stack gap={1}>
          <Stack direction={'row'} justifyContent={'space-between'}>
            <Box display={{lg: 'flex'}} gap={1} alignItems={'center'}>
              <ImageBox src={LOGO_ADDRESS} height={42} />
              <Typography variant='24-bold' color='primary'>
                بردینو
              </Typography>
            </Box>
            <Link href={MAIN_APP.path}>
              <LandingButton>شروع کن</LandingButton>
            </Link>
          </Stack>
          <Typography variant='16-regular' maxWidth={'330px'}>
            متن نمونه، مثال، معرفی و نمایش برای قرار دادن در قسمت هیرو پیج
            لندینگ
          </Typography>
        </Stack>
        <Stack>
          <Typography>ارتباط با ما:</Typography>
          <Typography marginTop={'20px'}>
            ما را در شبکه های اجتماعی دنبال کنید:
          </Typography>
          <Stack
            direction={'row-reverse'}
            sx={{
              paddingX: '55px',
              gap: '16px',
              marginTop: '4px',
            }}
          >
            <Image
              src='/media/home/facebook.svg'
              height={40}
              width={40}
              alt='facebook'
            />
            <Image
              src='/media/home/linkedin.svg'
              height={40}
              width={40}
              alt='linkedin'
            />
            <Image
              src='/media/home/instagram.svg'
              height={40}
              width={40}
              alt='instagram'
            />
            <Image
              src='/media/home/twitter.svg'
              height={40}
              width={40}
              alt='twitter'
            />
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  )
}
