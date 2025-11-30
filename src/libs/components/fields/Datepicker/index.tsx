import React from 'react'
import {
  AdapterDateFnsJalali,
  DatePicker as BaseDatePicker,
  LocalizationProvider,
} from '@libs/components/atoms/DatePicker'
import {type DatePickerProps} from './interfaces'
import useDatePicker from './useDatePicker'
import {CUSTOM_ADAPTER_LOCALE} from './constants'
import type {FieldValues} from 'react-hook-form'

export default function DatePicker<T extends FieldValues>({
  label,
  ...restProps
}: Readonly<DatePickerProps<T>>) {
  const {datePickerProps} = useDatePicker({...restProps})

  return (
    <LocalizationProvider
      dateAdapter={AdapterDateFnsJalali}
      adapterLocale={CUSTOM_ADAPTER_LOCALE}
    >
      <BaseDatePicker {...datePickerProps} label={label} />
    </LocalizationProvider>
  )
}
