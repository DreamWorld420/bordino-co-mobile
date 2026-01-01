'use client'

import useGetTicketDetail from '@/api/lottery/hooks/useGetTIcketDetail'
import {TICKET_DETAIL as TicketDetailImage} from '@/constants/imagePaths'
import {BUY_TICKET, LOTTERY, MAIN_APP} from '@/constants/routes'
import ImageBox from '@/libs/components/ImageBox'
import Box from '@/libs/components/atoms/Box'
import Button from '@/libs/components/atoms/Button'
import Divider from '@/libs/components/atoms/Divider'
import Typography from '@/libs/components/atoms/Typography'
import PwaAppPageLayout from '@/libs/components/layouts/PwaAppLayout'
import styled from '@/libs/styles/styled'
import {useParams, useRouter} from 'next/navigation'
import {Fragment, useCallback, useEffect, useMemo} from 'react'
import {SelectedBallsRow} from '../BuyTicket'
import Ball from '../components/Ball'
import {isoStringToString} from '@/libs/utils/date'
import LinearProgress from '@libs/components/atoms/LinearProgress'
import useExtractLotteryTickets from '@/api/lottery/utils/useExtractLotteryTickets'

const transformName = {
  title: 'عنوان بلیت',
  id: 'شناسه بلیت',
  date: 'تاریخ و ساعت',
}

export default function TicketDetail() {
  const {id} = useParams<{id: string}>()
  const {push} = useRouter()
  const {data, isLoading} = useGetTicketDetail({id})

  const {lotteryTickets} = useExtractLotteryTickets()

  const hasBall = useMemo(
    () => lotteryTickets?.result.filter(item => item.numbers),
    [lotteryTickets?.result]
  )

  const assignCount = hasBall?.length ?? 0
  const ticketCount = lotteryTickets?.result.length ?? 0

  useEffect(() => {
    if (
      (ticketCount && !assignCount) ||
      assignCount > ticketCount ||
      (assignCount && !ticketCount)
    ) {
      push(MAIN_APP.path)
    }
  }, [assignCount, push, ticketCount])

  const actionButtonOnClick = useCallback(() => {
    if (ticketCount === assignCount) {
      push(LOTTERY.path)
    }
    if (assignCount < ticketCount) {
      push(BUY_TICKET.path)
    }
  }, [assignCount, push, ticketCount])

  const actionButtonText = useMemo(() => {
    if (ticketCount === assignCount) {
      return 'خروج'
    }
    if (assignCount < ticketCount) {
      return `ثبت بلیط بعدی ${assignCount + 1}/${ticketCount}`
    }
  }, [assignCount, ticketCount])

  const detailRowData = useMemo(() => {
    if (!data?.result) return []

    return [
      {
        key: 'title',
        value: data.result.name,
      },
      {
        key: 'id',
        value: data.result.id,
      },
      {
        key: 'date',
        value: isoStringToString(data.result.update_time, true, true),
      },
    ]
  }, [data])

  if (isLoading || !data) {
    return null
  }

  return (
    <PwaAppPageLayout sx={{pb: 2}}>
      <Wrapper>
        <ProgressBar
          variant='determinate'
          value={(assignCount / ticketCount) * 100}
          sx={{
            width: '100%',
            '& .MuiLinearProgress-bar': {
              borderRadius: '0 39px 39px 0',
            },
          }}
        />
        <Typography variant='20-medium' mt={2} color='common.black'>
          {` اطلاعات بلیط شماره ${assignCount || ''}`}
        </Typography>
        <Box
          display={'flex'}
          flexDirection={'column'}
          gap={1}
          justifyContent={'center'}
        >
          <Typography>توپ‌های انتخاب‌شده</Typography>
          <SelectedBallsRow sx={{mx: 'auto', flexDirection: 'row'}}>
            {/* TODO: Should send from Mahdi */}
            {(data?.result?.numbers || []).map(number => (
              <Ball key={number} num={number} />
            ))}
          </SelectedBallsRow>
        </Box>
        <Box display={'flex'} flexDirection={'column'} gap={1.5}>
          {detailRowData.map((row, idx) => (
            <Fragment key={row.key}>
              <DetailRow>
                <Typography color='#3F3F3F' variant='12-regular'>
                  {transformName[row.key as keyof typeof transformName]}
                </Typography>
                <Typography color='#3F3F3F' variant='12-regular'>
                  {row.value}
                </Typography>
              </DetailRow>
              {idx < detailRowData.length - 1 && (
                <Divider
                  sx={{
                    borderStyle: 'dotted',
                    borderColor: '#E0E0E0',
                    borderWidth: '3px 0 0 0',
                    width: '100%',
                    my: 1,
                  }}
                />
              )}
            </Fragment>
          ))}
        </Box>
      </Wrapper>
      <Box
        display={'flex'}
        flexDirection={'column'}
        justifyContent={'center'}
        gap={10}
      >
        <ImageBox
          src={TicketDetailImage}
          alt='ticket-detail'
          width={250}
          height={210}
          sx={{mx: 'auto'}}
        />

        <Box display={'flex'} gap={2}>
          <Button
            onClick={actionButtonOnClick}
            fullWidth
            color='secondary'
            sx={{borderWidth: 2}}
          >
            <Typography variant='14-medium'> {actionButtonText}</Typography>
          </Button>

          {!(ticketCount === assignCount) && (
            <Button
              onClick={() => push(LOTTERY.path)}
              fullWidth
              variant='outlined'
              color='secondary'
              sx={{borderWidth: 2}}
            >
              <Typography variant='14-medium'> خروج</Typography>
            </Button>
          )}
        </Box>
      </Box>
    </PwaAppPageLayout>
  )
}

const Wrapper = styled(Box)(({theme}) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(2.5),
}))

const DetailRow = styled(Box)(() => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
}))

const ProgressBar = styled(LinearProgress)(({theme}) => ({
  height: 24,
  borderRadius: 39,
  rotate: '180deg',
  backgroundColor: theme.palette.grey[200],
  '& .MuiLinearProgress-bar': {
    borderRadius: 39,
    backgroundColor: '#E63946',
  },
}))
