import {WALLET} from '@/api/urls'
import type {ExtendableOptions} from '@/libs/http/interfaces'
import useQuery from '@/libs/http/query'
import type {PointsSummaryApiResponse} from '../types/getPointsSummaryType'

export default function useGetPointsSummary(
  props: ExtendableOptions<PointsSummaryApiResponse> = {}
) {
  const {data, isLoading, error, refetch} = useQuery<PointsSummaryApiResponse>({
    url: WALLET.GET_POINTS_SUMMARY,
    headers: true,
    ...props,
  })
  return {data, isLoading, error, refetch}
}
