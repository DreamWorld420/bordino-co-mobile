import React, {useCallback, useState} from 'react'
import type {BaseDrawerModalProps} from '../BaseDrawer'
import BaseDrawer from '../BaseDrawer'
import Box from '@libs/components/atoms/Box'
import Button from '@libs/components/atoms/Button'
import styled from '@libs/styles/styled'
import ImageBox from '@libs/components/ImageBox'
import Typography from '@libs/components/atoms/Typography'
import Divider from '@libs/components/atoms/Divider'
import {HINT_STAR, SCORE, TICKET_V2} from '@/constants/imagePaths'
import TextFieldAtom from '@libs/components/atoms/TextField'

interface Props extends Omit<BaseDrawerModalProps, 'children'> {
  ticketCount: number | string
  points: number | string
  handleBuyTicket: (ticketCount: number) => void
  ticketPrice?: number | string
}

export default function ExchangeDrawer({
  open,
  sx,
  handleBuyTicket,
  points,
  ticketCount: initialTicketCount,
  ticketPrice = 0,
  ...restProps
}: Readonly<Props>) {
  const [ticketCount, setTicketCount] = useState(1)

  const numericPoints = Number(points) || 0
  const numericTicketPrice = Number(ticketPrice) || 0
  const totalNeededPoints = ticketCount * numericTicketPrice
  const hasEnoughPoints = numericPoints >= totalNeededPoints

  const handleTicketCountChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = Math.max(1, Number(e.target.value))
      setTicketCount(value)
    },
    []
  )

  const handleBuyTicketClick = useCallback(() => {
    if (hasEnoughPoints) {
      handleBuyTicket(ticketCount)
    }
  }, [hasEnoughPoints, handleBuyTicket, ticketCount])

  return (
    <BaseDrawer
      open={open}
      title={'تبدیل امتیاز به بلیط'}
      titleVariant='20-bold'
      sx={{
        '& .MuiDrawer-paper': theme => ({
          borderTopLeftRadius: theme.shape.borderRadius * 8,
          borderTopRightRadius: theme.shape.borderRadius * 8,
        }),
        paddingInline: 2,
        pb: 1,
        ...sx,
      }}
      {...restProps}
    >
      <Box display={'flex'} flexDirection={'column'} gap={4}>
        <Box display={'flex'} flexDirection={'column'} gap={2.5}>
          <CardItemWrapper>
            <CardItemWrapper gap={1 / 2}>
              <Typography variant='12-regular'>امتیازات شما :</Typography>
              <PointsWrapper>
                <ImageBox src={SCORE} width={16} />
                <Typography variant='12-regular'>{points}</Typography>
              </PointsWrapper>
            </CardItemWrapper>
            <Divider
              orientation='vertical'
              sx={{
                height: 16,
              }}
            />
            <CardItemWrapper gap={1 / 2}>
              <Typography variant='12-regular'>بلیط های شما :</Typography>
              <PointsWrapper>
                <ImageBox src={TICKET_V2} width={16} />
                <Typography variant='12-regular'>
                  {initialTicketCount}
                </Typography>
              </PointsWrapper>
            </CardItemWrapper>
          </CardItemWrapper>
          <TextFieldAtom
            label='تعداد بلیط'
            type='number'
            value={ticketCount}
            onChange={handleTicketCountChange}
          />
          <TextFieldAtom
            label='تعداد امتیاز'
            disabled
            value={totalNeededPoints}
          />
          {hasEnoughPoints ? (
            <HintWrapper>
              <ImageBox src={HINT_STAR} width={24} />
              <Typography variant='14-medium'>
                بعد از دریافت بلیط، امکان عودت امتیاز وجود ندارد!
              </Typography>
            </HintWrapper>
          ) : (
            <HintWrapper
              style={{backgroundColor: '#FFEAEA', border: '1px solid #FF6B6B'}}
            >
              <ImageBox src={HINT_STAR} width={24} />
              <Typography variant='14-medium' color='error'>
                امتیاز کافی برای خرید این تعداد بلیط ندارید.
              </Typography>
            </HintWrapper>
          )}
        </Box>
        {hasEnoughPoints && (
          <Button
            sx={{backgroundColor: '#FFC46B', color: 'common.black'}}
            onClick={handleBuyTicketClick}
          >
            خرید بلیط
          </Button>
        )}
      </Box>
    </BaseDrawer>
  )
}

const CardItemWrapper = styled(Box)(({theme}) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
}))

const PointsWrapper = styled(Box)(({theme}) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1 / 2),
}))

const HintWrapper = styled(Box)(({theme}) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  padding: theme.spacing(2, 1.5),
  border: `1px solid #C6CBF7`,
  backgroundColor: '#EAF3FF',
  borderRadius: theme.shape.borderRadius * 3,
}))
