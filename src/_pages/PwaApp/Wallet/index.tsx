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
import IconButton from '@libs/components/atoms/IconButton'
import LinearProgress from '@libs/components/atoms/LinearProgress'
import Typography from '@libs/components/atoms/Typography'
import styled from '@libs/styles/styled'
import {useRouter} from 'next/navigation'
import {useMemo} from 'react'
import useWallet from './useWallet'

export default function Wallet() {
  const {
    tokenWalletData,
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

  const points = Number(tokenWalletData?.amount) || 0
  const tickets = tokenWalletData?.total_tickets || 0
  const capacity = 100
  const currentProgress = points % capacity
  const remainingPoints = capacity - currentProgress

  // Calculate expiration date (assuming it's 1 year from now or from wallet data)
  const expirationDate = useMemo(() => {
    // You can get this from API if available
    // For now, using a placeholder format
    return '۱۴۱۴.۰۱'
  }, [])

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

      {/* Wallet Card */}
      <WalletCard>
        <CardHeader>
          <Box display='flex' alignItems='center' gap={1}>
            <WalletIcon strokeColor='#E63946' />
            <Typography variant='16-medium' color='text.primary'>
              کیف امتیاز کل
            </Typography>
          </Box>
        </CardHeader>

        <Box display='flex' flexDirection='column' gap={2}>
          <Box display='flex' alignItems='center' gap={2}>
            <Box display='flex' alignItems='center' gap={0.5}>
              <ImageBox
                src={SCORE_FULL}
                sx={{borderRadius: '50%'}}
                width={14}
                height={14}
              />
              <Typography variant='14-medium' color='text.primary'>
                {points} امتیاز کل
              </Typography>
            </Box>
            <Box display='flex' alignItems='center' gap={0.5}>
              <ImageBox
                src={TICKET_V2}
                sx={{borderRadius: '50%'}}
                width={14}
                height={14}
              />
              <Typography variant='14-medium' color='text.primary'>
                {tickets} بلیت
              </Typography>
            </Box>
          </Box>

          <Box display='flex' flexDirection='column' gap={1}>
            <Box
              display='flex'
              justifyContent='space-between'
              alignItems='center'
            >
              <Typography variant='12-regular' color='text.secondary'>
                {currentProgress} امتیاز
              </Typography>
              <Typography variant='12-regular' color='text.secondary'>
                {capacity} امتیاز
              </Typography>
            </Box>
            <ProgressBar
              variant='determinate'
              value={
                currentProgress > capacity
                  ? 100
                  : (currentProgress / capacity) * 100
              }
            />
            <Typography variant='12-regular' color='text.secondary'>
              امتیاز باقیمانده برای گرفتن بلیت : {remainingPoints}
            </Typography>
            <Typography variant='12-regular' color='text.secondary'>
              تاریخ انقضا: {expirationDate}
            </Typography>
          </Box>

          <Button
            onClick={handleExchange}
            sx={theme => ({
              backgroundColor: '#FFBA51',
              color: 'common.black',
              borderRadius: theme.shape.borderRadius * 2,
              padding: theme.spacing(1.5, 2),
              backgroundImage:
                'linear-gradient(180deg, #FFD391 0%, #FFBA51 93.75%)',
              border: '1px solid #EFB763',
              '&:hover': {
                backgroundColor: '#FFBA51',
              },
            })}
            fullWidth
          >
            تبدیل امتیاز به بلیت
          </Button>
        </Box>
      </WalletCard>

      {/* Tabs */}
      <BasicTabs
        tabs={walletTabs}
        TabSx={{fontSize: 13, padding: theme => theme.spacing(1)}}
        contentSx={theme => ({padding: theme.spacing(3, 2)})}
        indicatorColor='error.main'
      />

      {/* Exchange Drawer */}
      {ticketPrice && (
        <ExchangeDrawer
          open={isDrawerOpen}
          onClose={handleDrawerClose}
          title={'تبدیل امتیاز به بلیط'}
          handleBuyTicket={handleBuyTicket}
          ticketCount={tokenWalletData?.total_tickets || 0}
          points={tokenWalletData?.amount || '0'}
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

const WalletCard = styled(Box)(({theme}) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(2),
  padding: theme.spacing(2.5),
  borderRadius: theme.shape.borderRadius * 4,
  backgroundColor: theme.palette.common.white,
  margin: theme.spacing(0, 2),
  boxShadow: theme.shadows[2],
}))

const CardHeader = styled(Box)(() => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
}))

const ProgressBar = styled(LinearProgress)(({theme}) => ({
  height: 8,
  borderRadius: 4,
  backgroundColor: theme.palette.grey[200],
  '& .MuiLinearProgress-bar': {
    borderRadius: 4,
    backgroundColor: '#E63946',
  },
}))
