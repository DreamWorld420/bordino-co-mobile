'use client'
import useGetLotteryFullDetail from '@/api/lottery/hooks/useGetLotteryFullDetail'
import Box from '@/libs/components/atoms/Box'
import styled from '@/libs/styles/styled'
import {useParams} from 'next/navigation'
import React from 'react'
import PwaAppPageLayout from '@/libs/components/layouts/PwaAppLayout'
import LotteryDetailBanner from './LotteryDetailBanner'

export default function LotteryDetail() {
  const {id} = useParams<{id: string}>()
  const {data} = useGetLotteryFullDetail({
    id,
  })

  if (!data) return null

  return (
    <PwaAppPageLayout sx={{mx: 0}}>
      <Wrapper>
        <LotteryDetailBanner
          name={data.name}
          status={data.status}
          totalPrize={data.total_prize_pool}
        />
      </Wrapper>
    </PwaAppPageLayout>
  )
}

const Wrapper = styled(Box)(({theme}) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(3),
}))
