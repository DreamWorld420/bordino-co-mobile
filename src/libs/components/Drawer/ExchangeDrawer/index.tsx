import {HINT_STAR, SCORE_FULL, TICKET_V2} from '@/constants/imagePaths'
import ImageBox from '@libs/components/ImageBox'
import Box from '@libs/components/atoms/Box'
import Button from '@libs/components/atoms/Button'
import InputAdornment from '@libs/components/atoms/InputAdornment'
import TextFieldAtom from '@libs/components/atoms/TextField'
import Typography from '@libs/components/atoms/Typography'
import styled from '@libs/styles/styled'
import React, {useCallback, useMemo, useState} from 'react'
import type {BaseDrawerModalProps} from '../BaseDrawer'
import BaseDrawer from '../BaseDrawer'
// eslint-disable-next-line no-restricted-imports
import {Divider} from '@mui/material'
import {WALLET} from '@/api/urls'
import type {WalletSchema} from '@/api/wallet/types/getPointsSummaryType'
import type {ConvertPointsApiResponse} from '@/api/wallet/types/convertPointsType'
import useMutate from '@/libs/http/useMutate'
import {addSearchParamsToUrl} from '@/libs/utils/urls'
import {useRouter} from 'next/navigation'
import {BUY_TICKET} from '@/constants/routes'

interface Props extends Omit<BaseDrawerModalProps, 'children'> {
  metaData: WalletSchema
  ticketPrice: number | string
}

export default function ExchangeDrawer({
  open,
  sx,
  metaData,
  ticketPrice,
  ...restProps
}: Readonly<Props>) {
  const [ticketCount, setTicketCount] = useState(1)
  const {push} = useRouter()

  const numericPoints = Number(metaData.amount) || 0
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

  const url = useMemo(
    () =>
      addSearchParamsToUrl(WALLET.CONVERT_POINTS, {
        token_wallet_account_id: metaData.id,
      }),
    [metaData.id]
  )

  const handleConvertSuccess = useCallback(
    (data: ConvertPointsApiResponse) => {
      const ticketsCreated = data.result?.tickets_created || 0
      if (ticketsCreated > 0) {
        // Close drawer and navigate to buy ticket page with ticket count
        if (restProps.onClose) {
          restProps.onClose()
        }
        push(
          addSearchParamsToUrl(BUY_TICKET.path, {
            ticketCount: ticketsCreated.toString(),
            boughtCount: '0',
          })
        )
      }
    },
    [push, restProps]
  )

  const {submitHandler: buyTicketSubmit} = useMutate<
    ConvertPointsApiResponse,
    {number_of_tickets: number}
  >({
    url,
    method: 'POST',
    onSuccess: handleConvertSuccess,
  })

  const handleBuyTicketClick = useCallback(() => {
    if (hasEnoughPoints) {
      buyTicketSubmit({
        number_of_tickets: ticketCount,
      })
    }
  }, [hasEnoughPoints, buyTicketSubmit, ticketCount])

  return (
    <BaseDrawer
      open={open}
      title={'تبدیل امتیاز به بلیت'}
      titleVariant='20-bold'
      sx={{
        '& .MuiDrawer-paper': theme => ({
          borderTopLeftRadius: theme.shape.borderRadius * 6,
          borderTopRightRadius: theme.shape.borderRadius * 6,
          maxWidth: '100%',
          margin: 0,
        }),
        ...sx,
      }}
      {...restProps}
    >
      <DrawerContent>
        <Box display='flex' flexDirection='column' gap={3}>
          {/* Current Balances */}
          <Box display='flex' flexDirection='column' gap={1.5}>
            <BalanceRow>
              <ImageBox src={SCORE_FULL} width={16} height={16} />
              <Typography variant='14-regular' color='text.primary'>
                امتیازات شما : {metaData.amount} امتیاز
              </Typography>
              <Divider orientation='vertical' sx={{height: 16}} />
              <ImageBox src={TICKET_V2} width={16} height={16} />
              <Typography variant='14-regular' color='text.primary'>
                بلیت های شما : {metaData.total_tickets}
              </Typography>
            </BalanceRow>
          </Box>

          <Box display='flex' flexDirection='column' gap={2}>
            <Box>
              <Typography
                variant='12-regular'
                color='text.secondary'
                sx={{mb: 1}}
              >
                تعداد بلیت
              </Typography>
              <TextFieldAtom
                type='number'
                value={ticketCount}
                onChange={handleTicketCountChange}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position='end'>
                      <TicketButton>
                        <ImageBox src={TICKET_V2} width={16} height={16} />
                        <Typography variant='12-regular' color='text.primary'>
                          بلیت
                        </Typography>
                      </TicketButton>
                    </InputAdornment>
                  ),
                }}
              />
            </Box>
            <Box>
              <Typography
                variant='12-regular'
                color='text.secondary'
                sx={{mb: 1}}
              >
                تعداد امتیاز
              </Typography>
              <TextFieldAtom
                disabled
                value={totalNeededPoints}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position='end'>
                      <PointsButton>
                        <ImageBox src={SCORE_FULL} width={16} height={16} />
                        <Typography variant='12-regular' color='text.primary'>
                          امتیازها
                        </Typography>
                      </PointsButton>
                    </InputAdornment>
                  ),
                }}
              />
            </Box>
          </Box>

          <HintWrapper>
            <ImageBox src={HINT_STAR} width={20} height={20} />
            <Typography variant='14-medium' color='text.primary'>
              بعد از دریافت بلیت، امکان عودت امتیاز وجود ندارد!
            </Typography>
          </HintWrapper>

          <Button
            onClick={handleBuyTicketClick}
            disabled={!hasEnoughPoints}
            sx={theme => ({
              backgroundColor: '#FFBA51',
              color: 'common.black',
              borderRadius: '8px',
              padding: theme.spacing(1.5, 2),
              backgroundImage:
                'linear-gradient(180deg, #FFD391 0%, #FFBA51 93.75%)',
              border: '1px solid #EFB763',
              '&:hover': {
                backgroundColor: '#FFBA51',
              },
            })}
            fullWidth
          >
            <Typography variant='14-medium' color='text.primary'>
              خرید بلیت
            </Typography>
          </Button>
        </Box>
      </DrawerContent>
    </BaseDrawer>
  )
}

const DrawerContent = styled(Box)(({theme}) => ({
  padding: theme.spacing(3, 2),
  paddingBottom: theme.spacing(4),
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(2),
}))

const BalanceRow = styled(Box)(({theme}) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
}))

const TicketButton = styled(Box)(({theme}) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(0.5),
  padding: theme.spacing(0.5, 1),
  backgroundColor: theme.palette.grey[100],
  borderRadius: theme.shape.borderRadius,
}))

const PointsButton = styled(Box)(({theme}) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(0.5),
  padding: theme.spacing(0.5, 1),
  backgroundColor: theme.palette.grey[100],
  borderRadius: theme.shape.borderRadius,
}))

const HintWrapper = styled(Box)(({theme}) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  padding: theme.spacing(1.5, 2),
  border: '1px solid #C6CBF7',
  backgroundColor: '#EAF3FF',
  borderRadius: theme.shape.borderRadius * 2,
}))
