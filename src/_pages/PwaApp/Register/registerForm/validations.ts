import * as yup from 'yup'

export const registerSchema = yup.object({
  phone_number: yup
    .string()
    .trim()
    .required('این فیلد اجباری میباشد')
    .test('start-with-0-or-9', 'شماره تلفن باید با ۰ یا ۹ شروع شود', value => {
      return value?.startsWith('0') || value?.startsWith('9')
    })
    .test('length', 'شماره تلفن باید 10 یا 11 رقم باشد', value => {
      if (!value) return false
      if (value.startsWith('0')) {
        return value.length === 11
      }
      return value.length === 10
    }),
})

export type registerFormValue = yup.InferType<typeof registerSchema>
