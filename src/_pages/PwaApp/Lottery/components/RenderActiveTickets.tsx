import React, {Fragment} from 'react'
import {LotteryContentWrapper} from '../styledComponents'
import useExtractLotteryTickets from '@/api/lottery/utils/useExtractLotteryTickets'
import Divider from '@/libs/components/atoms/Divider'
import TicketComponent from './Ticket'
import {type BoxProps} from '@/libs/components/atoms/Box'
import {useRouter} from 'next/navigation'
import {addParamsToUrl} from '@/libs/utils/urls'
import {TICKET_DETAIL} from '@/constants/routes'

interface Props {
  ballSx?: BoxProps['sx']
  sx?: BoxProps['sx']
}

export default function RenderActiveTickets({ballSx, sx}: Readonly<Props>) {
  const {lotteryTickets} = useExtractLotteryTickets()
  const {push} = useRouter()

  return (
    <LotteryContentWrapper sx={sx}>
      {lotteryTickets?.result?.map((ticket, index, array) => (
        <Fragment key={ticket.id}>
          <TicketComponent
            ticketNumber={index + 1}
            ballsNumber={ticket.numbers}
            ballSx={ballSx}
            onShowDetails={() => {
              push(
                addParamsToUrl(TICKET_DETAIL.path, {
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
