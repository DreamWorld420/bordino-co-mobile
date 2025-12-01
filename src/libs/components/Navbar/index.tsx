import styled from '@libs/styles/styled'
import Box from '@libs/components/atoms/Box'
import ScoreIconMessage from '@libs/components/IconMessage/ScoreIconMessage'
import RemainingDayIconMessage from '@libs/components/IconMessage/RemainingDayIconMessage'
import Avatar from '@libs/components/atoms/Avatar'
import useUserStore from '@/libs/stores/userStore'
import useGetCustomerProfile from '@/api/customer/hooks/useGetCustomerProfile'
import {useEffect, useMemo} from 'react'
import useExtractWallets from '@/api/wallet/utils/useExtractWallets'
import {FEMALE, MALE} from '@/constants/imagePaths'

export default function Navbar() {
  const {setUser} = useUserStore()

  const {data} = useGetCustomerProfile()

  const {tokenWalletData} = useExtractWallets()

  useEffect(() => {
    if (data?.result) {
      setUser({
        id: data.result.id,
        username: data.result.username || '',
        gender: data.result.gender || '',
        birthdate: data.result.birthdate || '',
        phoneNumber: data.result.phone_number || '',
        image_url: data.result.image_url || '',
      })
    }
  }, [data?.result, setUser])

  const imageSrc = useMemo(() => {
    if (data?.result.image_url) return data?.result.image_url
    if (data?.result.gender === 'M') return MALE
    return FEMALE
  }, [data?.result.image_url, data?.result.gender])

  if (!data?.result || !tokenWalletData) return null

  return (
    <AppBar>
      <AppBarItemWrapper display={'flex'} alignItems={'center'} gap={1}>
        <ScoreIconMessage score={tokenWalletData?.amount} />
        <RemainingDayIconMessage
          remainingDay={data.result.consecutive_active_days}
        />
      </AppBarItemWrapper>
      <AppBarItemWrapper display={'flex'} alignItems={'center'} gap={1}>
        <Avatar sx={{width: 32, height: 32}} src={imageSrc} />
      </AppBarItemWrapper>
    </AppBar>
  )
}

const AppBar = styled(Box)(({theme}) => ({
  display: 'flex',
  justifyContent: 'space-between',
  padding: theme.spacing(2, 1),
}))

const AppBarItemWrapper = styled(Box)(({theme}) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
}))
