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
interface Props extends Omit<StepProps, 'handleNext'> {
  form: UseFormReturn<Step1FormValue>
  selectedGender: GENDER
  onFemaleClick: () => void
  onMaleClick: () => void
  submitHandler: SubmitHandler<Step1FormValue>
  isSubmitting: boolean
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
}: Readonly<Props>) {
  return (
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
  )
}
