import * as yup from 'yup'

export const step1Schema = yup.object({
  username: yup.string().required('این فیلد اجباری میباشد'),
  birthdate: yup.string().required('تاریخ تولد اجباری میباشد'),
  gender: yup
    .string()
    .required('جنسیت اجباری میباشد')
    .oneOf(['F', 'M'], 'جنسیت باید مرد یا زن باشد'),
})

export type Step1FormValue = yup.InferType<typeof step1Schema>
