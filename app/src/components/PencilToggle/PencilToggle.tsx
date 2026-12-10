import { useId } from 'react'
import { usePencilPreference } from '#/lib/pencil'
import './PencilToggle.css'

const STRIKE = 'M22 22 2 2'

export default function PencilToggle() {
  const { enabled, toggleEnabled } = usePencilPreference()
  const label = enabled ? 'Turn pencil off' : 'Turn pencil on'
  const maskId = `pencil-gap-${useId().replace(/[^\w-]/g, '')}`

  return (
    <button type="button" onClick={toggleEnabled} aria-pressed={enabled} aria-label={label} title={label} className="nav-toggle pencil-toggle">
      <span className="nav-toggle-frame" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="15" height="15" className="block overflow-visible" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <defs>
            <mask id={maskId} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
              <rect x="-6" y="-6" width="36" height="36" fill="white" stroke="none" />
              <path className="pencil-stroke pencil-cross pencil-gap" d={STRIKE} stroke="black" strokeWidth="6" pathLength="1" />
            </mask>
          </defs>
          <g mask={`url(#${maskId})`}>
            <g className="pencil-body">
              <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
              <path d="m15 5 4 4" />
            </g>
          </g>
          <path className="pencil-stroke pencil-cross" d={STRIKE} pathLength="1" />
          <path className="pencil-stroke pencil-trace" d="M3 23.5H17" pathLength="1" />
        </svg>
      </span>
    </button>
  )
}
