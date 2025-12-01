import useExtractWallets from '@/api/wallet/utils/useExtractWallets'
import useExtractLotteries from '@/api/lottery/utils/useExtractLotteries'
import RenderActiveTickets from './components/RenderActiveTickets'
import RenderPassLotteries from './components/RenderPassLotteries'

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
      content: <RenderPassLotteries />,
    },
  ]

  return {
    amount: tokenWalletData?.amount,
    lotteryTabs,
    remainingTime,
  }
}
