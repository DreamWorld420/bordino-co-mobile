import {Fragment, useCallback, useMemo, useState} from 'react'
import useGetTransactionsList from '@/api/wallet/hooks/useGetTransactionsList'
import LotteryCard from '@/libs/components/cards/wallet/LotteryCard'
import TransactionsCard from '@/libs/components/cards/wallet/TransactionsCard'
import Box from '@libs/components/atoms/Box'
import Divider from '@libs/components/atoms/Divider'
import {DEFAULT_IMAGE} from '@/constants/imagePaths'
import {isoStringToString} from '@/libs/utils/date'
import useExtractWallets from '@/api/wallet/utils/useExtractWallets'
import useExtractLotteries from '@/api/lottery/utils/useExtractLotteries'
import useExtractLotteryDetail from '@/api/lottery/utils/useExtractLotteryDetail'
import {useRouter} from 'next/navigation'
import {BUY_TICKET} from '@/constants/routes'
import {addSearchParamsToUrl} from '@/libs/utils/urls'

export default function useWallet() {
  const {tokenWalletData} = useExtractWallets()
  const {lotteryData} = useExtractLotteries()
  const {push} = useRouter()
  const {data: transactions} = useGetTransactionsList()

  const transactionsData = useMemo(() => {
    if (!transactions?.result.results) return []
    return transactions.result.results
  }, [transactions])

  const [isDrawerOpen, setIsDrawerOpen] = useState(false)

  const handleDrawerClose = useCallback(() => setIsDrawerOpen(false), [])

  const handleExchange = useCallback(() => {
    setIsDrawerOpen(true)
  }, [])

  const {lotteryDetail} = useExtractLotteryDetail()

  const walletTabs = [
    {
      label: 'قرعه کشی ها',
      content: (
        <Box display='flex' flexDirection='column' gap={2}>
          {lotteryData.map((item, index, array) => (
            <Fragment key={item.id}>
              <LotteryCard
                image={DEFAULT_IMAGE}
                title={item.name}
                date={isoStringToString(item.end_date)}
                deprecated={item.status !== 'active'}
                onAction={() => alert('hi')}
                ticketCount={0}
              />
              {index < array.length - 1 && <Divider />}
            </Fragment>
          ))}
        </Box>
      ),
    },
    {
      label: 'تراکنش ها',
      content: (
        <Box display='flex' flexDirection='column' gap={2}>
          {transactionsData.map((transaction, index, array) => (
            <Fragment key={`${transaction.action_label}-${index}`}>
              <TransactionsCard
                title={transaction.action_label}
                date={isoStringToString(transaction.create_time, true, true)}
                amount={Number(transaction.amount_sum)}
                image={DEFAULT_IMAGE}
              />
              {index < array.length - 1 && <Divider />}
            </Fragment>
          ))}
        </Box>
      ),
    },
  ]

  const handleBuyTicket = useCallback(
    (ticketCount: number) => {
      push(
        addSearchParamsToUrl(BUY_TICKET.path, {
          ticketCount: ticketCount.toString(),
        })
      )
    },
    [push]
  )

  return {
    tokenWalletData,
    walletTabs,
    isDrawerOpen,
    handleDrawerClose,
    handleExchange,
    ticketPrice: lotteryDetail?.result.ticket_price,
    handleBuyTicket,
  }
}
