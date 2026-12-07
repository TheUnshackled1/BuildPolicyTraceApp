export type Policy = {
  id: string; title: string; category: string; scope: string; effective: string
  status: string; summary: string; ruleKey?: string; ruleValue?: number; supersedes?: string
}
export type ReviewStatus = 'none' | 'pending' | 'confirmed' | 'verification' | 'dismissed'
export type AuditEvent = { id: string; ts: string; type: string; desc: string; actor: string }
export type Decision = 'confirmed' | 'verification' | 'dismissed'
export type Conflict = { key: string; scope: string; items: Policy[] }

export const DISCLAIMER =
  'Academic demonstration only. All policies are fictional. Rule-based functionality does not constitute production AI, verified university policy, or secure authentication.'

export const SEED: Policy[] = [
  { id: 'DOC-ATT-22', title: 'Student Attendance Policy', category: 'Attendance', scope: 'Undergraduate', effective: '2022-08-15', status: 'Active', ruleKey: 'minimum_attendance', ruleValue: 80, summary: 'Fictional provision: students must attend at least 80% of scheduled class sessions to remain eligible for course credit.' },
  { id: 'DOC-ATT-26', title: 'Revised Student Attendance Policy', category: 'Attendance', scope: 'Undergraduate', effective: '2026-01-12', status: 'Pending Review', ruleKey: 'minimum_attendance', ruleValue: 85, supersedes: 'DOC-ATT-22', summary: 'Fictional provision: students must attend at least 85% of scheduled class sessions to remain eligible for course credit.' },
  { id: 'DOC-SCH-24', title: 'Merit Scholarship Eligibility Guidelines', category: 'Scholarship', scope: 'Undergraduate', effective: '2024-06-01', status: 'Active', ruleKey: 'minimum_gpa', ruleValue: 3.5, summary: 'Fictional provision: merit scholarship applicants must maintain a cumulative GPA of at least 3.5 and enroll full-time.' },
  { id: 'DOC-ENR-25', title: 'Course Enrollment and Registration Procedures', category: 'Enrollment', scope: 'Undergraduate', effective: '2025-03-03', status: 'Active', ruleKey: 'add_drop_days', ruleValue: 10, summary: 'Fictional provision: students may add or drop courses within 10 calendar days of the start of term.' },
  { id: 'DOC-ACD-23', title: 'Academic Integrity Standards', category: 'Academic Conduct', scope: 'All Students', effective: '2023-09-01', status: 'Active', summary: 'Fictional provision: all submitted work must be original and properly attributed to its sources.' },
]

const isSuperseded = (p: Policy) => p.status === 'Demo Superseded'

export function findConflicts(policies: Policy[]): Conflict[] {
  const groups = new Map<string, Policy[]>()
  for (const p of policies) {
    if (!p.ruleKey || p.ruleValue === undefined || isSuperseded(p)) continue
    const k = `${p.ruleKey}|${p.scope.toLowerCase()}`
    groups.set(k, [...(groups.get(k) ?? []), p])
  }
  const out: Conflict[] = []
  groups.forEach((items, k) => {
    if (new Set(items.map((i) => i.ruleValue)).size > 1)
      out.push({ key: k.split('|')[0], scope: items[0].scope, items: [...items].sort((a, b) => a.effective.localeCompare(b.effective)) })
  })
  return out
}

export const groupCount = (policies: Policy[]) =>
  new Set(policies.filter((p) => p.ruleKey).map((p) => `${p.ruleKey}|${p.scope.toLowerCase()}`)).size

export function searchPolicies(policies: Policy[], q: string) {
  const s = q.trim().toLowerCase()
  if (!s) return policies
  return policies.filter((p) => [p.title, p.id, p.category].some((f) => f.toLowerCase().includes(s)))
}

export function validatePolicy(p: Policy, existing: Policy[], editing: boolean) {
  const errors: Record<string, string> = {}
  for (const f of ['id', 'title', 'category', 'scope', 'effective', 'summary'] as const)
    if (!String(p[f] ?? '').trim()) errors[f] = 'Required'
  if (!editing && p.id.trim() && existing.some((e) => e.id.toLowerCase() === p.id.trim().toLowerCase()))
    errors.id = 'Document identifier already exists'
  const hasKey = !!p.ruleKey?.trim(), hasVal = p.ruleValue !== undefined && !Number.isNaN(p.ruleValue)
  if (hasKey !== hasVal) errors.ruleKey = 'Provide both rule key and rule value, or neither'
  return errors
}

export function applyDecision(policies: Policy[], d: Decision): Policy[] {
  if (d === 'confirmed')
    return policies.map((p) => {
      const winner = policies.find((w) => w.supersedes === p.id && !isSuperseded(w))
      if (winner) return { ...p, status: 'Demo Superseded' }
      if (p.supersedes && policies.some((t) => t.id === p.supersedes)) return { ...p, status: 'Demo Verified Active' }
      return p
    })
  if (d === 'verification')
    return policies.map((p) => (p.supersedes && p.status === 'Pending Review' ? { ...p, status: 'Needs Further Verification' } : p))
  return policies
}

