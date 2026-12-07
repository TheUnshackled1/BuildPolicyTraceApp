import { useEffect, useMemo, useState, type ReactNode } from 'react'
import {
  SEED, DISCLAIMER, findConflicts, groupCount, searchPolicies, validatePolicy, applyDecision,
  answerQuestion, toCsv, runTests,
  type Policy, type ReviewStatus, type AuditEvent, type Decision, type Answer, type TestResult,
} from './logic'

type Role = 'Administrator' | 'Reviewer' | 'Student Viewer'
type Saved = { policies: Policy[]; review: ReviewStatus; events: AuditEvent[]; role: Role }
const KEY = 'policytrace.demo.v1'
const NAV = ['Dashboard', 'Policy Repository', 'Consistency Checks', 'Supersession Tracking', 'Source-Cited Q&A', 'Human Review', 'Audit & Analytics', 'Module Testing'] as const
type Page = (typeof NAV)[number]

const mkEvent = (type: string, desc: string, actor: string): AuditEvent => ({
  id: crypto.randomUUID(), ts: new Date().toISOString(), type, desc, actor,
})
const initial = (): Saved => ({
  policies: SEED.map((p) => ({ ...p })), review: 'pending', role: 'Administrator',
  events: [mkEvent('System', 'Fictional demonstration data loaded (5 records).', 'System')],
})
const load = (): Saved => {
  try { const r = localStorage.getItem(KEY); if (r) return JSON.parse(r) } catch { /* ignore */ }
  return initial()
}
const actorOf = (r: Role) => (r === 'Administrator' ? 'Administrator (demo)' : `${r} (demo)`)

const statusStyle = (s: string) =>
  s.includes('Verified') ? 'bg-green-100 text-green-800' : s.includes('Superseded') ? 'bg-gray-200 text-gray-700'
  : s.includes('Pending') || s.includes('Needs') ? 'bg-amber-100 text-amber-800' : 'bg-emerald-50 text-emerald-700'
