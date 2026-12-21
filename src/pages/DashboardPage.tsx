import { Link } from 'react-router-dom'
import { learningTracks, getTrack } from '../data/tracks'
import { scenarios, getScenario } from '../data/scenarios'
import { guides } from '../data/guides'
import { glossaryTermCount } from '../data/glossary'
import {
  recommendedScenarioIds,
} from '../data/demo'
import { countScenariosByTrack, countScenariosByStatus } from '../lib/catalog'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { difficultyLabels, difficultyOrder, formatMinutes } from '../lib/labels'
import { PageHeader } from '../components/ui/PageHeader'
import { SectionHeader } from '../components/ui/PageChrome'
import { StatusTag } from '../components/ui/Tag'
import { Meta } from '../components/ui/Meta'
import { Icon } from '../components/ui/Icon'
import { NextStepPanel } from '../features/dashboard/NextStepPanel'
import { GlossaryList } from '../features/guides/GlossaryList'

/**
 * Hero lead for the learning value, not the catalogue inventory (homepage
 * pass 3). The honest counts follow as data-driven secondary detail.
 */
const LEARNING_VALUE =
  'Learn testing fundamentals, practise with realistic applications, and develop the skills to find and report software bugs.'

export function DashboardPage() {
  useDocumentTitle('Dashboard')

  const scenariosPerTrack = countScenariosByTrack(scenarios)
  const availability = countScenariosByStatus(scenarios)
  // "Ready now" per track — what a learner can actually open and start today
  // (status === 'ready'), distinct from "listed" (in the catalogue at all).
  const readyPerTrack = scenarios.reduce<Record<string, number>>((counts, scenario) => {
    if (scenario.status === 'ready') {
      counts[scenario.trackId] = (counts[scenario.trackId] ?? 0) + 1
    }
    return counts
  }, {})

  // Curriculum preview: an intentional beginner-first slice, not raw data
  // order. The catalogue order in src/data/tracks.ts is incidental (it mixes
  // difficulties and puts a beginner track last), and no track declares a
  // prerequisite, so the preview is stably sorted by difficulty and the
  // section copy states that the remaining tracks can be taken in any order.
  const featured = [...learningTracks]
    .sort(
      (a, b) =>
        difficultyOrder.indexOf(a.difficulty) - difficultyOrder.indexOf(b.difficulty),
    )
    .slice(0, 6)
  const recommended = recommendedScenarioIds.flatMap((id) => {
    const scenario = getScenario(id)
    return scenario ? [scenario] : []
  })

  return (
    <div className="stack">
      <PageHeader
        eyebrow="QA learning environment"
        title="Learn software testing by actually testing software."
        description={`${LEARNING_VALUE} ${learningTracks.length} learning tracks, ${availability.ready} exercises ready to practise now, and ${guides.length} practical guides. Start with the path below — every page is labelled with exactly what is usable today.`}
        actions={
          <div className="button-row">
            <Link className="button" to="/guides/guide-qa-foundations">
              Start the foundations guide
              <Icon name="book" size={16} />
            </Link>
            <Link className="button button-secondary" to="/scenarios">
              Browse exercises
              <Icon name="arrow-right" size={16} />
            </Link>
          </div>
        }
      />

      <section className="content-section" aria-labelledby="new-to-qa-title">
        <SectionHeader
          id="new-to-qa-title"
          title="New to QA? Start here"
          description="If you are new to testing, build the vocabulary before the first bug hunt — what testing means, what a defect and a failure are, and how severity differs from priority."
        />
        <div className="panel next-step-panel">
          <h3 className="next-step-title">What is QA, and how does this lab hunt bugs?</h3>
          <p className="panel-note">
            A bug is the gap between expected and actual behaviour; a failure is what you observe
            when that gap shows up. Read the foundations before hunting, or start the first bug hunt.
          </p>
          <div className="button-row">
            <Link className="button" to="/guides/guide-qa-foundations">
              Start the foundations guide
              <Icon name="book" size={16} />
            </Link>
            <Link className="button button-secondary" to="/scenarios/manual-cart-add-quantity">
              Start the first bug hunt
              <Icon name="bug" size={16} />
            </Link>
          </div>
          <p className="panel-note">
            Not sure what a term means? All {glossaryTermCount} lab terms are defined in the{' '}
            <Link to="/guides/glossary">glossary</Link>.
          </p>
        </div>
      </section>

      <NextStepPanel />

      <section className="content-section" aria-labelledby="how-the-lab-works-title">
        <SectionHeader
          id="how-the-lab-works-title"
          title="How the lab works"
          description="Not every activity is scored the same way: guides are reading, ordinary exercises are practice, and the report score out of 100, the verdict and discovery belong to bug hunts."
        />
        <ol className="mode-steps">
          <li>
            <span className="mode-step-number" aria-hidden="true">
              1
            </span>
            <span>
              <strong>Learn.</strong> {guides.length} short guides cover the vocabulary and the
              method — reading is not scored. The{' '}
              <Link to="/guides/guide-qa-foundations">foundations guide</Link> is the fastest way
              in.
            </span>
          </li>
          <li>
            <span className="mode-step-number" aria-hidden="true">
              2
            </span>
            <span>
              <strong>Practise.</strong> Ordinary exercises are practice: in clean mode the target
              behaves as specified — explore and observe, with no report to file — while lab drills
              check your answers server-side.{' '}
              <Link to="/scenarios">Pick from the {availability.ready} exercises ready today</Link>.
            </span>
          </li>
          <li>
            <span className="mode-step-number" aria-hidden="true">
              3
            </span>
            <span>
              <strong>Find and report bugs.</strong> Bug-hunt mode runs a deterministic practice app
              with one seeded defect for your session to find; hints are optional and never lower
              your score. When you file a defect report, it is scored against a verdict band — finding
              the defect is tracked separately as discovery.{' '}
              <Link to="/about#evaluation">See how scoring works</Link>.
            </span>
          </li>
        </ol>
      </section>

      <section className="content-section" aria-labelledby="curriculum-title">
        <SectionHeader
          id="curriculum-title"
          title="Curriculum"
          description="Beginner tracks first — start with Manual Testing, then take any track in any order. Each row shows how many exercises are ready now (startable today), how many are listed, and how many are planned."
          action={
            <Link className="text-link" to="/tracks">
              All {learningTracks.length} tracks
              <Icon name="arrow-right" size={16} />
            </Link>
          }
        />
        <ul className="track-row-list">
          {featured.map((track) => (
            <li key={track.id}>
              <Link className="track-row" to={`/tracks/${track.id}`}>
                <span className="track-icon" aria-hidden="true">
                  <Icon name={track.icon} size={20} />
                </span>
                <span className="track-row-copy">
                  <strong>{track.name}</strong>
                  <span className="track-row-tagline">{track.tagline}</span>
                </span>
                <span
                  className="track-row-meta"
                  title="Ready now: exercises you can open and start today. Listed: in the exercise catalogue, each with its own status. Planned: the full set this track covers as it is built."
                >
                  {difficultyLabels[track.difficulty]}
                  <span className="meta-sep" aria-hidden="true">
                    ·
                  </span>
                  {readyPerTrack[track.id] ?? 0} ready now
                  <span className="meta-sep" aria-hidden="true">
                    ·
                  </span>
                  {scenariosPerTrack[track.id] ?? 0} listed
                  <span className="meta-sep" aria-hidden="true">
                    ·
                  </span>
                  {track.plannedExerciseCount} planned
                </span>
                <Icon name="chevron-right" size={16} />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="content-section" aria-labelledby="catalogue-title">
        <SectionHeader
          id="catalogue-title"
          title="Exercise catalogue"
          description="Every catalogued exercise — search, filter and check each one's real status."
          action={
            <Link className="text-link" to="/scenarios">
              Open the catalogue
              <Icon name="arrow-right" size={16} />
            </Link>
          }
        />
        <p className="catalogue-counts">
          {scenarios.length} exercises
          <span className="meta-sep" aria-hidden="true">
            ·
          </span>
          {availability.ready} ready to run
          <span className="meta-sep" aria-hidden="true">
            ·
          </span>
          {learningTracks.length} tracks
          <span className="meta-sep" aria-hidden="true">
            ·
          </span>
          {guides.length} guides
        </p>
        <ul className="scenario-row-list" data-density="compact">
          {recommended.map((scenario) => {
            const track = getTrack(scenario.trackId)

            return (
              <li key={scenario.id}>
                <Link className="scenario-row" to={`/scenarios/${scenario.id}`}>
                  <span className="scenario-row-copy">
                    <strong>{scenario.title}</strong>
                    <Meta>
                      <span>{track?.name ?? scenario.trackId}</span>
                      <span>{difficultyLabels[scenario.difficulty]}</span>
                      <span>{formatMinutes(scenario.estimatedMinutes)}</span>
                    </Meta>
                  </span>
                  <StatusTag status={scenario.status} />
                </Link>
              </li>
            )
          })}
        </ul>
      </section>

      <section className="content-section" aria-labelledby="key-terms-title">
        <SectionHeader
          id="key-terms-title"
          title="Key terms"
          description={`${glossaryTermCount} lab terms in plain language — the words every exercise page assumes you know. Read them before your first hunt, or keep them open while you write a report.`}
          action={
            <Link className="text-link" to="/guides/glossary">
              Open the full glossary
              <Icon name="arrow-right" size={16} />
            </Link>
          }
        />
        <GlossaryList compact />
      </section>
    </div>
  )
}
