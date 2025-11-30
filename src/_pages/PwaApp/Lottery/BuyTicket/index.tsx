'use client'
import {LOTTERY} from '@/constants/routes'
import Snackbar from '@/libs/components/atoms/Snackbar'
import React from 'react'
import Ball from '../components/Ball'
import LoadingButton from '@/libs/components/loading/LoadingButton'
import Box from '@/libs/components/atoms/Box'
import Typography from '@/libs/components/atoms/Typography'
import PwaAppPageLayout from '@/libs/components/layouts/PwaAppLayout'
import styled from '@/libs/styles/styled'
import IconButton from '@/libs/components/atoms/IconButton'
import CloseIcon from '@/libs/components/icons/components/Close'
import ArrowBackIo from '@/libs/components/icons/components/ArrowBackIo'
import useButTicket from './useButTicket'
import Modal from '@/libs/components/atoms/Modal'
import RenderActiveTickets from '../components/RenderActiveTickets'

export default function BuyTicket() {
  const {
    isSnackbarOpen,
    handleCloseSnackbar,
    handleBallClick,
    handleSubmit,
    push,
    isSubmitting,
    selectedBalls,
    setSelectedBalls,
    handleOpenModal,
    handleCloseModal,
    isModalOpen,
  } = useButTicket()

  return (
    <PwaAppPageLayout>
      <Box
        display={'flex'}
        alignItems={'center'}
        gap={1}
        mt={2}
        onClick={() => push(LOTTERY.path)}
        sx={{cursor: 'pointer'}}
      >
        <ArrowBackIo sx={{rotate: '180deg'}} />
        <Typography variant='14-medium'>بازگشت</Typography>
      </Box>
      <Container>
        <Box
          display={'flex'}
          justifyContent={'space-between'}
          alignItems={'center'}
          width={'100%'}
        >
          <Typography variant='14-medium'>
            لطفا شش عدد توپ را انتخاب کنید.
          </Typography>
          <Typography
            variant='14-medium'
            color={'secondary'}
            sx={{cursor: 'pointer'}}
            onClick={handleOpenModal}
          >
            بلیط‌های قبلی
          </Typography>
        </Box>
        <BallGrid>
          {[...Array(99)].map((_, i) => {
            const num = i + 1
            const isSelected = selectedBalls.includes(num)

            return (
              <Box
                key={num}
                onClick={() => handleBallClick(num)}
                sx={{
                  cursor:
                    selectedBalls.length === 6 && !isSelected
                      ? 'not-allowed'
                      : 'pointer',
                }}
              >
                <Ball
                  num={num}
                  ballBackgroundColor={isSelected ? 'success.dark' : '#FFC43B'}
                  sx={{
                    width: 34,
                    height: 34,
                    border: isSelected
                      ? '2px solid #1976d2'
                      : '2px solid #CDCDCD',
                    transition: 'border 0.2s',
                  }}
                  ballInnerSx={{width: 19, height: 19, fontSize: 13}}
                />
              </Box>
            )
          })}
        </BallGrid>
        <SelectedBallsRow>
          {Array.from({length: 6}).map((_, idx) => {
            const ballNum = selectedBalls[idx]
            return (
              <Box
                key={idx}
                sx={{
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                }}
              >
                {!!ballNum && (
                  <IconButton
                    size='small'
                    onClick={() =>
                      setSelectedBalls(selectedBalls.filter(n => n !== ballNum))
                    }
                    sx={{
                      position: 'absolute',
                      top: -4,
                      right: -10,
                      zIndex: 2,
                      color: '#d32f2f',
                      background: '#fff',
                      borderRadius: '50%',
                      width: 20,
                      height: 20,
                      boxShadow: '0 1px 4px #0002',
                    }}
                  >
                    <CloseIcon fontSize='small' />
                  </IconButton>
                )}
                <Ball
                  num={ballNum ?? '?'}
                  ballBackgroundColor={ballNum ? '#1976d2' : '#6D6E71'}
                  sx={{
                    width: 40,
                    height: 40,
                  }}
                />
              </Box>
            )
          })}
        </SelectedBallsRow>
        <LoadingButton
          variant='contained'
          fullWidth
          color='secondary'
          isLoading={isSubmitting}
          disabled={selectedBalls.length !== 6 || isSubmitting}
          onClick={handleSubmit}
          sx={{
            mt: 3,
          }}
        >
          ثبت بلیط
        </LoadingButton>
        <Snackbar
          open={isSnackbarOpen}
          message='میزان کارت انتخابی بیشتر از موجودی شما است'
          severity='error'
          onClose={handleCloseSnackbar}
        />
      </Container>
      <Modal open={isModalOpen} onClose={handleCloseModal}>
        <RenderActiveTickets sx={{width: '90%', margin: '0 auto', py: 2}} />
      </Modal>
    </PwaAppPageLayout>
  )
}

const Container = styled(Box)(({theme}) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: theme.spacing(3),
  width: '100%',
  padding: theme.spacing(2, 0),
}))

const BallGrid = styled(Box)(({theme}) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(8, 1fr)',
  gap: theme.spacing(1),
  padding: theme.spacing(2),
  borderRadius: 16,
  width: '90%',
  border: '1px solid #6D6E71',
  direction: 'rtl',
  background: '#fafbfc',
  boxShadow: '0 2px 12px #0001',
  margin: '0 auto',
}))

export const SelectedBallsRow = styled(Box)(({theme}) => ({
  display: 'flex',
  alignItems: 'center',
  flexDirection: 'row-reverse',
  gap: theme.spacing(2),
  justifyContent: 'space-between',
  border: '1px solid #6D6E71',
  borderRadius: 16,
  padding: theme.spacing(1.5),
  width: '90%',
}))
