import { Link } from '@tanstack/react-router'
import { ArrowRight, Database, Globe, Presentation, ScrollText } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { motion } from 'motion/react'
import { hoverLift } from '#/lib/card-motion'
import { usePrefersReducedMotion } from '#/lib/use-media-query'
import { deckLinkProps } from '../../deckLink'
import { useSlidePositionOf } from '../../hooks/useSlidePosition'
import { proposals, proposalTag } from '../shared/content/proposals'
import type { Proposal, ProposalIcon } from '../shared/content/proposals'
import { riseVariants } from '../shared/motion'
import { proposalCardLabel, proposalLinkLabel, proposalsAsk, proposalsLede, proposalsNote } from './content/overview'

const icons: Record<ProposalIcon, LucideIcon> = {
  guide: Presentation,
  modes: Database,
  manifesto: ScrollText,
  portal: Globe,
}

const tilts: ReadonlyArray<number> = [-1.4, 0.8, -0.6, 1.2]

function ProposalCard({ proposal, order, reduce }: { proposal: Proposal; order: number; reduce: boolean }) {
  const Icon = icons[proposal.icon]
  const slidePositionOf = useSlidePositionOf()
  const tag = proposalTag(proposal.letter)
  return (
    <motion.li className="grid" custom={order} variants={riseVariants(reduce, tilts[(order - 1) % tilts.length])} {...hoverLift(reduce)}>
      <Link
        {...deckLinkProps(slidePositionOf(proposal.letter))}
        className="slide-title-taped group grid grid-rows-[auto_auto_1fr_auto] bg-surface-warm px-5 py-[calc(var(--notebook-row)/2)] text-start text-ink no-underline"
        aria-label={proposalCardLabel(tag, proposal.name)}
      >
        <span className="flex h-row items-center justify-between text-ink-soft" aria-hidden="true">
          <Icon size={24} strokeWidth={1.25} />
          <span className="font-logo text-[0.6875rem] tracking-[0.08em] uppercase">{tag}</span>
        </span>
        <span className="font-title text-[0.875rem] leading-(--notebook-row) tracking-[0.13em] text-stage-red uppercase">{proposal.name}</span>
        <span className="text-[1rem] leading-(--notebook-row)">{proposal.line}</span>
        <span className="mt-[calc(var(--notebook-row)/2)] inline-flex items-center gap-1.5 pt-[calc(var(--notebook-row)/2)] text-[0.9375rem] leading-(--notebook-row) underline decoration-1 underline-offset-4 shadow-[inset_0_1px_0_color-mix(in_srgb,currentColor_25%,transparent)]" aria-hidden="true">
          {proposalLinkLabel}
          <ArrowRight className="transition-[translate] duration-160 group-hover:translate-x-[3px] group-focus-visible:translate-x-[3px] motion-reduce:transition-none" size={16} strokeWidth={1.5} />
        </span>
      </Link>
    </motion.li>
  )
}

export function ProposalsSlideBody() {
  const reduce = usePrefersReducedMotion()
  return (
    <div className="mx-auto grid w-full max-w-[64rem] justify-items-center gap-row">
      <motion.p className="m-0 max-w-[52ch] text-[1.25rem]" custom={0} variants={riseVariants(reduce)}>
        {proposalsLede}
      </motion.p>
      <ol className="m-0 grid w-full list-none grid-cols-4 gap-gutter p-0 max-lg:grid-cols-2 max-md:grid-cols-1">
        {proposals.map((proposal, index) => (
          <ProposalCard key={proposal.letter} proposal={proposal} order={index + 1} reduce={reduce} />
        ))}
      </ol>
      <motion.div className="slide-title-taped slide-title-taped--inverse grid cursor-default justify-items-center bg-hl-bg px-8 py-[calc(var(--notebook-row)/2)] text-hl-text" custom={proposals.length + 1} variants={riseVariants(reduce, -0.8)}>
        <span className="text-[1.25rem] leading-(--notebook-row)">{proposalsAsk.lead}</span>
        <span className="text-[0.9375rem] leading-(--notebook-row) italic">{proposalsAsk.line}</span>
      </motion.div>
      <motion.p className="m-0 text-[0.875rem] text-ink-soft italic" custom={proposals.length + 2} variants={riseVariants(reduce)}>
        {proposalsNote}
      </motion.p>
    </div>
  )
}
