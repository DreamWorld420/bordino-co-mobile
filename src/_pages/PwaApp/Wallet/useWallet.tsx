import {Fragment, useCallback, useMemo, useState} from 'react'
import useGetPointsTransactions from '@/api/wallet/hooks/useGetPointsTransactions'
import useGetPointsSummary from '@/api/wallet/hooks/useGetPointsSummary'
import useGetCurrencySummary from '@/api/wallet/hooks/useGetCurrencySummary'
import LotteryCard from '@/libs/components/cards/wallet/LotteryCard'
import TransactionsCard from '@/libs/components/cards/wallet/TransactionsCard'
import Box from '@libs/components/atoms/Box'
import Divider from '@libs/components/atoms/Divider'
import Typography from '@libs/components/atoms/Typography'
import {DEFAULT_IMAGE} from '@/constants/imagePaths'
import {isoStringToString} from '@/libs/utils/date'
import useExtractLotteries from '@/api/lottery/utils/useExtractLotteries'
import useExtractLotteryDetail from '@/api/lottery/utils/useExtractLotteryDetail'
import {useRouter} from 'next/navigation'
import {BUY_TICKET} from '@/constants/routes'
import {addSearchParamsToUrl} from '@/libs/utils/urls'

export default function useWallet() {
  const {data: pointsSummary} = useGetPointsSummary()
  const {data: currencySummary} = useGetCurrencySummary()
  const {lotteryData} = useExtractLotteries()
  const {push} = useRouter()
  const {data: pointsTransactions} = useGetPointsTransactions()

  const transactionsData = useMemo(() => {
    if (!pointsTransactions?.result.results) return []
    return pointsTransactions.result.results.map(transaction => ({
      title: transaction.type,
      date: isoStringToString(transaction.date, true, true),
      amount: transaction.is_positive
        ? Number(transaction.amount)
        : -Number(transaction.amount),
      image: transaction.icon || DEFAULT_IMAGE,
    }))
  }, [pointsTransactions])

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
            <Fragment key={`${transaction.title}-${index}`}>
              <TransactionsCard
                title={transaction.title}
                date={transaction.date}
                amount={transaction.amount}
                image={transaction.image}
              />
              {index < array.length - 1 && <Divider />}
            </Fragment>
          ))}
        </Box>
      ),
    },
  ]

  const currencyWalletTabs = [
    {
      label: 'حسابهای بانکی',
      content: (
        <Box display='flex' flexDirection='column' gap={2}>
          {currencySummary?.result?.currency_wallet_accounts?.map(
            (account, index, array) => (
              <Fragment key={account.id}>
                <Box
                  sx={{
                    padding: 2,
                    borderRadius: 2,
                    backgroundColor: 'grey.50',
                    border: '1px solid',
                    borderColor: 'grey.200',
                  }}
                >
                  <Box
                    display='flex'
                    alignItems='center'
                    justifyContent='space-between'
                    mb={1}
                  >
                    <Box display='flex' alignItems='center' gap={1}>
                      {account.status === 'valid' && (
                        <Box
                          sx={{
                            padding: '2px 8px',
                            borderRadius: 1,
                            backgroundColor: 'success.main',
                            color: 'common.white',
                            fontSize: 12,
                          }}
                        >
                          تایید شده
                        </Box>
                      )}
                      <Typography variant='14-medium'>
                        {account.name}
                      </Typography>
                    </Box>
                  </Box>
                  <Typography variant='12-regular' color='text.secondary'>
                    {account.balance} تومان
                  </Typography>
                </Box>
                {index < array.length - 1 && <Divider />}
              </Fragment>
            )
          )}
        </Box>
      ),
    },
    {
      label: 'تراکنش ها',
      content: (
        <Box display='flex' flexDirection='column' gap={2}>
          {transactionsData.map((transaction, index, array) => (
            <Fragment key={`${transaction.title}-${index}`}>
              <TransactionsCard
                title={transaction.title}
                date={transaction.date}
                amount={transaction.amount}
                image={transaction.image}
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

  const concatWallets = useMemo(() => {
    const pointsAccounts = pointsSummary?.result?.token_wallet_accounts ?? []
    const currencyAccounts =
      currencySummary?.result?.currency_wallet_accounts ?? []
    return [...pointsAccounts, ...currencyAccounts]
  }, [
    pointsSummary?.result?.token_wallet_accounts,
    currencySummary?.result?.currency_wallet_accounts,
  ])

  return {
    pointsSummary: pointsSummary?.result,
    currencySummary: currencySummary?.result,
    concatWallets,
    walletTabs,
    currencyWalletTabs,
    isDrawerOpen,
    handleDrawerClose,
    handleExchange,
    ticketPrice: lotteryDetail?.result.ticket_price,
    handleBuyTicket,
  }
}
