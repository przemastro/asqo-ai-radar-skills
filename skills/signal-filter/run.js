async function run(input) {
  function check(condition) {
    if (!condition) throw Error('Check the input against example.json')
  }
  function text(value, limit = 200) {
    if (value == null) return ''
    check(typeof value === 'string' && value.length <= limit)
    return value.replace(/[\x00-\x1f\x7f-\x9f\u202a-\u202e\u2066-\u2069]/g, ' ').trim().replace(/\s+/g, ' ')
  }
  function list(value) {
    check(Array.isArray(value) && value.length <= 1000)
    return value
  }
  function report(lines) {
    const out = lines.join('\n')
    check(out.length && out.length <= 60000)
    return out
  }
  check(input && typeof input === 'object' && !Array.isArray(input) && JSON.stringify(input).length <= 95000)
  function date(value) {
    check(typeof value === 'string' && /^\d{4}-\d\d-\d\d$/.test(value) &&
      Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value)
    return value
  }
  function link(value) {
    const url = text(value, 1500)
    if (!url) return ''
    check(/^https?:\/\/[a-z0-9.-]+(?::\d+)?(?:[/?#][^\s<>"\\]*)?$/i.test(url))
    const [base, ...query] = url.split('#')[0].split('?')
    const params = query.join('?').split('&')
    // Only keep public listing and article identifiers in URL queries.
    const publicIds = params.filter(p => /^(?:id|article|article_id|job|job_id|jobid|v|p)=[a-z0-9._~-]{1,120}$/i.test(p))
    return base.replace(/^(https?:\/\/[^/]+)/i, s => s.toLowerCase()) + (publicIds.length ? '?' + publicIds.join('&') : '')
  }
  const to = input.to == null ? null : date(input.to)
  function evidence(kind) {
    if (['announcement', 'vendor'].includes(kind)) return 'announcement or vendor claim'
    if (['replication', 'independent'].includes(kind)) return 'independent trial as reported'
    if (['paper', 'research'].includes(kind)) return 'publication'
    if (kind === 'result') return 'reported result'
    return 'news'
  }
  const sources = new Set(list(input.sources ?? []).map(s => text(s).toLowerCase()))
  const rows = [], links = new Set()
  for (const article of list(input.articles)) {
    check(article && typeof article === 'object' && !Array.isArray(article))
    const source = text(article.source)
    const title = text(article.title, 500)
    const url = link(article.url)
    if (!source || !title || !url || !article.date || (sources.size && !sources.has(source.toLowerCase()))) {
      continue
    }
    const kind = text(article.kind, 50).toLowerCase()
    rows.push({title, source, url, kind, date: date(article.date), text: text(article.text, 20000),
      limitations: text(article.limitations, 1000), studyId: text(article.studyId)})
  }
  rows.sort((a,b) => Date.parse(b.date) - Date.parse(a.date))
  const articles = rows.filter(a => {
    if (to && a.date > to) return false
    if (links.has(a.url)) return false
    links.add(a.url)
    return true
  })
  function citation(a) {
    return a.date + ' · ' + a.title + ' · ' + a.source + ' · ' + evidence(a.kind) + '\n  ' + a.url
  }
  const limit = input.limit ?? 5
  check(Number.isInteger(limit) && limit >= 3 && limit <= 7)
  const end = to || articles[0]?.date
  if (!end) return 'No material for the weekly digest.'
  const start = new Date(Date.parse(end) - 6 * 86400000).toISOString().slice(0, 10)
  const groups = new Map()
  function rank(a) {
    if (['replication', 'independent'].includes(a.kind)) return 4
    if (['result', 'research', 'paper'].includes(a.kind)) return 3
    if (['vendor', 'announcement'].includes(a.kind)) return 0
    return 1
  }
  for (const a of articles) {
    if (a.date < start || !a.text) continue
    const key = a.title.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
    if (!key) continue
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key).push(a)
  }
  const candidates = []
  for (const group of groups.values()) {
    group.sort((a,b) => rank(b) - rank(a))
    const sources = new Set(group.map(a => a.source.toLowerCase())).size
    const best = group[0]
    if (rank(best) < 3 && sources < 2) continue
    candidates.push({best, sources, group})
  }
  candidates.sort((a,b) => rank(b.best) - rank(a.best) || b.sources - a.sources ||
    Date.parse(b.best.date) - Date.parse(a.best.date))
  const selected = candidates.slice(0, limit)
  const lines = [start + ' → ' + end + ' · selected ' + selected.length + ' of ' + groups.size + (groups.size === 1 ? ' topic' : ' topics')]
  for (const {best, sources, group} of selected) {
    lines.push(citation(best), '  ' + best.text.slice(0, 280), '  Distinct sources · ' + sources)
    const second = group.find(a => a.source.toLowerCase() !== best.source.toLowerCase())
    if (second) lines.push('  Also · ' + citation(second))
  }
  if (!selected.length) lines.push('No topic meets the criteria.')
  return report(lines)
}
