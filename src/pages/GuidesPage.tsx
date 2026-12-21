import { Link } from 'react-router-dom'
import { learningTracks } from '../data/tracks'
import { getGuidesForTrack, guides } from '../data/guides'
import { glossaryTermCount } from '../data/glossary'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { PageHeader } from '../components/ui/PageHeader'
import { SectionHeader, Breadcrumbs } from '../components/ui/PageChrome'
import { GuideCard } from '../features/guides/GuideCard'
import { Icon } from '../components/ui/Icon'
import { Meta } from '../components/ui/Meta'

export function GuidesPage() {
  useDocumentTitle('Guides')

  const groups = learningTracks
    .map((track) => ({
      track,
      trackGuides: getGuidesForTrack(track.id),
    }))
    .filter((group) => group.trackGuides.length > 0)

  return (
    <div className="stack">
      <Breadcrumbs items={[{ label: 'Dashboard', to: '/' }, { label: 'Guides' }]} />

      <PageHeader
        eyebrow="Learning library"
        title="Guides"
        description="Practical introductions to each testing discipline: concepts, worked examples, step-by-step instructions, and the mistakes worth avoiding. Read in any order — each guide is self-contained."
      />

      <p className="guides-note">
        {guides.length} guides across {groups.length} disciplines — all readable today.
        The exercises they support are labelled with their own availability on the
        Exercises page.
      </p>

      {groups.map(({ track, trackGuides }) => (
        <section
          key={track.id}
          className="content-section"
          aria-labelledby={`guides-${track.id}`}
        >
          <SectionHeader
            id={`guides-${track.id}`}
            title={track.name}
            description={track.tagline}
          />
          <div className="guide-list">
            {trackGuides.map((guide) => (
              <GuideCard key={guide.id} guide={guide} />
            ))}
          </div>
        </section>
      ))}

      {/* Reference, not a lesson: the glossary is deliberately kept out of
          the guide count above ({guides.length} stays the practical-lesson
          total) and gets guide-card styling without lesson metadata
          (no level, read time, concept or step counts). */}
      <section className="content-section" aria-labelledby="guides-reference-title">
        <SectionHeader
          id="guides-reference-title"
          title="Reference"
          description="Reference material to keep open while you read — not a practical lesson."
        />
        <div className="guide-list">
          <article className="guide-row">
            <div className="guide-row-copy">
              <h3>
                <Link to="/guides/glossary">Glossary</Link>
              </h3>
              <p className="guide-summary">
                Every QA Practice Lab term in plain language — what a scenario, a bug hunt, clean
                mode, a score or a verdict means — so exercise pages and defect reports stop
                reading like jargon.
              </p>
              <Meta>
                <span>Reference</span>
                <span>{glossaryTermCount} terms</span>
              </Meta>
            </div>
            <Icon name="chevron-right" size={16} />
          </article>
        </div>
      </section>
    </div>
  )
}
