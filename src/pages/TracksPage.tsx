import { Link } from 'react-router-dom'
import { learningTracks } from '../data/tracks'
import { scenarios } from '../data/scenarios'
import { countScenariosByTrack, countScenariosByStatus } from '../lib/catalog'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { PageHeader } from '../components/ui/PageHeader'
import { Breadcrumbs } from '../components/ui/PageChrome'
import { Callout } from '../components/ui/Callout'
import { TrackCard } from '../features/tracks/TrackCard'

export function TracksPage() {
  useDocumentTitle('Learning tracks')

  const counts = countScenariosByTrack(scenarios)
  const availability = countScenariosByStatus(scenarios)
  const totalPlanned = learningTracks.reduce(
    (sum, track) => sum + track.plannedExerciseCount,
    0,
  )

  return (
    <div className="stack">
      <Breadcrumbs items={[{ label: 'Dashboard', to: '/' }, { label: 'Learning tracks' }]} />

      <PageHeader
        eyebrow="Curriculum"
        title="Learning tracks"
        description="Twelve testing disciplines with objectives, a getting-started path, and a representative set of scenarios. Pick a track to see how it is structured."
      />

      <p className="tracks-note">
        {totalPlanned} exercises are mapped across the twelve tracks. Availability is labelled on
        every page — {availability.ready} of the {scenarios.length} catalogued scenarios are
        runnable today.
      </p>

      {/* HU-006: the cards mix planned placeholders with runnable entries, and
          the level meter grades the track — not every exercise inside it. Both
          readings need saying once, before the grid. */}
      <Callout tone="info" title="How to read these cards" icon="search">
        <strong>Planned</strong> counts every exercise mapped to the track, including placeholders
        that are not runnable yet. <strong>Listed</strong> counts the scenarios you can actually
        open today — a lower listed count is the normal build-out state, not a broken track. The
        level meter grades the <strong>track</strong> as a whole; individual exercises carry their
        own difficulty, so a track can contain easier and harder work than its meter suggests.{' '}
        <Link to="/scenarios">Every exercise's status is in the catalogue</Link>.
      </Callout>

      <h2 className="sr-only">Learning tracks</h2>
      <div className="track-grid">
        {learningTracks.map((track) => (
          <TrackCard
            key={track.id}
            track={track}
            listedScenarios={counts[track.id] ?? 0}
          />
        ))}
      </div>
    </div>
  )
}
