// Glossary list for the beginner on-ramp — plain-language term/definition
// pairs from src/data/glossary.ts.

import { GLOSSARY_TERMS, type GlossaryTerm } from '../../data/glossary'

interface GlossaryListProps {
  terms?: readonly GlossaryTerm[]
  /**
   * Compact reference strip: term + one-line definition only, no long-form
   * explanation. The dashboard uses this so the vocabulary stays visible
   * without pushing the recommended next step thousands of pixels down the
   * page; /guides/glossary keeps the full explanations.
   */
  compact?: boolean
}

export function GlossaryList({ terms = GLOSSARY_TERMS, compact = false }: GlossaryListProps) {
  const entries = terms.length > 0 ? terms : GLOSSARY_TERMS
  if (entries.length === 0) {
    return null
  }
  return (
    <dl className="glossary-list" data-compact={compact ? 'true' : undefined}>
      {entries.map((entry) => (
        <div key={entry.term} className="glossary-item">
          <dt>{entry.term}</dt>
          <dd>
            <strong>{entry.short}</strong>
            {compact ? null : <p>{entry.explanation}</p>}
          </dd>
        </div>
      ))}
    </dl>
  )
}
