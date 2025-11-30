import {create} from 'zustand'
import {persist, createJSONStorage} from 'zustand/middleware'

interface AuthState {
  isLoggedIn: boolean
  accessToken: string | null
  refreshToken: string | null
  login: (accessToken: string, refreshToken: string) => void
  logout: () => void
}

const useAuthStore = create<AuthState>()(
  persist(
    set => ({
      isLoggedIn: false,
      accessToken: null,
      refreshToken: null,
      login: (accessToken, refreshToken) => {
        set({isLoggedIn: true, accessToken, refreshToken})
      },
      logout: () => {
        set({isLoggedIn: false, accessToken: null, refreshToken: null})
        window.location.replace('/')
      },
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
)

export default useAuthStore
