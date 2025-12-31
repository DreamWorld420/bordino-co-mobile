import useExtractLotteryDetail from '@/api/lottery/utils/useExtractLotteryDetail'
import {LOTTERY} from '@/api/urls'
import useExtractWallets from '@/api/wallet/utils/useExtractWallets'
import {TICKET_DETAIL, WALLET} from '@/constants/routes'
import type {ResponseApiData} from '@/libs/http/interfaces'
import useMutate from '@/libs/http/useMutate'
import {addParamsToUrl, addSearchParamsToUrl} from '@/libs/utils/urls'
// import {addSearchParamsToUrl} from '@/libs/utils/urls'
import {useSearchParams, useRouter} from 'next/navigation'
import {useCallback, useEffect, useMemo, useState} from 'react'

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
          addParamsToUrl(TICKET_DETAIL.path, {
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
    url: LOTTERY.BUY_TICKET_NUMBERS,
    method: 'PATCH',
    onSuccess: handleButTicketSuccess,
  })

  const handleSubmit = useCallback(() => {
    submitHandler({numbers: selectedBalls})
  }, [selectedBalls, submitHandler])

  const handleOpenModal = () => {
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
  }

  const handleBack = () => {
    push(WALLET.path)
  }

  const submitButtonText = useMemo(() => {
    if (ticketCount > 1 && boughtCount < ticketCount) {
      return `ثبت بلیط بعدی ${boughtCount + 1}/${ticketCount}`
    }
    return 'ثبت بلیط'
  }, [ticketCount, boughtCount])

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
    submitButtonText,
  }
}
