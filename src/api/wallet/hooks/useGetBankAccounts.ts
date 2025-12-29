import {WALLET} from '@/api/urls'
import type {ExtendableOptions} from '@/libs/http/interfaces'
import useQuery from '@/libs/http/query'
import type {BankAccountsApiResponse} from '../types/getBankAccountsType'

export default function useGetBankAccounts(
  props: ExtendableOptions<BankAccountsApiResponse> = {}
) {
  const {data, isLoading, error, refetch} = useQuery<BankAccountsApiResponse>({
    url: WALLET.GET_BANK_ACCOUNTS,
    headers: true,
    ...props,
  })
  return {data, isLoading, error, refetch}
}
