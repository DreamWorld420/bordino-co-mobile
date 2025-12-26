import type {ResponseApiData} from '@/libs/http/interfaces'

export interface CurrencySummaryResponse {
  total_balance: string
  expire_date: string
}

export type CurrencySummaryApiResponse =
  ResponseApiData<CurrencySummaryResponse>
