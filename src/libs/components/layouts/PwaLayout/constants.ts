import {
  APP_HOME,
  LOTTERY,
  MAIN_APP,
  ONBOARDING,
  OTP,
  PROFILE,
  REGISTER,
  // SHOP,
  WALLET,
} from '@/constants/routes'

export const PWA_BOTTOM_NAVIGATION = [MAIN_APP, WALLET, PROFILE]

export const EXCLUDE_PATHS = [
  APP_HOME.path,
  REGISTER.path,
  OTP.path,
  ONBOARDING.path,
  LOTTERY.path,
  WALLET.path,
  '/pwa/lottery/buy-ticket',
  '/pwa/lottery/ticket-detail/',
  // BUY_TICKET.path,
]
