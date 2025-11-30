'use client'
import PwaAppPageLayout from '@/libs/components/layouts/PwaAppLayout'
import DailyTasks from './DailyTasks'
import {DAILY_TASKS_MOCK_DATA, SPECIAL_CHALLENGE} from './mockData'
import BigLotteryCountdown from '@/libs/components/common/BigLotteryCountdown'
import useExtractLotteries from '@/api/lottery/utils/useExtractLotteries'

export default function Main() {
  const {remainingTime} = useExtractLotteries()

  return (
    <PwaAppPageLayout>
      <BigLotteryCountdown
        giftPrice={120000000}
        onShowDetails={() => alert('show clicked')}
        remainingTime={remainingTime}
      />
      <DailyTasks tasks={DAILY_TASKS_MOCK_DATA} />
      <DailyTasks
        tasks={SPECIAL_CHALLENGE}
        extraContent='72 ساعت تا اتمام'
        title='چالش ویژه 🔥'
      />
    </PwaAppPageLayout>
  )
}
