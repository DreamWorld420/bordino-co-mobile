import {WALLET} from '@/api/urls'
import type {ExtendableOptions} from '@/libs/http/interfaces'
import useQuery from '@/libs/http/query'
import type {PointsTransactionsApiResponse} from '../types/getPointsTransactionsType'

export default function useGetPointsTransactions(
  props: ExtendableOptions<PointsTransactionsApiResponse> = {}
) {
  const {data, isLoading, error, refetch} =
    useQuery<PointsTransactionsApiResponse>({
      url: WALLET.GET_POINTS_TRANSACTIONS,
      headers: true,
      ...props,
    })
  return {data, isLoading, error, refetch}
}
