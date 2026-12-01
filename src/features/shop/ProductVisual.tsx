import type { ReactNode } from 'react'

/**
 * Catalogue plate for the product detail page.
 *
 * The storefront ships no photography (the catalogue is synthetic), so each
 * product gets a drawn field-instrument plate instead: one line drawing per
 * category, on graph paper, with a figure caption. It is decorative
 * (`aria-hidden`); the product name and description carry the meaning.
 */

const drawings: Record<string, ReactNode> = {
  camping: (
    <>
      <path d="M60 190 200 70l140 120" />
      <path d="M200 70v120" />
      <path d="M92 190 200 70l108 120" strokeDasharray="4 6" opacity="0.5" />
      <path d="M170 190v-42a30 30 0 0 1 60 0v42" />
      <path d="M52 190h296" />
    </>
  ),
  hiking: (
    <>
      <path d="M150 62a26 26 0 0 1 52 0v6" />
      <path d="M132 190V96a34 34 0 0 1 34-34h40a34 34 0 0 1 34 34v94" />
      <path d="M150 96h72" />
      <path d="M132 130h108" />
      <path d="M120 190v-58M232 190v-58" />
    </>
  ),
  climbing: (
    <>
      <path d="M170 74a26 26 0 0 1 52 0v92a26 26 0 0 1-52 0Z" />
      <path d="M196 62v-18M196 100h-20a16 16 0 0 0 0 32h40a16 16 0 0 1 0 32h-40a16 16 0 0 0 0 32h20" />
      <path d="M150 150c-24 12-24 40 0 52" strokeDasharray="4 6" opacity="0.6" />
    </>
  ),
  cycling: (
    <>
      <circle cx="120" cy="150" r="52" />
      <circle cx="280" cy="150" r="52" />
      <path d="M120 150h80l-40-64M200 150l40-64M160 86h64" />
      <path d="M120 150h160" strokeDasharray="4 6" opacity="0.5" />
    </>
  ),
  water: (
    <>
      <path d="M52 150c28 0 28-24 56-24s28 24 56 24 28-24 56-24 28 24 56 24 28-24 56-24" />
      <path d="M52 186c28 0 28-24 56-24s28 24 56 24 28-24 56-24 28 24 56 24 28-24 56-24" opacity="0.5" />
      <path d="M150 40v96M240 52v84" />
      <path d="M150 40h34M240 52h30" />
    </>
  ),
  fireside: (
    <>
      <path d="M200 52c-34 32-52 56-52 84a52 52 0 0 0 104 0c0-28-18-52-52-84Z" />
      <path d="M200 118c-16 16-24 28-24 42a24 24 0 0 0 48 0c0-14-8-26-24-42Z" opacity="0.6" />
      <path d="M120 202h160" />
    </>
  ),
  travel: (
    <>
      <rect x="112" y="86" width="176" height="112" rx="14" />
      <path d="M170 86V66a12 12 0 0 1 12-12h36a12 12 0 0 1 12 12v20" />
      <path d="M112 130h176" />
      <path d="M184 130v18M216 130v18" />
    </>
  ),
  accessories: (
    <>
      <circle cx="200" cy="126" r="78" />
      <circle cx="200" cy="126" r="60" opacity="0.4" />
      <path d="M200 56v140M130 126h140" opacity="0.35" />
      <path d="M200 126 232 86" />
      <path d="M200 78l-10 20 10-6 10 6Z" fill="currentColor" stroke="none" />
      <path d="M128 126h12M260 126h12M200 50v12M200 190v12" />
    </>
  ),
}

const labels: Record<string, string> = {
  camping: 'Shelter plate',
  hiking: 'Load-carry plate',
  climbing: 'Vertical kit plate',
  cycling: 'Rolling stock plate',
  water: 'On-water plate',
  fireside: 'Hearth plate',
  travel: 'Transit plate',
  accessories: 'Field instrument plate',
}

export function ProductVisual({ categorySlug }: { categorySlug: string }) {
  const drawing = drawings[categorySlug] ?? drawings.accessories
  const caption = labels[categorySlug] ?? 'Catalogue plate'

  return (
    <figure className="product-visual" aria-hidden="true">
      <svg
        className="product-visual-art"
        viewBox="0 0 400 240"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        focusable="false"
      >
        {drawing}
      </svg>
      <figcaption className="product-visual-caption">
        <span className="product-visual-index">FIG. 01</span>
        <span>{caption}</span>
      </figcaption>
    </figure>
  )
}
