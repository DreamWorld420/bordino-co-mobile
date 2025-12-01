import {create} from 'zustand'
import {persist, createJSONStorage} from 'zustand/middleware'

interface User {
  id: string
  username: string
  gender: 'F' | 'M'
  birthdate: string
  phoneNumber: string
  image_url: string
}

interface UserState {
  user: User | null
  setUser: (user: User) => void
  clearUser: () => void
}

const useUserStore = create<UserState>()(
  persist(
    set => ({
      user: null,
      setUser: (user: User) => {
        set({
          user,
        })
      },
      clearUser: () => {
        set({user: null})
      },
    }),
    {
      name: 'user-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
)

export default useUserStore
