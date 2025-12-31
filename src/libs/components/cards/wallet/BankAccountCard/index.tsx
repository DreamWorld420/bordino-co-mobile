import styled from '@libs/styles/styled'
import Box from '@libs/components/atoms/Box'
import Typography from '@libs/components/atoms/Typography'
import IconButton from '@libs/components/atoms/IconButton'
import ImageBox from '@/libs/components/ImageBox'
import {memo, useCallback} from 'react'
import useCopyToClipboard from '@/libs/uiHooks/copyToClipboard/useCopyToClipboard'
// eslint-disable-next-line no-restricted-imports
import ContentCopy from '@mui/icons-material/ContentCopy'

interface Props {
  bankName: string
  bankLogo?: string
  iban?: string
  status: 'valid' | 'invalid' | 'pending' | string
}

function BankAccountCard({bankName, bankLogo, iban, status}: Readonly<Props>) {
  const {copyToClipboard} = useCopyToClipboard()

  const handleCopyIban = useCallback(() => {
    if (iban) {
      copyToClipboard(iban)
    }
  }, [iban, copyToClipboard])

  const getStatusConfig = () => {
    switch (status) {
      case 'approved':
        return {
          label: 'تایید شده',
          bgColor: '#EAFFF6',
          textColor: '#00A86B',
        }
      case 'pending':
        return {
          label: 'در انتظار تایید',
          bgColor: '#FFF4E6',
          textColor: '#FF8A00',
        }
      default:
        return {
          label: 'در انتظار تایید',
          bgColor: '#FFF4E6',
          textColor: '#FF8A00',
        }
    }
  }

  const statusConfig = getStatusConfig()

  return (
    <BankAccountCardWrapper>
      <Box
        display='flex'
        alignItems='center'
        flexDirection={'row-reverse'}
        justifyContent='space-between'
      >
        <StatusTag
          sx={{
            backgroundColor: statusConfig.bgColor,
            color: statusConfig.textColor,
          }}
        >
          <Typography variant='12-medium'>{statusConfig.label}</Typography>
        </StatusTag>

        <Box
          display='flex'
          alignItems='center'
          gap={1}
          justifyContent='flex-end'
        >
          <Typography variant='14-medium' color='text.primary'>
            {bankName}
          </Typography>
          {bankLogo && (
            <ImageBox
              src={bankLogo}
              alt={bankName}
              width={32}
              height={32}
              sx={{borderRadius: '50%'}}
            />
          )}
        </Box>
      </Box>

      {iban && (
        <Box
          display='flex'
          alignItems='center'
          justifyContent='space-between'
          mt={1.5}
        >
          <Typography variant='12-regular' color='text.primary'>
            {iban}
          </Typography>
          <IconButton
            onClick={handleCopyIban}
            sx={{
              padding: 0.5,
              '&:hover': {
                backgroundColor: 'grey.100',
              },
            }}
          >
            <ContentCopy sx={{fontSize: 18, color: 'grey.600'}} />
          </IconButton>
        </Box>
      )}
    </BankAccountCardWrapper>
  )
}

export default memo(BankAccountCard)

const BankAccountCardWrapper = styled(Box)(({theme}) => ({
  display: 'flex',
  flexDirection: 'column',
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius * 2,
  backgroundColor: theme.palette.common.white,
  border: '1px solid',
  borderColor: '#EEEEEE',
}))

const StatusTag = styled(Box)(({theme}) => ({
  padding: theme.spacing(0.5, 1.5),
  borderRadius: theme.shape.borderRadius * 4,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  minWidth: 'fit-content',
}))
