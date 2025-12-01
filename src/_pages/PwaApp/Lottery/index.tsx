'use client'
import {MAIN_APP} from '@/constants/routes'
import IconButton from '@/libs/components/atoms/IconButton'
import ScoreIconMessage from '@/libs/components/IconMessage/ScoreIconMessage'
import HomeIcon from '@/libs/components/icons/components/Home'
import ImageBox from '@/libs/components/ImageBox'
import PwaAppPageLayout from '@/libs/components/layouts/PwaAppLayout'
import Link from '@/libs/components/Link'
import Box from '@libs/components/atoms/Box'
import styled from '@libs/styles/styled'
import {QUESTION_ICON} from '@/constants/imagePaths'
import BigLotteryCountdown from '@/libs/components/common/BigLotteryCountdown'
import BasicTabs from '@/libs/components/Tabs'
import useLottery from './useLottery'

export default function Lottery() {
  const {amount, lotteryTabs, remainingTime} = useLottery()

  if (!amount) return null

  return (
    <PwaAppPageLayout
      sx={{
        mx: 0,
      }}
    >
      <HeaderWrapper>
        <ScoreIconMessage score={amount} />
        <Box display={'flex'} gap={1.5}>
          <Link href={MAIN_APP.path}>
            <HomeIcon strokeColor='black' />
          </Link>
          <IconButton>
            <ImageBox src={QUESTION_ICON} />
          </IconButton>
        </Box>
      </HeaderWrapper>
      <BigLotteryCountdown
        giftPrice={120000000}
        remainingTime={remainingTime}
        sx={{mx: 1}}
        title='قرعه‌کشی ماه دی'
        dividerSx={{backgroundColor: '#A88D90'}}
        giftSx={{backgroundColor: '#2B1754', color: 'common.white', border: 0}}
        inputSx={{
          color: 'common.black',
          border: '1px solid white',
          backgroundColor: '#FFA721',
        }}
      />
      <BasicTabs
        tabs={lotteryTabs}
        TabSx={{fontSize: 13, padding: theme => theme.spacing(1)}}
        contentSx={theme => ({padding: theme.spacing(3, 2)})}
      />
    </PwaAppPageLayout>
  )
}

const HeaderWrapper = styled(Box)(({theme}) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: theme.spacing(2, 1),
  paddingBottom: 0,
}))