const Badge = ({ s }: { s: string }) => <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${statusStyle(s)}`}>{s}</span>
const Card = ({ children, className = '' }: { children: ReactNode; className?: string }) =>
  <div className={`rounded-2xl border border-gray-200 bg-white p-6 shadow-sm ${className}`}>{children}</div>
const Btn = ({ kind = 'primary', ...p }: React.ButtonHTMLAttributes<HTMLButtonElement> & { kind?: 'primary' | 'ghost' | 'danger' | 'amber' }) => (
  <button {...p} className={`rounded-xl px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${
    kind === 'primary' ? 'bg-green-700 text-white hover:bg-green-800' : kind === 'danger' ? 'bg-red-600 text-white hover:bg-red-700'
    : kind === 'amber' ? 'bg-amber-500 text-white hover:bg-amber-600' : 'border border-gray-300 bg-white text-gray-700 hover:bg-gray-50'} ${p.className ?? ''}`} />
)
const Title = ({ t, sub }: { t: string; sub: string }) => (
  <div className="mb-6"><h1 className="text-2xl font-bold text-gray-900">{t}</h1><p className="mt-1 text-sm text-gray-500">{sub}</p></div>
)
const fmt = (ts: string) => new Date(ts).toLocaleString()

export default function App() {
  const [st, setSt] = useState<Saved>(load)
  const [page, setPage] = useState<Page>(() => (NAV.find((n) => n === decodeURIComponent(location.hash.slice(1))) ?? 'Dashboard'))
  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(st)) }, [st])
  useEffect(() => { location.hash = encodeURIComponent(page) }, [page])

  const { policies, review, events, role } = st
  const actor = actorOf(role)
  const conflicts = useMemo(() => findConflicts(policies), [policies])
  const log = (type: string, desc: string) => (e: AuditEvent[]) => [mkEvent(type, desc, actor), ...e]

  const savePolicy = (p: Policy, editing: boolean) =>
    setSt((s) => ({
      ...s,
      policies: editing ? s.policies.map((x) => (x.id === p.id ? { ...x, ...p, status: x.status } : x)) : [...s.policies, { ...p, status: 'Active' }],
      events: log(editing ? 'Policy Edited' : 'Policy Added', `${p.id} — ${p.title}`)(s.events),
    }))
  const runCheck = () => {
    const c = findConflicts(policies)
    setSt((s) => ({
      ...s,
      review: c.length && s.review === 'none' ? 'pending' : s.review,
      events: log('Consistency Check', c.length ? `Detected ${c.length} discrepancy: ${c[0].items.map((i) => `${i.id} (${i.ruleValue})`).join(' vs ')}.` : 'No discrepancies detected.')(s.events),
    }))
  }
  const decide = (d: Decision) => {
    if (role !== 'Administrator') return
    const label = { confirmed: 'Confirm Supersession', verification: 'Needs Further Verification', dismissed: 'Dismiss Flag' }[d]
    setSt((s) => ({
      ...s, review: d, policies: applyDecision(s.policies, d),
      events: log('Review Decision', `${label}: DOC-ATT-26 vs DOC-ATT-22.`)(s.events),
    }))
  }
  const logQa = (q: string, a: Answer) => setSt((s) => ({ ...s, events: log('Q&A Query', `"${q}" → ${a.kind === 'review' ? 'REVIEW NEEDED' : a.kind === 'match' ? 'DEMO SOURCE MATCH (' + a.items[0].id + ')' : 'no match'}`)(s.events) }))
  const reset = () => { localStorage.removeItem(KEY); const i = initial(); setSt({ ...i, role, events: [mkEvent('Reset', 'Fictional demonstration data reset to original five records.', actor), ...i.events] }) }
  const exportCsv = () => {
    const url = URL.createObjectURL(new Blob([toCsv(events)], { type: 'text/csv' }))
    const a = Object.assign(document.createElement('a'), { href: url, download: 'policytrace-audit-log.csv' })
    a.click(); URL.revokeObjectURL(url)
    setSt((s) => ({ ...s, events: log('Export', `Exported ${s.events.length} events to CSV.`)(s.events) }))
  }

  const pendingFlag = review === 'pending' || review === 'verification'
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="fixed inset-x-0 top-0 z-20 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-green-700 font-bold text-white">P</div>
          <div><div className="text-lg font-bold leading-tight text-green-800">PolicyTrace</div><div className="text-xs text-gray-500">Fictional policy consistency demo</div></div>
        </div>
        <label className="flex items-center gap-2 text-xs text-gray-500">
          <span>Role <em>(UI simulation, not security)</em></span>
          <select value={role} onChange={(e) => setSt((s) => ({ ...s, role: e.target.value as Role, events: [mkEvent('Role Change', `Simulated role set to ${e.target.value}.`, actorOf(e.target.value as Role)), ...s.events] }))}
            className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-800">
            <option>Administrator</option><option>Reviewer</option><option>Student Viewer</option>
          </select>
        </label>
      </header>
      <aside className="fixed bottom-0 left-0 top-16 z-10 flex w-64 flex-col border-r border-gray-200 bg-white">
        <nav className="flex-1 space-y-1 p-3">
          {NAV.map((n) => (
            <button key={n} onClick={() => setPage(n)} className={`flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-left text-sm font-medium ${page === n ? 'bg-green-700 text-white' : 'text-gray-700 hover:bg-green-50'}`}>
              {n}{n === 'Human Review' && pendingFlag && <span className="h-2 w-2 rounded-full bg-amber-400" />}
            </button>
          ))}
        </nav>
        <p className="border-t border-gray-100 p-4 text-[11px] leading-snug text-gray-500">{DISCLAIMER}</p>
      </aside>
      <main className="ml-64 px-8 pb-10 pt-24">
        {page === 'Dashboard' && <Dashboard {...{ policies, review, events, conflicts: conflicts.length, go: setPage }} />}
        {page === 'Policy Repository' && <Repository {...{ policies, onSave: savePolicy }} />}
        {page === 'Consistency Checks' && <Consistency {...{ policies, review, onRun: runCheck, go: setPage }} />}
        {page === 'Supersession Tracking' && <Supersession {...{ policies, review }} />}
        {page === 'Source-Cited Q&A' && <QA {...{ policies, logQa, go: setPage }} />}
        {page === 'Human Review' && <Review {...{ policies, review, role, decide }} />}
        {page === 'Audit & Analytics' && <Audit {...{ policies, events, exportCsv }} />}
        {page === 'Module Testing' && <Testing reset={reset} />}
        <p className="mt-10 border-t border-gray-200 pt-4 text-xs text-gray-500">{DISCLAIMER}</p>
      </main>
    </div>
  )
}

function Dashboard({ policies, review, events, conflicts, go }: { policies: Policy[]; review: ReviewStatus; events: AuditEvent[]; conflicts: number; go: (p: Page) => void }) {
  const stats = [
    ['Total Policies', policies.length], ['Active Policies', policies.filter((p) => p.status.includes('Active')).length],
    ['Pending Reviews', review === 'pending' || review === 'verification' ? 1 : 0], ['Open Discrepancies', conflicts],
    ['Superseded', policies.filter((p) => p.status.includes('Superseded')).length], ['Audit Events', events.length],
  ]
  return (
    <>
      <Title t="Dashboard" sub="Overview of fictional policy records and review state." />
      <div className="mb-6 grid grid-cols-3 gap-4 xl:grid-cols-6">
        {stats.map(([l, v]) => <Card key={l} className="!p-4"><div className="text-3xl font-bold text-green-700">{v}</div><div className="mt-1 text-xs text-gray-500">{l}</div></Card>)}
      </div>
      {conflicts > 0 && review !== 'dismissed' && (
        <div className="mb-6 flex items-center justify-between rounded-2xl border border-amber-300 bg-amber-50 p-5">
          <div><div className="font-semibold text-amber-900">Review needed: attendance discrepancy</div>
            <div className="text-sm text-amber-800">DOC-ATT-22 (80%) and DOC-ATT-26 (85%) have not been reconciled by an administrator.</div></div>
          <Btn kind="amber" onClick={() => go('Human Review')}>Open Review</Btn>
        </div>
      )}
      <Card>
        <div className="mb-4 flex items-center justify-between"><h2 className="font-semibold">Policy Records</h2><Btn onClick={() => go('Policy Repository')}>Manage Policies</Btn></div>
        <PolicyTable policies={policies} />
      </Card>
    </>
  )
}

function PolicyTable({ policies, onRow }: { policies: Policy[]; onRow?: (p: Policy) => void }) {
  return (
    <table className="w-full text-left text-sm">
      <thead><tr className="border-b text-xs uppercase text-gray-500"><th className="py-2">Identifier</th><th>Title</th><th>Category</th><th>Effective</th><th>Status</th></tr></thead>
      <tbody>{policies.map((p) => (
        <tr key={p.id} onClick={() => onRow?.(p)} className={`border-b border-gray-100 ${onRow ? 'cursor-pointer hover:bg-green-50' : ''}`}>
          <td className="py-3 font-mono text-xs font-semibold text-green-800">{p.id}</td><td>{p.title}</td><td>{p.category}</td><td>{p.effective}</td><td><Badge s={p.status} /></td>
        </tr>))}
        {!policies.length && <tr><td colSpan={5} className="py-6 text-center text-gray-500">No matching policies.</td></tr>}
      </tbody>
    </table>
  )
}

const blank: Policy = { id: '', title: '', category: '', scope: 'Undergraduate', effective: '', status: 'Active', summary: '' }
function Repository({ policies, onSave }: { policies: Policy[]; onSave: (p: Policy, editing: boolean) => void }) {
  const [q, setQ] = useState('')
  const [sel, setSel] = useState<Policy | null>(null)
  const [form, setForm] = useState<{ p: Policy; editing: boolean; ruleVal: string } | null>(null)
  const [errs, setErrs] = useState<Record<string, string>>({})
  const shown = searchPolicies(policies, q)
  const cur = sel && policies.find((p) => p.id === sel.id)
  const submit = () => {
    if (!form) return
    const p = { ...form.p, id: form.p.id.trim(), ruleKey: form.p.ruleKey?.trim() || undefined, ruleValue: form.ruleVal.trim() === '' ? undefined : Number(form.ruleVal) }
    const e = validatePolicy(p, policies, form.editing)
    setErrs(e)
    if (Object.keys(e).length) return
    onSave(p, form.editing); setForm(null)
  }
  const field = (k: keyof Policy, label: string, type = 'text', disabled = false) => (
    <label className="block text-sm"><span className="font-medium text-gray-700">{label}</span>
      <input type={type} disabled={disabled} value={(form!.p[k] as string) ?? ''} onChange={(e) => setForm({ ...form!, p: { ...form!.p, [k]: e.target.value } })}
        className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 disabled:bg-gray-100" />
      {errs[k] && <span className="text-xs text-red-600">{errs[k]}</span>}</label>
  )
  return (
    <>
      <Title t="Policy Repository" sub="Add, edit, search, and inspect fictional policy records." />
      <Card>
        <div className="mb-4 flex gap-3">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by title, identifier, or category" className="flex-1 rounded-xl border border-gray-300 px-4 py-2 text-sm" />
          <Btn onClick={() => { setErrs({}); setForm({ p: blank, editing: false, ruleVal: '' }) }}>Add Policy</Btn>
        </div>
        <PolicyTable policies={shown} onRow={setSel} />
      </Card>
      {cur && (
        <Card className="mt-6">
          <div className="flex items-start justify-between">
            <div><div className="font-mono text-xs font-semibold text-green-800">{cur.id}</div><h2 className="text-lg font-bold">{cur.title}</h2></div>
            <div className="flex gap-2"><Btn kind="ghost" onClick={() => { setErrs({}); setForm({ p: cur, editing: true, ruleVal: cur.ruleValue?.toString() ?? '' }) }}>Edit</Btn><Btn kind="ghost" onClick={() => setSel(null)}>Close</Btn></div>
          </div>
          <dl className="mt-4 grid grid-cols-4 gap-4 text-sm">
            {[['Category', cur.category], ['Scope', cur.scope], ['Effective', cur.effective], ['Status', cur.status], ['Rule', cur.ruleKey ? `${cur.ruleKey} = ${cur.ruleValue}` : 'None'], ['Supersedes', cur.supersedes ?? 'None']].map(([a, b]) => <div key={a}><dt className="text-xs text-gray-500">{a}</dt><dd className="font-medium">{b}</dd></div>)}
          </dl>
          <p className="mt-4 rounded-xl bg-gray-50 p-4 text-sm text-gray-700">{cur.summary}</p>
        </Card>
      )}
      {form && (
        <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/40 p-4">
          <div className="max-h-[90vh] w-full max-w-xl space-y-3 overflow-auto rounded-2xl bg-white p-6">
            <h2 className="text-lg font-bold">{form.editing ? 'Edit Policy' : 'Add Fictional Policy'}</h2>
            <div className="grid grid-cols-2 gap-3">
              {field('id', 'Document identifier *', 'text', form.editing)}{field('title', 'Title *')}
              {field('category', 'Category *')}{field('scope', 'Scope *')}{field('effective', 'Effective date *', 'date')}
              <div />{field('ruleKey', 'Rule key (e.g. minimum_attendance)')}
              <label className="block text-sm"><span className="font-medium text-gray-700">Rule value (number)</span>
                <input type="number" step="any" value={form.ruleVal} onChange={(e) => setForm({ ...form, ruleVal: e.target.value })} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2" /></label>
            </div>
            <label className="block text-sm"><span className="font-medium text-gray-700">Summary *</span>
              <textarea rows={3} value={form.p.summary} onChange={(e) => setForm({ ...form, p: { ...form.p, summary: e.target.value } })} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2" />
              {errs.summary && <span className="text-xs text-red-600">{errs.summary}</span>}</label>
            <div className="flex justify-end gap-2"><Btn kind="ghost" onClick={() => setForm(null)}>Cancel</Btn><Btn onClick={submit}>Save Policy</Btn></div>
          </div>
        </div>
      )}
    </>
  )
}

function Consistency({ policies, review, onRun, go }: { policies: Policy[]; review: ReviewStatus; onRun: () => void; go: (p: Page) => void }) {
  const [ran, setRan] = useState(false)
  const conflicts = findConflicts(policies)
  return (
    <>
      <Title t="Consistency Checks" sub="Deterministic comparison of policies sharing a rule topic and scope." />
      <Card className="mb-6">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-600">Compares rule values across non-superseded policies grouped by rule key and scope ({groupCount(policies)} groups, {policies.length} policies).</div>
          <Btn onClick={() => { onRun(); setRan(true) }}>Run Comparison Check</Btn>
        </div>
      </Card>
      {!ran ? <Card className="text-center text-sm text-gray-500">Click “Run Comparison Check” to compare policies.</Card>
      : conflicts.length === 0 ? <div className="rounded-2xl border border-green-300 bg-green-50 p-5 text-green-900">No discrepancies detected among active policies.</div>
      : conflicts.map((c) => (
        <div key={c.key + c.scope} className="rounded-2xl border border-amber-300 bg-amber-50 p-6">
          <div className="mb-3 flex items-center justify-between"><h2 className="font-bold text-amber-900">Discrepancy detected: {c.key.replace(/_/g, ' ')} ({c.scope})</h2>
            <span className="rounded-full bg-amber-200 px-3 py-1 text-xs font-bold text-amber-900">PENDING REVIEW FLAG</span></div>
          <div className="grid grid-cols-2 gap-4">
            {c.items.map((i) => <div key={i.id} className="rounded-xl bg-white p-4"><div className="font-mono text-xs font-semibold text-green-800">{i.id} · effective {i.effective}</div><div className="my-1 text-2xl font-bold">{i.ruleValue}{c.key.includes('attendance') ? '%' : ''}</div><div className="text-sm text-gray-600">{i.summary}</div></div>)}
          </div>
          <p className="mt-3 text-sm text-amber-900">The newer policy is not assumed to be valid. An administrator must review before supersession is recorded. Review status: <b>{review}</b>.</p>
          <Btn className="mt-3" kind="amber" onClick={() => go('Human Review')}>Go to Human Review</Btn>
        </div>))}
    </>
  )
}

function Supersession({ policies, review }: { policies: Policy[]; review: ReviewStatus }) {
  const sorted = [...policies].sort((a, b) => a.effective.localeCompare(b.effective))
  const rel = policies.filter((p) => p.supersedes)
  return (
    <>
      <Title t="Supersession Tracking" sub="Chronological policy history and replacement relationships." />
      <Card className="mb-6">
        <h2 className="mb-3 font-semibold">Replacement Relationships</h2>
        {rel.map((p) => {
          const done = p.status === 'Demo Verified Active'
          return <div key={p.id} className={`flex items-center gap-3 rounded-xl border p-4 text-sm ${done ? 'border-green-300 bg-green-50' : 'border-amber-300 bg-amber-50'}`}>
            <b className="font-mono">{p.id}</b><span>→ replaces →</span><b className="font-mono">{p.supersedes}</b>
            <span className="ml-auto font-semibold">{done ? 'Administrator-confirmed (demo)' : review === 'dismissed' ? 'Flag dismissed — not confirmed' : 'Pending replacement — awaiting administrator review'}</span></div>
        })}
      </Card>
      <Card>
        <h2 className="mb-4 font-semibold">Timeline</h2>
        <ol className="relative ml-3 border-l-2 border-green-200">
          {sorted.map((p) => (
            <li key={p.id} className="mb-6 ml-6">
              <span className={`absolute -left-[9px] mt-1 h-4 w-4 rounded-full border-2 border-white ${p.status.includes('Superseded') ? 'bg-gray-400' : p.status.includes('Pending') || p.status.includes('Needs') ? 'bg-amber-400' : 'bg-green-600'}`} />
              <div className="text-xs text-gray-500">{p.effective}</div>
              <div className="flex items-center gap-2"><span className="font-mono text-xs font-semibold text-green-800">{p.id}</span><span className="font-medium">{p.title}</span><Badge s={p.status} /></div>
              {p.supersedes && <div className="text-xs text-gray-500">Proposed to supersede {p.supersedes}</div>}
            </li>))}
        </ol>
      </Card>
    </>
  )
}

function QA({ policies, logQa, go }: { policies: Policy[]; logQa: (q: string, a: Answer) => void; go: (p: Page) => void }) {
  const [input, setInput] = useState('')
  const [asked, setAsked] = useState('')
  const ans = asked ? answerQuestion(policies, asked) : null
  const ask = (q: string) => { if (!q.trim()) return; setInput(q); setAsked(q); logQa(q, answerQuestion(policies, q)) }
  const sugg: [string, string][] = [['Attendance', 'What is the minimum attendance requirement?'], ['Scholarship', 'What GPA is required for the merit scholarship?'], ['Enrollment', 'When can students add or drop courses during enrollment?']]
  return (
    <>
      <Title t="Source-Cited Q&A" sub="Keyword-based rule matching over fictional records. No real AI is used." />
      <Card className="mb-6">
        <div className="mb-3 flex gap-2">{sugg.map(([l, q]) => <Btn key={l} kind="ghost" onClick={() => ask(q)}>{l}</Btn>)}</div>
        <form className="flex gap-3" onSubmit={(e) => { e.preventDefault(); ask(input) }}>
          <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about attendance, scholarships, or enrollment" className="flex-1 rounded-xl border border-gray-300 px-4 py-2 text-sm" />
          <Btn type="submit">Ask</Btn>
        </form>
      </Card>
      {ans?.kind === 'review' && (
        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-6">
          <span className="rounded-full bg-amber-500 px-3 py-1 text-xs font-bold text-white">REVIEW NEEDED</span>
          <p className="mt-3 text-sm text-amber-900">{ans.text}</p>
          <div className="mt-3 grid grid-cols-2 gap-4">{ans.items.map((i) => <div key={i.id} className="rounded-xl bg-white p-4"><div className="text-2xl font-bold">{i.ruleValue}%</div><div className="text-sm text-gray-600">{i.summary}</div><div className="mt-2 font-mono text-xs font-semibold text-green-800">Source: {i.id}</div></div>)}</div>
          <Btn className="mt-4" kind="amber" onClick={() => go('Human Review')}>Go to Human Review</Btn>
        </div>)}
      {ans?.kind === 'match' && (
        <div className="rounded-2xl border border-green-300 bg-green-50 p-6">
          <span className="rounded-full bg-green-700 px-3 py-1 text-xs font-bold text-white">DEMO SOURCE MATCH</span>
          <p className="mt-3 text-sm text-green-900">{ans.text}</p>
          <div className="mt-3 rounded-xl bg-white p-4 text-sm"><div className="font-mono text-xs font-semibold text-green-800">Source: {ans.items[0].id} — {ans.items[0].title} ({ans.items[0].status})</div></div>
        </div>)}
      {ans?.kind === 'none' && <Card className="text-sm text-gray-600">{ans.text}</Card>}
    </>
  )
}

function Review({ policies, review, role, decide }: { policies: Policy[]; review: ReviewStatus; role: Role; decide: (d: Decision) => void }) {
  const isAdmin = role === 'Administrator'
  const open = review === 'pending' || review === 'verification'
  const a = policies.find((p) => p.id === 'DOC-ATT-22'), b = policies.find((p) => p.id === 'DOC-ATT-26')
  return (
    <>
      <Title t="Human Review" sub="Administrator decisions on flagged discrepancies." />
      <div className="mb-4 rounded-xl border border-gray-200 bg-white p-3 text-xs text-gray-600">Current simulated role: <b>{role}</b>. Role selection is a UI simulation only and is not real security.{!isAdmin && ' Switch to Administrator in the header to use review controls.'}</div>
      <Card>
        <div className="mb-4 flex items-center justify-between"><h2 className="font-semibold">Flag: Attendance requirement discrepancy</h2>
          <span className={`rounded-full px-3 py-1 text-xs font-bold ${open ? 'bg-amber-100 text-amber-800' : 'bg-green-100 text-green-800'}`}>{{ pending: 'PENDING REVIEW', verification: 'NEEDS FURTHER VERIFICATION', confirmed: 'SUPERSESSION CONFIRMED (DEMO)', dismissed: 'FLAG DISMISSED', none: 'NO FLAG' }[review]}</span></div>
        <div className="grid grid-cols-2 gap-4">
          {[a, b].map((p) => p && <div key={p.id} className="rounded-xl border border-gray-200 p-4"><div className="font-mono text-xs font-semibold text-green-800">{p.id}</div><div className="text-2xl font-bold">{p.ruleValue}%</div><div className="mb-2 text-xs text-gray-500">Effective {p.effective}</div><Badge s={p.status} /></div>)}
        </div>
        <div className="mt-5 flex gap-3">
          <Btn disabled={!isAdmin || !open} onClick={() => decide('confirmed')}>Confirm Supersession</Btn>
          <Btn kind="amber" disabled={!isAdmin || !open} onClick={() => decide('verification')}>Needs Further Verification</Btn>
          <Btn kind="ghost" disabled={!isAdmin || !open} onClick={() => decide('dismissed')}>Dismiss Flag</Btn>
        </div>
        {!open && <p className="mt-3 text-sm text-gray-500">A final decision has been recorded. Reset demonstration data in Module Testing to restore the pending state.</p>}
      </Card>
    </>
  )
}

function Audit({ policies, events, exportCsv }: { policies: Policy[]; events: AuditEvent[]; exportCsv: () => void }) {
  const counts = policies.reduce<Record<string, number>>((m, p) => ({ ...m, [p.category]: (m[p.category] ?? 0) + 1 }), {})
  const max = Math.max(...Object.values(counts), 1)
  return (
    <>
      <Title t="Audit & Analytics" sub="Recorded demonstration actions and repository topic counts." />
      <div className="grid grid-cols-3 gap-6">
        <Card><h2 className="mb-3 font-semibold">Policies by Topic</h2>
          {Object.entries(counts).map(([k, v]) => <div key={k} className="mb-3 text-sm"><div className="flex justify-between"><span>{k}</span><b>{v}</b></div><div className="h-2 rounded-full bg-gray-100"><div className="h-2 rounded-full bg-green-600" style={{ width: `${(v / max) * 100}%` }} /></div></div>)}
        </Card>
        <Card className="col-span-2">
          <div className="mb-3 flex items-center justify-between"><h2 className="font-semibold">Audit History ({events.length})</h2><Btn onClick={exportCsv}>Export CSV</Btn></div>
          <div className="max-h-[480px] overflow-auto"><table className="w-full text-left text-sm">
            <thead><tr className="border-b text-xs uppercase text-gray-500"><th className="py-2">Time</th><th>Action</th><th>Description</th><th>Actor</th></tr></thead>
            <tbody>{events.map((e) => <tr key={e.id} className="border-b border-gray-100 align-top"><td className="py-2 pr-2 text-xs text-gray-500">{fmt(e.ts)}</td><td className="pr-2 font-medium text-green-800">{e.type}</td><td className="pr-2">{e.desc}</td><td className="text-xs">{e.actor}</td></tr>)}</tbody>
          </table></div>
        </Card>
      </div>
    </>
  )
}

function Testing({ reset }: { reset: () => void }) {
  const [res, setRes] = useState<TestResult[] | null>(null)
  const [confirm, setConfirm] = useState(false)
  const passed = res?.filter((r) => r.pass).length ?? 0
  return (
    <>
      <Title t="Module Testing" sub="Seven programmatic checks run against the real comparison, search, validation, and Q&A logic." />
      <Card className="mb-6">
        <div className="flex items-center justify-between">
          <div className="text-lg font-bold">{res ? `${passed} of ${res.length} checks passed` : 'Checks have not been run'}</div>
          <div className="flex gap-3"><Btn onClick={() => setRes(runTests())}>Run All Checks</Btn><Btn kind="danger" onClick={() => setConfirm(true)}>Reset Fictional Demonstration Data</Btn></div>
        </div>
      </Card>
      {res && <Card>{res.map((r, i) => (
        <div key={r.name} className="flex items-start gap-4 border-b border-gray-100 py-3 last:border-0">
          <span className={`w-14 rounded-full px-2 py-0.5 text-center text-xs font-bold ${r.pass ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-700'}`}>{r.pass ? 'PASS' : 'FAIL'}</span>
          <div><div className="text-sm font-medium">{i + 1}. {r.name}</div><div className="text-xs text-gray-500">{r.detail}</div></div>
        </div>))}</Card>}
      {confirm && (
        <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/40">
          <div className="w-full max-w-md rounded-2xl bg-white p-6">
            <h2 className="text-lg font-bold">Reset demonstration data?</h2>
            <p className="mt-2 text-sm text-gray-600">This restores the original five fictional records, clears review decisions and audit history, and returns to the pending-review state.</p>
            <div className="mt-5 flex justify-end gap-2"><Btn kind="ghost" onClick={() => setConfirm(false)}>Cancel</Btn><Btn kind="danger" onClick={() => { reset(); setConfirm(false); setRes(null) }}>Reset</Btn></div>
          </div>
        </div>)}
    </>
  )
}
