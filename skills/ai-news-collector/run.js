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
  function evidence(kind) {
    if (['announcement', 'vendor'].includes(kind)) return 'announcement or vendor claim'
    if (['replication', 'independent'].includes(kind)) return 'independent trial as reported'
    if (['paper', 'research'].includes(kind)) return 'publication'
    if (kind === 'result') return 'reported result'
    return 'news'
  }
  const sources = new Set(list(input.sources ?? []).map(s => text(s).toLowerCase()))
  const rows = [], links = new Set()
  let skipped = 0
  for (const article of list(input.articles)) {
    check(article && typeof article === 'object' && !Array.isArray(article))
    const source = text(article.source)
    const title = text(article.title, 500)
    const url = link(article.url)
    if (!source || !title || !url || !article.date || (sources.size && !sources.has(source.toLowerCase()))) {
      skipped++
      continue
    }
    const kind = text(article.kind, 50).toLowerCase()
    rows.push({title, source, url, kind, date: date(article.date), text: text(article.text, 20000),
      limitations: text(article.limitations, 1000), studyId: text(article.studyId)})
  }
  rows.sort((a,b) => Date.parse(b.date) - Date.parse(a.date))
  const articles = rows.filter(a => {
    if (links.has(a.url)) return false
    links.add(a.url)
    return true
  })
  function citation(a) {
    return a.date + ' · ' + a.title + ' · ' + a.source + ' · ' + evidence(a.kind) + '\n  ' + a.url
  }
  const summary = 'Unique URLs · ' + articles.length +
    ' · duplicates · ' + (rows.length - articles.length) + ' · excluded · ' + skipped

  return report([
    'AI digest · ' + summary,
    ...articles.slice(0, 20).map(a => citation(a) + (a.text ? '\n  ' + a.text.slice(0, 240) : '')),
    ...(articles.length > 20 ? ['Showing the 20 most recent items.'] : [])
  ])
}
