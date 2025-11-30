import _ from 'lodash'
import type {FieldValues} from 'react-hook-form'
import {useMemo} from 'react'
import type {FieldBaseProps} from './interfaces'

export default function useFieldError<V extends FieldValues>(
  form: FieldBaseProps<V>['form'],
  name: FieldBaseProps<V>['name']
) {
  const {formState} = form
  const errorMessage = useMemo(() => {
    return (_.get(formState.errors, `${name}.message`) ?? '') as string
  }, [name, formState])

  return {
    hasError: Boolean(errorMessage),
    errorMessage,
  }
}
