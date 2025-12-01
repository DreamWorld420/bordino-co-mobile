'use client'

import Typography from '@/libs/components/atoms/Typography'
import PwaAppPageLayout from '@/libs/components/layouts/PwaAppLayout'
import styled from '@/libs/styles/styled'
import Box from '@/libs/components/atoms/Box'
import {SelectedBallsRow} from '../BuyTicket'
import {useParams, useRouter, useSearchParams} from 'next/navigation'
import useGetTicketDetail from '@/api/lottery/hooks/useGetTIcketDetail'
import Ball from '../components/Ball'
import {Fragment, useCallback, useEffect, useMemo} from 'react'
import Divider from '@/libs/components/atoms/Divider'
import {TICKET_DETAIL as TicketDetailImage} from '@/constants/imagePaths'
import ImageBox from '@/libs/components/ImageBox'
import Button from '@/libs/components/atoms/Button'
import {BUY_TICKET, LOTTERY, MAIN_APP} from '@/constants/routes'
import {addSearchParamsToUrl} from '@/libs/utils/urls'

const transformName = {
  title: 'عنوان بلیط',
  id: 'شناسه بلیط',
}

export default function TicketDetail() {
  const {id} = useParams<{id: string}>()
  const searchParams = useSearchParams()
  const {push} = useRouter()
  const {data} = useGetTicketDetail({id})

  const ticketCount = Number(searchParams.get('ticketCount')) || 0
  const boughtCount = Number(searchParams.get('boughtCount')) || 0

  useEffect(() => {
    if (
      (ticketCount && !boughtCount) ||
      boughtCount > ticketCount ||
      (boughtCount && !ticketCount)
    ) {
      push(MAIN_APP.path)
    }
  }, [boughtCount, push, ticketCount])

  const actionButtonOnClick = useCallback(() => {
    if (ticketCount === boughtCount) {
      push(LOTTERY.path)
    }
    if (boughtCount < ticketCount) {
      push(
        addSearchParamsToUrl(BUY_TICKET.path, {
          ticketCount: ticketCount.toString(),
          boughtCount: boughtCount.toString(),
        })
      )
    }
  }, [boughtCount, push, ticketCount])

  const actionButtonText = useMemo(() => {
    if (ticketCount === boughtCount) {
      return 'بازگشت به صفحه قرعه‌کشی'
    }
    if (boughtCount < ticketCount) {
      return `ثبت بلیط بعدی ${boughtCount + 1}/${ticketCount}`
    }
  }, [boughtCount, ticketCount])

  const ticketNameSplit = useMemo(() => {
    return data?.result.name.split('-')
  }, [data])

  const detailRowData = useMemo(() => {
    return [
      {
        key: 'title',
        value: ticketNameSplit?.[2],
      },
      {
        key: 'id',
        value: ticketNameSplit?.[1],
      },
    ]
  }, [ticketNameSplit])

  return (
    <PwaAppPageLayout sx={{gap: 10}}>
      <Wrapper>
        <Typography variant='20-medium' color='common.black'>
          {` اطلاعات بلیط ${boughtCount || ''}`}
        </Typography>
        <Box
          display={'flex'}
          flexDirection={'column'}
          gap={1}
          justifyContent={'center'}
        >
          <Typography>توپ‌های انتخاب‌شده</Typography>
          <SelectedBallsRow sx={{mx: 'auto', flexDirection: 'row'}}>
            {data?.result?.numbers.map(number => (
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
        <Button
          onClick={actionButtonOnClick}
          fullWidth
          variant='outlined'
          color='secondary'
        >
          {actionButtonText}
        </Button>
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
