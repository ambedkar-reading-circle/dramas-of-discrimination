import { useEffect } from 'react'
import type { RefObject } from 'react'

export function useModalDialog(
  dialog: RefObject<HTMLDialogElement | null>,
  open: boolean,
) {
  useEffect(() => {
    const element = dialog.current
    if (!element || !open) return
    if (!element.open) element.showModal()
    return () => {
      if (element.open) element.close()
    }
  }, [dialog, open])
}
