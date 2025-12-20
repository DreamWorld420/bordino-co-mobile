import DatePicker from '@/libs/components/fields/Datepicker'
import TextField from '@/libs/components/fields/Textfield'
import LinearStepper from '@/libs/components/Stepper/LinearStepper'
import Typography from '@libs/components/atoms/Typography'
import Box from '@libs/components/atoms/Box'
import ImageBox from '@/libs/components/ImageBox'
import {FEMALE, MALE} from '@/constants/imagePaths'
import type {SubmitHandler, UseFormReturn} from 'react-hook-form'
import type {StepProps} from '@/libs/components/Stepper/LinearStepper/interfaces'
import type {Step1FormValue} from './form/validations'
import type {GENDER} from './interfaces'
import InputAdornment from '@/libs/components/atoms/InputAdornment'
// eslint-disable-next-line no-restricted-imports
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined'
// eslint-disable-next-line no-restricted-imports
import EmojiEventsOutlinedIcon from '@mui/icons-material/EmojiEventsOutlined'
import Modal from '@/libs/components/atoms/Modal'
import Button from '@libs/components/atoms/Button'
import IconButton from '@libs/components/atoms/IconButton'
// eslint-disable-next-line no-restricted-imports
import CloseIcon from '@mui/icons-material/Close'

interface Props extends Omit<StepProps, 'handleNext'> {
  form: UseFormReturn<Step1FormValue>
  selectedGender: GENDER
  onFemaleClick: () => void
  onMaleClick: () => void
  submitHandler: SubmitHandler<Step1FormValue>
  isSubmitting: boolean
  onWelcomeDialogClose?: () => void
  showWelcomeDialog?: boolean
}

export default function BaseStep1({
  activeStep,
  form,
  handlePrev,
  stepsCount,
  selectedGender,
  onFemaleClick,
  onMaleClick,
  submitHandler,
  isSubmitting,
  onWelcomeDialogClose,
  showWelcomeDialog = false,
}: Readonly<Props>) {
  const username = form.watch('username')

  const handleWelcomeDialogClose = () => {
    onWelcomeDialogClose?.()
  }

  return (
    <>
      <LinearStepper
        form={form}
        activeStep={activeStep}
        stepsCount={stepsCount}
        isSubmitting={isSubmitting}
        handlePrev={handlePrev}
        title='لطفا مشخصات خود را پر کنید'
        submitHandler={submitHandler}
      >
        <TextField
          form={form}
          name='username'
          label='نام کاربری'
          placeholder='مثلا Mahdi1324'
          InputProps={{
            startAdornment: (
              <InputAdornment position='start'>
                <AccountCircleOutlinedIcon />
              </InputAdornment>
            ),
          }}
        />
        <DatePicker
          label={'سال تولد'}
          form={form}
          name='birthdate'
          maxDate={new Date()}
        />
        <Box display={'flex'} flexDirection={'column'} gap={1}>
          <Typography variant={'14-medium'}>جنسیت</Typography>
          <Box
            display={'flex'}
            gap={{xs: 1.5, sm: 3}}
            sx={{
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Box
              display={'flex'}
              justifyContent={'center'}
              flexDirection={'column'}
              gap={1}
              alignItems={'center'}
            >
              <ImageBox
                src={FEMALE}
                sx={{
                  cursor: 'pointer',
                  border: selectedGender === 'F' ? '2px solid #E37D33' : 'none',
                  borderRadius: '50%',
                  width: {xs: '130px', sm: '150px'},
                  height: {xs: '130px', sm: '150px'},
                  aspectRatio: '1 / 1',
                  objectFit: 'cover',
                }}
                onClick={onFemaleClick}
              />
              <Typography>زن</Typography>
            </Box>
            <Box
              display={'flex'}
              justifyContent={'center'}
              flexDirection={'column'}
              gap={1}
              alignItems={'center'}
            >
              <ImageBox
                src={MALE}
                sx={{
                  cursor: 'pointer',
                  border: selectedGender === 'M' ? '2px solid #E37D33' : 'none',
                  borderRadius: '50%',
                  width: {xs: '130px', sm: '150px'},
                  height: {xs: '130px', sm: '150px'},
                  aspectRatio: '1 / 1',
                  objectFit: 'cover',
                }}
                onClick={onMaleClick}
              />
              <Typography>مرد</Typography>
            </Box>
          </Box>
        </Box>
      </LinearStepper>
      <Modal
        open={showWelcomeDialog}
        onClose={handleWelcomeDialogClose}
        sx={{
          '& .MuiDialog-paper': {
            borderRadius: '16px',
            padding: 0,
            maxWidth: '400px',
            width: '90%',
          },
        }}
      >
        <Box
          sx={{
            px: '38px',
            py: '18px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 2,
            position: 'relative',
          }}
        >
          <IconButton
            onClick={handleWelcomeDialogClose}
            sx={{
              position: 'absolute',
              top: 8,
              right: 8,
            }}
          >
            <CloseIcon />
          </IconButton>
          <Typography variant='20-bold'>بوردینو</Typography>
          <EmojiEventsOutlinedIcon
            sx={{
              fontSize: 24,
              color: '#FFA721',
            }}
          />
          <Box display='flex' flexDirection='column' alignItems='center'>
            <Typography variant='16-bold' color='primary.main'>
              {username}
            </Typography>
            <Typography variant='16-regular' textAlign='center'>
              به بردینو خوش آمدی!
            </Typography>
            <Typography
              variant='16-regular'
              textAlign='center'
              color='primary.main'
            >
              ۵۰ امتیاز هدیه گرفتی!
            </Typography>
          </Box>
          <Button
            variant='contained'
            fullWidth
            onClick={handleWelcomeDialogClose}
            sx={{borderRadius: '12px', mt: 2, py: '12px'}}
          >
            بزن بریم!
          </Button>
        </Box>
      </Modal>
    </>
  )
}
