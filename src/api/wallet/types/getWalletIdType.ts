import type {ResponseApiData} from '@/libs/http/interfaces'

interface WalletIdResponse {
  results: {id: string}[]
}

export type WalletIdApiResponse = ResponseApiData<WalletIdResponse>
