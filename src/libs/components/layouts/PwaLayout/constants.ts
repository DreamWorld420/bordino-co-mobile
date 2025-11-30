import {
  GAME_NET,
  MAIN_APP,
  PROFILE,
  SHOP,
  WALLET,
  REGISTER,
  OTP,
  ONBOARDING,
  APP_HOME,
  LOTTERY,
  BUY_TICKET,
} from '@/constants/routes'

export const PWA_BOTTOM_NAVIGATION = [MAIN_APP, GAME_NET, SHOP, WALLET, PROFILE]

export const EXCLUDE_PATHS = [
  APP_HOME.path,
  REGISTER.path,
  OTP.path,
  ONBOARDING.path,
  LOTTERY.path,
  BUY_TICKET.path,
]
