import {
  useQuery as useTanStackQuery,
  type UseQueryOptions,
} from '@tanstack/react-query'
import requester, {type RequestError} from './requester'
import {useMemo, useCallback} from 'react'
import useAuthStore from '@libs/stores/authStore'
import type {Modify} from '@libs/utils/ts'

export interface ApiResponse<TData> {
  data: TData
  statusCode: number
}
const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL
const apiBaseWithoutVersion = apiBaseUrl?.replace(/\/api\/v1\/?$/, '')

// Track ongoing refresh to prevent concurrent refresh attempts
let refreshPromise: Promise<{newAccessToken: string}> | null = null

async function refreshAccessToken(refreshToken: string) {
  // If a refresh is already in progress, wait for it instead of starting a new one
  if (refreshPromise) {
    return refreshPromise
  }

  refreshPromise = requester
    .post<{
      result: {
        access: string
      }
    }>(apiBaseWithoutVersion + '/token/refresh/', {
      refresh: refreshToken,
    })
    .then(response => {
      const {result} = response.data
      return {newAccessToken: result.access}
    })
    .finally(() => {
      // Clear the promise after completion (success or failure)
      refreshPromise = null
    })

  return refreshPromise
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

  // Determine query parameters
  const url = typeof options === 'string' ? options : options.url
  const useAuth =
    typeof options === 'string' ? true : (options.headers ?? false)
  const queryKey =
    typeof options === 'string'
      ? [options]
      : (options.queryKey ?? [options.url])
  const enabled =
    typeof options === 'string'
      ? undefined
      : useAuth && options.enabled
        ? !!accessToken && options.enabled
        : options.enabled

  // Create stable queryFn that reads token dynamically
  // This prevents refetch when token changes, only refetches when url/refreshToken changes
  const queryFn = useCallback(
    () => {
      const {getState} = useAuthStore
      const currentAccessToken = getState().accessToken
      const headers =
        useAuth && currentAccessToken
          ? {Authorization: `Bearer ${currentAccessToken}`}
          : undefined

      return fetchWithAuth(url, refreshToken ?? '', headers)
    },
    [url, useAuth, refreshToken] // Only depend on stable values
  )

  const queryOptions: UseQueryOptions<
    ApiResponse<TData>,
    TError
  > = useMemo(() => {
    if (typeof options === 'string') {
      return {
        queryKey,
        queryFn,
      }
    }

    return {
      ...options,
      queryKey,
      enabled,
      queryFn: options.queryFn ?? queryFn,
    }
  }, [options, queryKey, enabled, queryFn])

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