export type Answer = { kind: 'review' | 'match' | 'none'; topic: string; items: Policy[]; text: string }
const TOPICS: [string, string[]][] = [
  ['Attendance', ['attend', 'absen', 'class session']],
  ['Scholarship', ['scholar', 'gpa', 'merit']],
  ['Enrollment', ['enroll', 'regist', 'add/drop', 'drop']],
]
export function answerQuestion(policies: Policy[], q: string): Answer {
  const s = q.toLowerCase()
  const topic = TOPICS.find(([, kws]) => kws.some((k) => s.includes(k)))?.[0]
  if (!topic) return { kind: 'none', topic: '', items: [], text: 'No matching fictional source was found. Try asking about attendance, scholarships, or enrollment.' }
  const inTopic = policies.filter((p) => p.category.toLowerCase() === topic.toLowerCase() && !isSuperseded(p))
  const conflict = findConflicts(inTopic)[0]
  if (conflict)
    return { kind: 'review', topic, items: conflict.items, text: 'Conflicting fictional provisions were found. An administrator has not confirmed which one applies.' }
  if (!inTopic.length) return { kind: 'none', topic, items: [], text: 'No active fictional source was found for this topic.' }
  const best = [...inTopic].sort((a, b) => b.effective.localeCompare(a.effective))[0]
  return { kind: 'match', topic, items: [best], text: best.summary }
}

export function toCsv(events: AuditEvent[]) {
  const esc = (v: string) => `"${v.replace(/"/g, '""')}"`
  return ['Timestamp,Action Type,Description,Actor', ...events.map((e) => [e.ts, e.type, e.desc, e.actor].map(esc).join(','))].join('\n')
}

export type TestResult = { name: string; pass: boolean; detail: string }
export function runTests(): TestResult[] {
  const seed = () => SEED.map((p) => ({ ...p }))
  const t = (name: string, fn: () => string | true): TestResult => {
    try { const r = fn(); return r === true ? { name, pass: true, detail: 'Check passed.' } : { name, pass: false, detail: r } }
    catch (e) { return { name, pass: false, detail: `Exception: ${(e as Error).message}` } }
  }
  const dec = (d: Decision) => applyDecision(seed(), d)
  return [
    t('Repository holds five unique fictional records', () => {
      const s = seed()
      return s.length === 5 && new Set(s.map((p) => p.id)).size === 5 && s.every((p) => Object.keys(validatePolicy(p, s, true)).length === 0) || `Seed integrity failed (${s.length} records).`
    }),
    t('Search matches title, identifier, and category', () => {
      const s = seed()
      return searchPolicies(s, 'DOC-ATT-26').length === 1 && searchPolicies(s, 'merit').length === 1 && searchPolicies(s, 'enrollment').length === 1 || 'Search returned unexpected counts.'
    }),
    t('Duplicate document identifiers are rejected', () => {
      const s = seed()
      return !!validatePolicy({ ...s[0] }, s, false).id || 'Duplicate DOC-ATT-22 was accepted.'
    }),
    t('80% vs 85% attendance discrepancy is detected', () => {
      const c = findConflicts(seed())
      const v = c[0]?.items.map((i) => i.ruleValue).join('/')
      return c.length === 1 && c[0].key === 'minimum_attendance' && v === '80/85' || `Expected one attendance conflict 80/85, got ${c.length} (${v ?? 'none'}).`
    }),
    t('Q&A before review shows REVIEW NEEDED with both citations', () => {
      const a = answerQuestion(seed(), 'What is the minimum attendance requirement?')
      const ids = a.items.map((i) => i.id).sort().join()
      return a.kind === 'review' && ids === 'DOC-ATT-22,DOC-ATT-26' || `Got ${a.kind} citing ${ids}.`
    }),
    t('Confirming supersession updates policy statuses', () => {
      const r = dec('confirmed')
      return r.find((p) => p.id === 'DOC-ATT-26')?.status === 'Demo Verified Active' && r.find((p) => p.id === 'DOC-ATT-22')?.status === 'Demo Superseded' || 'Statuses were not updated as expected.'
    }),
    t('Q&A after review shows DEMO SOURCE MATCH citing DOC-ATT-26', () => {
      const a = answerQuestion(dec('confirmed'), 'What is the minimum attendance requirement?')
      return a.kind === 'match' && a.items[0].id === 'DOC-ATT-26' && a.items[0].ruleValue === 85 || `Got ${a.kind} citing ${a.items.map((i) => i.id).join()}.`
    }),
  ]
}
