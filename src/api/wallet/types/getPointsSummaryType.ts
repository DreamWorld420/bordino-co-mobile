import type {ResponseApiData} from '@/libs/http/interfaces'

export interface PointsSummaryResponse {
  total_points: string
  total_tickets: number
  current_points: string
  required_points: string
  remaining_points: string
}

export type PointsSummaryApiResponse = ResponseApiData<PointsSummaryResponse>
