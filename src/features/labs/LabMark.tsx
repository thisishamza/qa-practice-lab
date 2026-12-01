import type { ReactNode } from 'react'

/**
 * Line-art "instrument" mark for each lab hub. Purely decorative
 * (`aria-hidden`); the hub title and copy carry the meaning. It gives the
 * five hubs distinct visual identity instead of one repeated template.
 */

export type LabMarkKind = 'performance' | 'security' | 'microservices' | 'contract' | 'database'

const marks: Record<LabMarkKind, ReactNode> = {
  performance: (
    <>
      <path d="M40 128a72 72 0 0 1 144 0" />
      <path d="M112 128 164 76" />
      <circle cx="112" cy="128" r="6" />
      <path d="M40 128h14M170 128h14M112 56v-12M64 80l-10-10M160 80l10-10" />
      <path d="M76 128a36 36 0 0 1 72 0" strokeDasharray="3 6" opacity="0.5" />
    </>
  ),
  security: (
    <>
      <path d="M112 40 44 64v56c0 40 30 62 68 72 38-10 68-32 68-72V64Z" />
      <path d="M88 116l18 18 34-40" />
      <path d="M44 96h136" strokeDasharray="3 6" opacity="0.4" />
    </>
  ),
  microservices: (
    <>
      <rect x="30" y="52" width="48" height="34" rx="6" />
      <rect x="30" y="112" width="48" height="34" rx="6" />
      <rect x="146" y="82" width="48" height="34" rx="6" />
      <path d="M78 69h34a8 8 0 0 1 8 8v14M78 129h34a8 8 0 0 0 8-8v-14" />
      <path d="M120 99h26" />
      <circle cx="54" cy="69" r="3" fill="currentColor" stroke="none" />
      <circle cx="54" cy="129" r="3" fill="currentColor" stroke="none" />
      <circle cx="170" cy="99" r="3" fill="currentColor" stroke="none" />
    </>
  ),
  contract: (
    <>
      <path d="M52 40h72l32 32v88H52Z" />
      <path d="M124 40v32h32" />
      <path d="M70 92h56M70 112h40" />
      <path d="M96 150l14 14 30-34" />
    </>
  ),
  database: (
    <>
      <ellipse cx="112" cy="62" rx="58" ry="22" />
      <path d="M54 62v84c0 12 26 22 58 22s58-10 58-22V62" />
      <path d="M54 104c0 12 26 22 58 22s58-10 58-22" />
    </>
  ),
}

export function LabMark({ kind }: { kind: LabMarkKind }) {
  return (
    <svg
      className="lab-mark"
      viewBox="0 0 224 176"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {marks[kind]}
    </svg>
  )
}
