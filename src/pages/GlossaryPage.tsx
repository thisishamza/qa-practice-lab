import { useDocumentTitle } from '../lib/useDocumentTitle'
import { PageHeader } from '../components/ui/PageHeader'
import { Breadcrumbs } from '../components/ui/PageChrome'
import { GlossaryList } from '../features/guides/GlossaryList'
import { glossaryTermCount } from '../data/glossary'

export function GlossaryPage() {
  useDocumentTitle('Glossary')

  return (
    <div className="stack">
      <Breadcrumbs
        items={[
          { label: 'Dashboard', to: '/' },
          { label: 'Guides', to: '/guides' },
          { label: 'Glossary' },
        ]}
      />

      <PageHeader
        eyebrow="Learning library"
        title="Glossary"
        description="Plain-language definitions for the vocabulary used across the tracks, scenarios, hunts and reports — testing, defect, failure, severity, priority, and the lab terms from here on."
      />

      <p className="guides-note">
        {glossaryTermCount} terms for the QA vocabulary, written for beginners. Read
        them before your first bug hunt, or use them to decode a report you are about
        to write.
      </p>

      <GlossaryList />
    </div>
  )
}
