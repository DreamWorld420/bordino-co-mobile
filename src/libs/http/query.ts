import {
  useQuery as useTanStackQuery,
  type UseQueryOptions,
} from '@tanstack/react-query'
import requester, {type RequestError} from './requester'
import {useMemo} from 'react'
import useAuthStore from '@libs/stores/authStore'
import type {Modify} from '@libs/utils/ts'

export interface ApiResponse<TData> {
  data: TData
  statusCode: number
}
const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL
const apiBaseWithoutVersion = apiBaseUrl?.replace(/\/api\/v1\/?$/, '')
async function refreshAccessToken(refreshToken: string) {
  const response = await requester.post<{
    result: {
      access: string
    }
  }>(apiBaseWithoutVersion + '/token/refresh/', {
    refresh: refreshToken,
  })

  const {result} = response.data
  return {newAccessToken: result.access}
}

async function fetchWithAuth(
  url: string,
  refreshToken: string,
  headers?: Record<string, string>
) {
  const {getState} = useAuthStore

  try {
    const {status, data} = await requester.get(url, {headers})
    return {statusCode: status, data}
  } catch (error: any) {
    const accessToken = getState().accessToken

    if (
      headers &&
      (error.response?.status === 401 || !accessToken) &&
      refreshToken
    ) {
      try {
        const {newAccessToken} = await refreshAccessToken(refreshToken)
        getState().login(newAccessToken, refreshToken)

        const {status, data} = await requester.get(url, {
          headers: {...headers, Authorization: `Bearer ${newAccessToken}`},
        })
        return {statusCode: status, data}
      } catch (refreshError: any) {
        if (refreshError.response?.status === 401) {
          getState().logout()
        }
        throw refreshError
      }
    }

    throw error
  }
}

function createDefaultFetcher(
  url: string,
  headers?: Record<string, string>,
  refreshToken?: string
) {
  return async () =>
    fetchWithAuth(url, refreshToken ?? '', headers ?? undefined)
}

export interface QueryOptions<D, E> extends Modify<
  UseQueryOptions<D, E>,
  {queryKey?: UseQueryOptions<D, E>['queryKey']}
> {
  url: string
  headers?: boolean
}

export default function useQuery<TData, TError = RequestError | null>(
  options: QueryOptions<ApiResponse<TData>, TError> | string
) {
  const {accessToken, refreshToken} = useAuthStore()

  const queryOptions: UseQueryOptions<
    ApiResponse<TData>,
    TError
  > = useMemo(() => {
    if (typeof options === 'string') {
      return {
        queryKey: [options],
        queryFn: createDefaultFetcher(
          options,
          accessToken ? {Authorization: `Bearer ${accessToken}`} : undefined,
          refreshToken ?? undefined
        ),
      }
    }

    const headers = options.headers
      ? {Authorization: `Bearer ${accessToken}`}
      : undefined

    return {
      ...options,
      queryKey: options.queryKey ?? [options.url],
      enabled:
        options.headers && options.enabled
          ? !!accessToken && options.enabled
          : options.enabled,
      queryFn:
        options.queryFn ??
        createDefaultFetcher(options.url, headers, refreshToken ?? undefined),
    }
  }, [accessToken, options, refreshToken])

  const {data: response, ...rest} = useTanStackQuery<
    ApiResponse<TData>,
    TError
  >(queryOptions)

  return {
    data: response?.data,
    statusCode: response?.statusCode,
    ...rest,
  }
}
