'use client'
import type {WheelDataType} from 'react-custom-roulette'
import Box from '@libs/components/atoms/Box'
import {useCallback, useState} from 'react'
import Typography from '@libs/components/atoms/Typography'
import Button from '@libs/components/atoms/Button'
import dynamic from 'next/dynamic'

const Wheel = dynamic(
  () => import('react-custom-roulette').then(mod => mod.Wheel),
  {ssr: false}
)
interface Props {
  items: WheelDataType[]
  onStopSpinning?: () => void
  handleWin?: (prize: string) => void
}
export default function LuckyWheel({
  items,
  onStopSpinning,
  handleWin,
}: Readonly<Props>) {
  const [mustSpin, setMustSpin] = useState(false)
  const [prizeNumber, setPrizeNumber] = useState(0)
  const [winner, setWinner] = useState<string | null>(null)
  const [isSpinning, setIsSpinning] = useState(false)

  const handleSpinClick = () => {
    if (!isSpinning) {
      const newPrizeNumber = Math.floor(Math.random() * items.length)
      setPrizeNumber(newPrizeNumber)
      setMustSpin(true)
      setWinner(null)
      setIsSpinning(true)
    }
  }

  const handleWinner = useCallback(
    async (prize: string) => {
      setWinner(prize)
      setIsSpinning(false)
      if (prize !== 'پوچ') {
        if (typeof window !== 'undefined') {
          const confetti = (await import('canvas-confetti')).default
          confetti({
            particleCount: 100,
            spread: 70,
            origin: {y: 0.6},
          })
        }
        handleWin?.(prize)
      }
    },
    [handleWin]
  )
  return (
    <Box>
      <Wheel
        mustStartSpinning={mustSpin}
        prizeNumber={prizeNumber}
        outerBorderWidth={2}
        data={items}
        pointerProps={{style: {display: 'none'}}}
        backgroundColors={[
          '#FF5733',
          '#33FF57',
          '#3357FF',
          '#FF33A1',
          '#FFAA33',
        ]}
        textColors={['#ffffff']}
        onStopSpinning={() => {
          setMustSpin(false)
          const prize = items[prizeNumber].option ?? ''
          handleWinner(prize)
          onStopSpinning?.()
        }}
      />
      <Button onClick={handleSpinClick} disabled={isSpinning} sx={{mt: 2}}>
        چرخش گردونه 🎡
      </Button>
      <Typography sx={{mb: 3}}>
        {winner === 'پوچ'
          ? 'متاسفانه این دفعه شانس با شما یار نبود 😔'
          : winner
            ? `شما برنده شدید: ${winner}`
            : ''}
      </Typography>
    </Box>
  )
}
