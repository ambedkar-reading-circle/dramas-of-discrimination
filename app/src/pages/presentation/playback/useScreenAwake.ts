import { useEffect } from 'react'

export function useScreenAwake(awake: boolean) {
  useEffect(() => {
    const wakeLock = typeof navigator !== 'undefined' ? navigator.wakeLock : undefined
    if (!awake || !wakeLock) return
    let lock: WakeLockSentinel | null = null
    let stopped = false
    const hold = () => {
      if (stopped || document.visibilityState !== 'visible' || (lock && !lock.released)) return
      wakeLock.request('screen').then(
        (granted) => {
          if (stopped || (lock && !lock.released)) void granted.release()
          else lock = granted
        },
        () => {},
      )
    }
    hold()
    document.addEventListener('visibilitychange', hold)
    return () => {
      stopped = true
      document.removeEventListener('visibilitychange', hold)
      void lock?.release()
    }
  }, [awake])
}
