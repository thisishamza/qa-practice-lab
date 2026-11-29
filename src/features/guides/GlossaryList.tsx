// Glossary list for the beginner on-ramp — plain-language term/definition
// pairs from src/data/glossary.ts.

import { GLOSSARY_TERMS, type GlossaryTerm } from '../../data/glossary'

interface GlossaryListProps {
  terms?: readonly GlossaryTerm[]
}

export function GlossaryList({ terms = GLOSSARY_TERMS }: GlossaryListProps) {
  const entries = terms.length > 0 ? terms : GLOSSARY_TERMS
  if (entries.length === 0) {
    return null
  }
  return (
    <dl className="glossary-list">
      {entries.map((entry) => (
        <div key={entry.term} className="glossary-item">
          <dt>{entry.term}</dt>
          <dd>
            <strong>{entry.short}</strong>
            <p>{entry.explanation}</p>
          </dd>
        </div>
      ))}
    </dl>
  )
}
