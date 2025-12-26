'use client'
import useGetCustomerProfile from '@/api/customer/hooks/useGetCustomerProfile'
import {FEMALE, MALE, SCORE_FULL, TICKET_V2} from '@/constants/imagePaths'
import ExchangeDrawer from '@/libs/components/Drawer/ExchangeDrawer'
import ImageBox from '@/libs/components/ImageBox'
import BasicTabs from '@/libs/components/Tabs'
import BackIcon from '@/libs/components/icons/components/Back'
import GameIcon from '@/libs/components/icons/components/Game'
import WalletIcon from '@/libs/components/icons/components/Wallet'
import PwaAppPageLayout from '@/libs/components/layouts/PwaAppLayout'
import Avatar from '@libs/components/atoms/Avatar'
import Box from '@libs/components/atoms/Box'
import Button from '@libs/components/atoms/Button'
import Divider from '@libs/components/atoms/Divider'
import IconButton from '@libs/components/atoms/IconButton'
import LinearProgress from '@libs/components/atoms/LinearProgress'
import Typography from '@libs/components/atoms/Typography'
import styled from '@libs/styles/styled'
import {useRouter} from 'next/navigation'
import {useMemo} from 'react'
import {isoStringToString} from '@/libs/utils/date'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import {Navigation} from 'swiper/modules'
import {Swiper, SwiperSlide} from 'swiper/react'
import useWallet from './useWallet'

