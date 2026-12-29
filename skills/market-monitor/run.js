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

  const {from, to} = input
  check(Date.parse(date(to)) - Date.parse(date(from)) === 7 * 86400000)
  const series = new Map()
  let skipped = 0
  for (const point of list(input.prices)) {
    check(point && typeof point === 'object' && !Array.isArray(point))
    const name = text(point.name), source = text(point.source)
    const currency = text(point.currency, 10).toUpperCase()
    if (!name || !source || !point.date || !/^[A-Z]{3}$/.test(currency)) {
      skipped++
      continue
    }
    const day = date(point.date)
    if (day !== from && day !== to) continue
    const id = JSON.stringify([name, source, currency])
    if (!series.has(id)) series.set(id, {name, source, currency, values: new Map()})
    const {values} = series.get(id)
    const n = point.close
    if (n == null) continue
    check(Number.isFinite(n) && n >= 0 && n <= 1e12)
    values.set(day, values.has(day) && values.get(day) !== n ? null : n)
  }
  const indices = [], missing = []
  for (const {name, source, currency, values} of series.values()) {
    const previous = values.get(from), current = values.get(to)
    const label = name + ' (' + currency + ')'
    if (!(previous > 0) || current == null) missing.push(label + ' · ' + source)
    else indices.push({name:label, source, previous, current})
  }
  const lines = [from + ' → ' + to + ' · comparable series · ' + indices.length +
    ' · missing or inconsistent · ' + missing.length + ' · incomplete rows · ' + skipped]
  if (missing.length) lines.push('Check the close or baseline for ' + missing.slice(0, 10).join(', '))
  if (indices.length) lines.push('Input for market-brief', JSON.stringify({from, to, indices}))
  return report(lines)
}
