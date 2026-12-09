import { Mark } from '#/components/MarkButton'

export function PlayMark() {
  return (
    <Mark>
      <path d="M5 3.25v9.5L12.5 8z" />
    </Mark>
  )
}

export function PauseMark() {
  return (
    <Mark>
      <path d="M5.5 3.5v9M10.5 3.5v9" />
    </Mark>
  )
}

export function CaptionsMark() {
  return (
    <Mark>
      <rect x="1.75" y="3.5" width="12.5" height="9" rx="1" />
      <path d="M7 6.75a1.75 1.75 0 1 0 0 2.5M11.5 6.75a1.75 1.75 0 1 0 0 2.5" />
    </Mark>
  )
}

export function VoiceMark({ on }: { on: boolean }) {
  return (
    <Mark>
      <path d="M2.5 6v4h2.5l3.5 3V3L5 6z" />
      {on ? <path d="M11 5.5a3.5 3.5 0 0 1 0 5M12.75 3.75a6 6 0 0 1 0 8.5" /> : <path d="m11 6 3 4M14 6l-3 4" />}
    </Mark>
  )
}

export function FullscreenMark() {
  return (
    <Mark>
      <path d="M6 2.5H2.5V6M10 2.5h3.5V6M13.5 10v3.5H10M2.5 10v3.5H6" />
    </Mark>
  )
}

export function ExitFullscreenMark() {
  return (
    <Mark>
      <path d="M6 2.5v3.5H2.5M10 2.5v3.5h3.5M13.5 10H10v3.5M2.5 10H6v3.5" />
    </Mark>
  )
}
