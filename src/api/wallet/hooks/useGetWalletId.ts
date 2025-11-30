import {WALLET} from '@/api/urls'
import type {ExtendableOptions} from '@/libs/http/interfaces'
import useQuery from '@/libs/http/query'
import type {WalletIdApiResponse} from '@api/wallet/types/getWalletIdType'

export default function useGetWalletId(
  props: ExtendableOptions<WalletIdApiResponse> = {}
) {
  const {data, isLoading, error, refetch} = useQuery<WalletIdApiResponse>({
    url: WALLET.GET_WALLET_ID,
    headers: true,
    ...props,
  })
  return {data, isLoading, error, refetch}
}
