import React, {Fragment} from 'react'
import {LotteryContentWrapper} from '../styledComponents'
import Divider from '@/libs/components/atoms/Divider'
import TicketComponent from './Ticket'
import {type BoxProps} from '@/libs/components/atoms/Box'
import {useRouter} from 'next/navigation'
import {addParamsToUrl} from '@/libs/utils/urls'
import {MAIN_APP} from '@/constants/routes'
import type {LotteryTicketsApiResponse} from '@/api/lottery/types/getLotteryTickets'

interface Props {
  ballSx?: BoxProps['sx']
  sx?: BoxProps['sx']
  data?: LotteryTicketsApiResponse
}

export default function RenderActiveTickets({
  ballSx,
  sx,
  data,
}: Readonly<Props>) {
  const {push} = useRouter()

  return (
    <LotteryContentWrapper sx={sx}>
      {data?.result?.map((ticket, index, array) => (
        <Fragment key={ticket.id}>
          <TicketComponent
            ticketNumber={index + 1}
            ballsNumber={ticket.numbers}
            ballSx={ballSx}
            onShowDetails={() => {
              push(
                addParamsToUrl(MAIN_APP.path, {
                  id: ticket.id,
                })
              )
            }}
          />
          {index < array.length - 1 && (
            <Divider
              orientation='horizontal'
              flexItem
              sx={{mx: 1 / 4, borderColor: '#e0e0e0'}}
            />
          )}
        </Fragment>
      ))}
    </LotteryContentWrapper>
  )
}
