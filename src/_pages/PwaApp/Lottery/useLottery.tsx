import useExtractWallets from '@/api/wallet/utils/useExtractWallets'
import useExtractLotteries from '@/api/lottery/utils/useExtractLotteries'
import {LotteryContentWrapper} from './styledComponents'
import RenderActiveTickets from './components/RenderActiveTickets'

export default function useLottery() {
  const {tokenWalletData} = useExtractWallets()
  const {remainingTime} = useExtractLotteries()

  const lotteryTabs = [
    {
      label: 'بلیط‌های من',
      content: <RenderActiveTickets />,
    },
    {
      label: 'قرعه‌کشی‌های قبلی',
      content: <LotteryContentWrapper>قرعه‌کشی‌های قبلی</LotteryContentWrapper>,
    },
  ]

  return {
    amount: tokenWalletData?.amount,
    lotteryTabs,
    remainingTime,
  }
}
