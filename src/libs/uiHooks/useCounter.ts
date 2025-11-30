import {useEffect, useMemo, useState, useCallback} from 'react'

const START_MINUTE = 1

const formatTime = (time: number) => {
  const minutes = String(Math.floor(time / 60)).padStart(2, '0')
  const seconds = String(Math.floor(time % 60)).padStart(2, '0')
  return `${minutes}:${seconds}`
}

export default function useCounter() {
  const [counter, setCounter] = useState(START_MINUTE * 60)

  useEffect(() => {
    const interval = setInterval(() => {
      setCounter(prevCounter => (prevCounter > 0 ? prevCounter - 1 : 0))
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const resetCounter = useCallback(() => {
    setCounter(START_MINUTE * 60)
  }, [])

  const time = useMemo(() => formatTime(counter), [counter])

  return {time, counter, resetCounter}
}
