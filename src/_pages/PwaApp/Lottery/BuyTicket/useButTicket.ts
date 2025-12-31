import useExtractLotteryDetail from '@/api/lottery/utils/useExtractLotteryDetail'
import useExtractWallets from '@/api/wallet/utils/useExtractWallets'
import {MAIN_APP, WALLET} from '@/constants/routes'
import type {ResponseApiData} from '@/libs/http/interfaces'
// import {LOTTERY, TICKET_DETAIL, WALLET} from '@/constants/routes'
import useMutate from '@/libs/http/useMutate'
import {addParamsToUrl, addSearchParamsToUrl} from '@/libs/utils/urls'
// import {addSearchParamsToUrl} from '@/libs/utils/urls'
import {useSearchParams, useRouter} from 'next/navigation'
import {useCallback, useEffect, useState} from 'react'

interface BuyTicketResponse {
  id: string
}

export default function useButTicket() {
  const searchParams = useSearchParams()
  const {push} = useRouter()
  const {lotteryDetail} = useExtractLotteryDetail()
  //   const {lotteryTickets} = useExtractLotteryTickets()
  const [isSnackbarOpen, setIsSnackbarOpen] = useState(false)
  const [selectedBalls, setSelectedBalls] = useState<number[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const {tokenWalletData} = useExtractWallets()

  const ticketCount = Number(searchParams.get('ticketCount')) || 0
  const boughtCount = Number(searchParams.get('boughtCount')) || 0
  const ticketPrice = Number(lotteryDetail?.result?.ticket_price) || 0

  useEffect(() => {
    setTimeout(() => {
      if (ticketCount > 0 && ticketPrice > 0) {
        const total = ticketCount * ticketPrice
        if (total > Number(tokenWalletData?.amount)) {
          setIsSnackbarOpen(true)
        }
      }
    }, 1000)
  }, [ticketCount, ticketPrice, tokenWalletData?.amount])

  const handleCloseSnackbar = useCallback(() => {
    push(WALLET.path)
    setIsSnackbarOpen(false)
  }, [push])

  const handleBallClick = useCallback(
    (num: number) => {
      if (selectedBalls.includes(num)) {
        setSelectedBalls(selectedBalls.filter(n => n !== num))
      } else if (selectedBalls.length < 6) {
        setSelectedBalls([...selectedBalls, num])
      }
    },
    [selectedBalls]
  )

  const handleButTicketSuccess = useCallback(
    (data: ResponseApiData<BuyTicketResponse>) => {
      push(
        addSearchParamsToUrl(
          addParamsToUrl(MAIN_APP.path, {
            id: data.result.id,
          }),
          {
            ticketCount: ticketCount.toString(),
            boughtCount: (boughtCount + 1).toString(),
          }
        )
      )
    },
    [boughtCount, push, ticketCount]
  )

  const {submitHandler, isSending} = useMutate<
    ResponseApiData<BuyTicketResponse>,
    {numbers: number[]}
  >({
    url: 'https://api.dev.bordino.co/api/v1/lotteries/ticket/numbers/',
    method: 'PATCH',
    onSuccess: handleButTicketSuccess,
  })

  const handleSubmit = useCallback(() => {
    submitHandler({numbers: [100]})
  }, [submitHandler])

  const handleOpenModal = () => {
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
  }

  const handleBack = () => {
    push(WALLET.path)
  }

  return {
    isSnackbarOpen,
    handleCloseSnackbar,
    handleBallClick,
    handleSubmit,
    push,
    isSubmitting: isSending,
    setSelectedBalls,
    selectedBalls,
    handleOpenModal,
    handleCloseModal,
    isModalOpen,
    handleBack,
  }
}
