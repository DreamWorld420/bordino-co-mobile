import type {ApiResponse, QueryOptions} from './query'
import type {RequestError} from './requester'

export interface ResponseApiData<Data> {
  error: string[]
  is_successful: boolean
  result: Data
  status_code: number
}

export interface ExtendableOptions<D, E = RequestError | null>
  extends Omit<QueryOptions<ApiResponse<D>, E>, 'url'> {}
