'use client'
import BasicTabs from '@/libs/components/Tabs'
import PwaAppPageLayout from '@/libs/components/layouts/PwaAppLayout'
import PointsBag from '@/libs/components/cards/wallet/PointsBag'
import {SCORE_FULL} from '@/constants/imagePaths'
import ExchangeDrawer from '@/libs/components/Drawer/ExchangeDrawer'
import useWallet from './useWallet'

export default function Wallet() {
  const {
    tokenWalletData,
    handleExchange,
    isDrawerOpen,
    handleDrawerClose,
    walletTabs,
    ticketPrice,
    handleBuyTicket,
  } = useWallet()

  if (!tokenWalletData || !ticketPrice) return null

  return (
    <PwaAppPageLayout
      sx={{
        mx: 0,
      }}
    >
      <PointsBag
        points={tokenWalletData?.amount}
        image={SCORE_FULL}
        sx={{mx: 1}}
        title={tokenWalletData?.name}
        handleExchange={handleExchange}
        ticketCount={tokenWalletData?.total_tickets}
      />
      <BasicTabs
        tabs={walletTabs}
        TabSx={{fontSize: 13, padding: theme => theme.spacing(1)}}
        contentSx={theme => ({padding: theme.spacing(3, 2)})}
      />
      <ExchangeDrawer
        open={isDrawerOpen}
        onClose={handleDrawerClose}
        title={'تبدیل امتیاز به بلیط'}
        handleBuyTicket={handleBuyTicket}
        ticketCount={tokenWalletData?.total_tickets}
        points={tokenWalletData?.amount}
        ticketPrice={+ticketPrice}
      />
    </PwaAppPageLayout>
  )
}
