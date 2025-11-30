import useExtractLotteries from './useExtractLotteries'
import useGetLotteryDetail from '../hooks/useGetLotteryDetail'

export default function useExtractLotteryDetail() {
  const {activeLotteries} = useExtractLotteries()

  const {data: lotteryDetail} = useGetLotteryDetail({
    id: activeLotteries?.id,
  })

  return {
    lotteryDetail,
  }
}
