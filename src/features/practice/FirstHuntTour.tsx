// "Step 0" of the first-hunt path (new-user journey audit C2, improvement
// rank 2). Renders the beginner orientation that runs before the first bug
// hunt: read the expected behaviour in clean mode, start the bug hunt, then
// investigate and file the report.

import { SectionHeader } from '../../components/ui/PageChrome'
import { Icon } from '../../components/ui/Icon'

export function FirstHuntTour() {
  return (
    <section className="content-section" aria-labelledby="scenario-step-0-title">
      <SectionHeader
        id="scenario-step-0-title"
        title="Step 0 — before the hunt"
        description="The first hunt in this lab has a shape: confirm the expected behaviour in clean mode, start the bug hunt, then investigate and report."
      />
      <ol className="check-list">
        <li>
          <span className="check-list-icon" aria-hidden="true">
            <Icon name="check" size={16} />
          </span>
          <span>
            <strong>Read the expected behaviour in clean mode.</strong>{' '}
            Clean mode is the fiction running correctly — the baseline your defect distorts. Read
            the scenario overview above and confirm what should happen before hunting.
          </span>
        </li>
        <li>
          <span className="check-list-icon" aria-hidden="true">
            <Icon name="check" size={16} />
          </span>
          <span>
            <strong>Start the bug hunt.</strong> Use the Start control in the bug-hunt panel on
            this page; the seeded defect is applied server-side and the solution stays locked until
            a report or an explicit give-up is submitted.
          </span>
        </li>
        <li>
          <span className="check-list-icon" aria-hidden="true">
            <Icon name="check" size={16} />
          </span>
          <span>
            <strong>Investigate and file the report.</strong> Work the hint ladder, gather
            reproducible evidence, and submit the nine-field report; report quality and finding the
            defect are scored separately.
          </span>
        </li>
      </ol>
    </section>
  )
}
