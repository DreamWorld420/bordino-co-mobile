import * as yup from 'yup'

export const registerSchema = yup.object({
  phone_number: yup
    .string()
    .trim()
    .required('این فیلد اجباری میباشد')
    .test('start-with-9', 'شماره تلفن باید با ۹ شروع شود', value => {
      return value?.startsWith('9')
    })
    .max(10, 'شماره تلفن نمیتواند بیشتر از 10 رقم باشد')
    .min(10, 'شماره تلفن باید 10 رقم باشد'),
})

export type registerFormValue = yup.InferType<typeof registerSchema>
