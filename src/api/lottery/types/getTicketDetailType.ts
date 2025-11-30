import type {ResponseApiData} from '@/libs/http/interfaces'

export interface TicketDetail {
  customer: string
  id: string
  numbers: number[]
  name: string
}

export type TicketDetailApiResponse = ResponseApiData<TicketDetail>
