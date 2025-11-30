import useGetWalletId from '@/api/wallet/hooks/useGetWalletId'
import useGetWallets from '@/api/wallet/hooks/useGetWallets'
import {useMemo} from 'react'

export default function useExtractWallets() {
  const {data} = useGetWalletId()
  const {data: wallets} = useGetWallets({id: data?.result.results[0].id})

  const tokenWalletData = useMemo(() => {
    return wallets?.result.token_wallet_accounts[0]
  }, [wallets])

  return {wallets, tokenWalletData}
}
