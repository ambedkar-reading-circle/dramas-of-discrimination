import { useEffect } from 'react'
import { useLatest } from '#/lib/use-latest'
import { speech } from './speech'

export function useVoiceAfterWake(readingAloud: boolean, readAgain: () => void) {
  const latest = useLatest({ readingAloud, readAgain })
  useEffect(() => {
    const onVisibility = () => {
      if (document.visibilityState !== 'visible' || !latest.current.readingAloud) return
      const synth = speech()
      synth?.cancel()
      synth?.resume()
      latest.current.readAgain()
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [latest])
}
