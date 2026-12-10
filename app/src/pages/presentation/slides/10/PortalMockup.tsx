import { useId, useState } from 'react'
import { motion } from 'motion/react'
import { GuideFrame } from '../shared/GuideFrame'
import { collection, kindLabels, manifestos, sharedRules } from './content/portal'
import type { CommunityKind, PortalManifesto, RuleId } from './content/portal'
import '../shared/modes.css'
import { useCueTarget } from '../../playback/targets'
import './PortalMockup.css'

type View = 'explore' | 'common'

declare module '../../playback/cues' {
  interface CueTargets {
    portal: View
  }
}

const views: ReadonlyArray<{ value: View; label: string }> = [
  { value: 'explore', label: 'Explore' },
  { value: 'common', label: 'Common ground' },
]

const count = new Intl.NumberFormat('en-IN')

const percent = (share: number) => Math.round(share * 100)
const manifestosWith = (id: RuleId) => Math.round(collection.shares[id] * collection.manifestos)

export function PortalMockup() {
  const [view, setView] = useState<View>('explore')
  useCueTarget('portal', setView, { value: view })
  const tabsId = useId()

  return (
    <GuideFrame
      label="Mockup: the Manifesto portal, where Communities read and share their Manifestos of Inclusion and see the rules they hold in common"
      className="modes portal"
      title={
        <>
          <span aria-hidden="true">❦</span> Manifesto portal
        </>
      }
      bar={
        <span className="modes-chip" data-mode="cloud">
          <span className="modes-chip-dot" aria-hidden="true" />
          Sample data · {count.format(collection.manifestos)} Manifestos · {collection.cities} cities
        </span>
      }
    >
      <article className="fac-sheet modes-sheet">
        <div className="modes-tabs" role="tablist" aria-label="Portal">
          {views.map((item) => (
            <button key={item.value} type="button" role="tab" id={`${tabsId}-${item.value}`} aria-selected={view === item.value} aria-controls={`${tabsId}-panel`} className="modes-tab" data-active={view === item.value ? '' : undefined} onClick={() => setView(item.value)}>
              {item.label}
            </button>
          ))}
        </div>
        <div className="portal-panel" role="tabpanel" id={`${tabsId}-panel`} aria-labelledby={`${tabsId}-${view}`}>
          {view === 'explore' ? <Explore /> : <CommonGround />}
        </div>
      </article>
    </GuideFrame>
  )
}

const kinds = Object.keys(kindLabels) as Array<CommunityKind>

function matches(item: PortalManifesto, kind: CommunityKind | 'all', needle: string) {
  if (kind !== 'all' && item.kind !== kind) return false
  if (!needle) return true
  return [item.community, item.place, item.opening, ...item.rules].join(' ').toLowerCase().includes(needle)
}

function Explore() {
  const [kind, setKind] = useState<CommunityKind | 'all'>('all')
  const [query, setQuery] = useState('')
  const [openId, setOpenId] = useState(manifestos[0].id)

  const needle = query.trim().toLowerCase()
  const shown = manifestos.filter((item) => matches(item, kind, needle))
  const open = manifestos.find((item) => item.id === openId) ?? manifestos[0]

  return (
    <div className="portal-explore">
      <div className="portal-tools">
        <label className="portal-search">
          <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
            <path d="M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM15.5 15.5 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <span className="sr-only">Search Manifestos</span>
          <input type="search" value={query} placeholder="Search a word: water, rent, credit…" onChange={(event) => setQuery(event.target.value)} />
        </label>
        <span className="portal-chips" role="group" aria-label="Kind of Community">
          {(['all', ...kinds] as const).map((item) => (
            <button key={item} type="button" className="portal-chip" aria-pressed={kind === item} onClick={() => setKind(item)}>
              {item === 'all' ? 'All' : kindLabels[item]}
            </button>
          ))}
        </span>
      </div>

      <div className="portal-browse">
        <div className="portal-list">
          <p className="fac-label" aria-live="polite">
            {shown.length === 0 ? 'No Manifesto matches' : `Showing ${shown.length} sample Manifestos`}
          </p>
          <ul className="portal-cards">
            {shown.map((item) => (
              <li key={item.id}>
                <button type="button" className="portal-card" aria-pressed={item.id === open.id} onClick={() => setOpenId(item.id)}>
                  <span className="portal-card-kind">{kindLabels[item.kind]}</span>
                  <span className="portal-card-name">{item.community}</span>
                  <span className="portal-card-meta">
                    {item.place} · {item.people} people
                  </span>
                  <span className="portal-card-line">{item.opening}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <Reader manifesto={open} />
      </div>
    </div>
  )
}

function Reader({ manifesto }: { manifesto: PortalManifesto }) {
  return (
    <section className="portal-reader" aria-label={`Manifesto of Inclusion: ${manifesto.community}, ${manifesto.place}`}>
      <motion.div key={manifesto.id} className="portal-reader-page" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
        <p className="fac-label">Sample Manifesto</p>
        <h3 className="portal-reader-title">Manifesto of Inclusion</h3>
        <p className="portal-reader-by">
          {manifesto.community}, {manifesto.place}
        </p>
        <p className="portal-reader-opening">{manifesto.opening}</p>
        <p className="portal-reader-heading">Our rules</p>
        <ol className="portal-reader-rules">
          {manifesto.rules.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ol>
        <p className="portal-reader-adopted">
          Adopted {manifesto.adopted} by {manifesto.people} people
        </p>
      </motion.div>
    </section>
  )
}

function CommonGround() {
  const ranked = [...(Object.keys(sharedRules) as Array<RuleId>)].sort((a, b) => collection.shares[b] - collection.shares[a])

  const tiles = [
    { label: 'Manifestos', value: count.format(collection.manifestos) },
    { label: 'People', value: count.format(collection.people) },
    { label: 'Cities', value: count.format(collection.cities) },
    { label: 'Kinds of Community', value: kinds.length },
  ]

  return (
    <div className="portal-common">
      <div className="portal-figures">
        <dl className="portal-tiles">
          {tiles.map((tile) => (
            <div key={tile.label} className="portal-tile">
              <dt className="fac-label">{tile.label}</dt>
              <dd>{tile.value}</dd>
            </div>
          ))}
        </dl>
        <p className="portal-sub">Illustrative figures, to show what a collection this size could reveal.</p>
      </div>

      <section className="portal-rules" aria-label="Rules Communities share">
        <div>
          <h3 className="portal-h">Rules Communities share</h3>
          <p className="portal-sub">Share of Manifestos with each rule, in their own words</p>
        </div>
        <ol className="portal-bars">
          {ranked.map((id, index) => (
            <li key={id} title={`${sharedRules[id]}: ${count.format(manifestosWith(id))} of ${count.format(collection.manifestos)} Manifestos`}>
              <span className="portal-bar-label">{sharedRules[id]}</span>
              <span className="portal-bar-value">{percent(collection.shares[id])}%</span>
              <span className="portal-bar-track">
                <motion.span className="portal-bar-fill" initial={{ width: 0 }} animate={{ width: `${percent(collection.shares[id])}%` }} transition={{ delay: index * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }} />
              </span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}