export default function Wallet() {
  const {
    pointsSummary,
    currencySummary,
    handleExchange,
    isDrawerOpen,
    handleDrawerClose,
    walletTabs,
    ticketPrice,
    handleBuyTicket,
  } = useWallet()

  const {data} = useGetCustomerProfile()
  const {push} = useRouter()

  const imageSrc = useMemo(() => {
    if (data?.result?.image_url) return data.result.image_url
    if (data?.result?.gender === 'M') return MALE
    return FEMALE
  }, [data?.result?.image_url, data?.result?.gender])

  // Create wallet cards array (currently single card, but can be extended)
  const walletCards = useMemo(() => {
    if (!pointsSummary) return []
    return [pointsSummary]
  }, [pointsSummary])

  // Format expiration date from currencySummary
  const expirationDate = useMemo(() => {
    if (!currencySummary?.expire_date) return '۱۴۱۴.۰۱'
    try {
      const formatted = isoStringToString(
        currencySummary.expire_date,
        true,
        false
      )
      return formatted.replace(/\//g, '.')
    } catch {
      return '۱۴۱۴.۰۱'
    }
  }, [currencySummary?.expire_date])

  const renderWalletCard = (
    walletData: typeof pointsSummary,
    index: number
  ) => {
    const totalPoints = Number(walletData?.total_points) || 0
    const tickets = walletData?.total_tickets || 0
    const currentPoints = Number(walletData?.current_points) || 0
    const requiredPoints = Number(walletData?.required_points) || 100
    const remainingPoints = Number(walletData?.remaining_points) || 100
    const progressPercentage =
      requiredPoints > 0
        ? Math.min(100, (currentPoints / requiredPoints) * 100)
        : 0

    return (
      <WalletCard key={index}>
        <CardHeader>
          <Box display='flex' alignItems='center' gap={1}>
            <WalletIcon strokeColor='#E63946' />
            <Typography variant='14-medium' color='text.primary'>
              کیف امتیاز کل
            </Typography>
          </Box>
          <Box
            display='flex'
            alignItems='center'
            gap={1}
            sx={{marginLeft: 'auto'}}
          >
            <Box display='flex' alignItems='center' gap={0.5}>
              <ImageBox
                src={SCORE_FULL}
                sx={{borderRadius: '50%'}}
                width={14}
                height={14}
              />
              <Typography variant='12-regular' color='text.primary'>
                {totalPoints} امتیاز کل
              </Typography>
            </Box>
            <Divider orientation='vertical' sx={{height: 16}} />
            <Box display='flex' alignItems='center' gap={0.5}>
              <ImageBox
                src={TICKET_V2}
                sx={{borderRadius: '50%'}}
                width={14}
                height={14}
              />
              <Typography variant='12-regular' color='text.primary'>
                {tickets} بلیت
              </Typography>
            </Box>
          </Box>
        </CardHeader>

        <CardContent>
          <Box display='flex' flexDirection='column' gap={1.5}>
            <Typography
              variant='12-regular'
              color='text.secondary'
              textAlign='end'
            >
              {requiredPoints} امتیاز
            </Typography>

            <Box position='relative' display='flex' alignItems='center' gap={1}>
              <ImageBox
                src={TICKET_V2}
                sx={{
                  borderRadius: '50%',
                  flexShrink: 0,
                  position: 'absolute',
                  right: 10,
                  zIndex: 1000,
                }}
                width={20}
                height={20}
              />
              <Box
                position='relative'
                sx={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  height: 16,
                }}
              >
                <ProgressBar
                  variant='determinate'
                  value={progressPercentage}
                  sx={{
                    width: '100%',
                    '& .MuiLinearProgress-bar': {
                      borderRadius: '0 8px 8px 0',
                    },
                  }}
                />
                {currentPoints > 0 && (
                  <Box
                    sx={{
                      position: 'absolute',
                      right: `calc(${100 - progressPercentage}% + 8px)`,
                      zIndex: 1,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    <Typography variant='11-medium' color='common.white'>
                      {currentPoints} امتیاز
                    </Typography>
                  </Box>
                )}
              </Box>
            </Box>

            <Typography variant='12-regular' color='text.primary'>
              امتیاز باقیمانده برای گرفتن بلیت : {remainingPoints}
            </Typography>
            <Typography variant='12-regular' color='text.secondary'>
              تاریخ انقضا: {expirationDate}
            </Typography>
          </Box>

          <Box display='flex' justifyContent='center'>
            <Button
              onClick={handleExchange}
              sx={theme => ({
                backgroundColor: '#FFBA51',
                color: 'common.black',
                borderRadius: '16px 16px 0 0',
                padding: theme.spacing(1.5, 2),
                backgroundImage:
                  'linear-gradient(180deg, #FFD391 0%, #FFBA51 93.75%)',
                border: '1px solid #EFB763',
                '&:hover': {
                  backgroundColor: '#FFBA51',
                },
                width: '80%',
              })}
            >
              <Typography variant='14-medium' color='text.primary'>
                تبدیل امتیاز به بلیت
              </Typography>
            </Button>
          </Box>
        </CardContent>
      </WalletCard>
    )
  }

  return (
    <PwaAppPageLayout
      sx={{
        mx: 0,
        gap: 2,
      }}
    >
      {/* Header */}
      <HeaderWrapper>
        <Box display='flex' alignItems='center' gap={1}>
          <IconButton onClick={() => push('/pwa/main')}>
            <BackIcon />
          </IconButton>
          <Typography variant='14-regular' color='text.primary'>
            بازگشت
          </Typography>
        </Box>
        <Box display='flex' alignItems='center' gap={1.5}>
          <Avatar sx={{width: 32, height: 32}} src={imageSrc} />
          <GameIcon />
        </Box>
      </HeaderWrapper>

      {/* Wallet Cards Slider */}
      <SwiperContainer>
        <Swiper
          modules={[Navigation]}
          slidesPerView={1.01}
          navigation={false}
          style={{padding: '0 16px'}}
        >
          {walletCards.map((card, index) => (
            <SwiperSlide key={index}>
              {renderWalletCard(card, index)}
            </SwiperSlide>
          ))}
        </Swiper>
      </SwiperContainer>

      {/* Tabs */}
      <BasicTabs
        tabs={walletTabs}
        TabSx={{fontSize: 13, padding: theme => theme.spacing(1)}}
        contentSx={theme => ({padding: theme.spacing(3, 2)})}
        indicatorColor='error.main'
        variants='standard'
        headerSx={{
          borderBottom: '1px solid',
          borderColor: 'grey.200',
        }}
      />

      {/* Exchange Drawer */}
      {ticketPrice && pointsSummary && (
        <ExchangeDrawer
          open={isDrawerOpen}
          onClose={handleDrawerClose}
          title={'تبدیل امتیاز به بلیت'}
          handleBuyTicket={handleBuyTicket}
          ticketCount={pointsSummary.total_tickets || 0}
          points={pointsSummary.total_points || '0'}
          ticketPrice={+ticketPrice}
        />
      )}
    </PwaAppPageLayout>
  )
}

const HeaderWrapper = styled(Box)(({theme}) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: theme.spacing(2, 2, 1, 2),
}))

const SwiperContainer = styled(Box)(() => ({
  width: '100%',
  '& .swiper-slide': {
    height: '100%',
  },
}))

const WalletCard = styled(Box)(({theme}) => ({
  display: 'flex',
  flexDirection: 'column',
  borderRadius: theme.shape.borderRadius * 4,
  backgroundColor: theme.palette.common.white,
  border: '1px solid #FFC1CC',
  overflow: 'hidden',
  boxShadow: theme.shadows[2],
  height: '100%',
  width: '100%',
}))

const CardHeader = styled(Box)(({theme}) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  padding: theme.spacing(2, 2.5),
}))

const CardContent = styled(Box)(({theme}) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(2),
  padding: theme.spacing(2.5),
  paddingBottom: 0,
  paddingTop: 0,
  overflowY: 'auto',
  maxHeight: '60vh',
}))

const ProgressBar = styled(LinearProgress)(({theme}) => ({
  height: 24,
  borderRadius: 8,
  backgroundColor: theme.palette.grey[200],
  '& .MuiLinearProgress-bar': {
    borderRadius: 8,
    backgroundColor: '#E63946',
  },
}))
