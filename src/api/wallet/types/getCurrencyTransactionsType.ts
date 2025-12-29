import type {ResponseApiData} from '@/libs/http/interfaces'

export interface CurrencyTransaction {
  id: number
  type: string
  amount: string
  is_positive: boolean
  date: string
  icon: string | null
}

interface PaginatedResponse {
  count: number
  page_size: number
  total_pages: number
  current_page: number
  next: string | null
  previous: string | null
  results: CurrencyTransaction[]
}

export type CurrencyTransactionsApiResponse = ResponseApiData<PaginatedResponse>
