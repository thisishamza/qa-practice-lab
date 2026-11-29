// Glossary for the QA Practice Lab — plain-language definitions for the
// vocabulary used across tracks, scenarios, hunts and the report flow. Part of
// the beginner on-ramp (new-user journey audit C2): the first-hunt
// recommendation assumes a mental model, so the terms need their own surface.

export interface GlossaryTerm {
  term: string
  /** One-line plain-language label. */
  short: string
  /** Longer explanation for the on-ramp. */
  explanation: string
  /** Learner vocabulary keywords so the term is findable in site search. */
  keywords: string[]
}

export const GLOSSARY_TERMS: readonly GlossaryTerm[] = [
  {
    term: 'Scenario',
    short: 'One exercise with expected and actual behaviour.',
    explanation:
      'A catalogued scenario is a named practice exercise: what the fictional app should do, what a tester should look for, and how the outcome is judged.',
    keywords: ['qa', 'exercise', 'practice', 'app', 'product', 'check', 'test'],
  },
  {
    term: 'Track',
    short: 'A discipline that groups scenarios and guides.',
    explanation:
      'A learning track is a discipline such as Manual Testing, API Testing or Security Testing. It groups related scenarios, guides and labs.',
    keywords: ['discipline', 'category', 'learning', 'track', 'qa', 'training'],
  },
  {
    term: 'Hunt',
    short: 'A deliberate search for a defect.',
    explanation:
      'A bug hunt is a time-boxed investigation for a defect, usually against a clean baseline with one seeded defect to find.',
    keywords: ['bug', 'hunt', 'qa', 'testing', 'defect', 'find', 'beginner', 'practice'],
  },
  {
    term: 'Clean mode',
    short: 'The baseline run: no seeded defect.',
    explanation:
      'Clean mode is a run of the fictional app with no seeded defect, so the learner can observe correct behaviour before hunting.',
    keywords: ['clean', 'baseline', 'qa', 'testing', 'expected', 'correct', 'beginner'],
  },
  {
    term: 'Bug-hunt mode',
    short: 'The run with the seeded defect, locked until earned.',
    explanation:
      'Bug-hunt mode puts the same session against a seeded defect; the solution stays locked until a report is submitted or an explicit give-up is confirmed.',
    keywords: ['bug', 'hunt', 'seeded', 'defect', 'qa', 'testing', 'beginner', 'practice'],
  },
  {
    term: 'Report',
    short: 'The structured bug report that feeds scoring.',
    explanation:
      'A bug report has nine labelled fields (title, environment, preconditions, steps, expected, actual, severity, priority, reproducibility) and is scored on quality and on finding the defect separately.',
    keywords: ['bug', 'report', 'qa', 'testing', 'defect', 'file', 'find', 'beginner'],
  },
  {
    term: 'Severity',
    short: 'How serious the impact is on its own.',
    explanation:
      'Severity is the weight of the impact by itself: how many users are affected, how critical the function, how visible the breakage.',
    keywords: ['severity', 'impact', 'bug', 'defect', 'report', 'priority', 'beginner'],
  },
  {
    term: 'Priority',
    short: 'What to fix first and in what order.',
    explanation:
      'Priority is what to fix first and in what order: urgency, risk, effort and dependencies. Severity is how bad the impact is; priority is what to do about it.',
    keywords: ['priority', 'severity', 'bug', 'defect', 'report', 'fix', 'beginner'],
  },
  {
    term: 'Hint',
    short: 'Progressive help inside a hunt.',
    explanation:
      'A hint ladder offers increasing levels of guidance; hints never lower a score and never unlock the solution.',
    keywords: ['hint', 'qa', 'testing', 'help', 'guide', 'beginner', 'practice'],
  },
  {
    term: 'Reveal',
    short: 'The solution, unlocked after a report or give-up.',
    explanation:
      'The reveal shows the seeded defect and the reasoning after a report is submitted or an explicit give-up is confirmed.',
    keywords: ['reveal', 'solution', 'qa', 'testing', 'answer', 'defect', 'beginner', 'practice'],
  },
  {
    term: 'Score',
    short: 'A report-quality score out of 100.',
    explanation:
      'The deterministic evaluator returns a score out of 100; report quality and defect discovery are separate signals.',
    keywords: ['score', 'qa', 'testing', 'result', 'evaluation', 'report', 'find', 'beginner'],
  },
  {
    term: 'Verdict',
    short: 'The quality band applied to a score.',
    explanation:
      'A verdict is the outcome band (for example solid, partial, insufficient) derived from the deterministic checks.',
    keywords: ['verdict', 'score', 'qa', 'testing', 'evaluation', 'result', 'report'],
  },
]

/** Look up one glossary term by exact name (case-insensitive). */
export function getGlossaryTerm(term: string): GlossaryTerm | undefined {
  const needle = term.trim().toLowerCase()
  return GLOSSARY_TERMS.find((entry) => entry.term.toLowerCase() === needle)
}

/** The number of glossary terms shipped. */
export const glossaryTermCount = GLOSSARY_TERMS.length
