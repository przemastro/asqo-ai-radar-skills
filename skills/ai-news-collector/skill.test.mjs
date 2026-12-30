import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'

const read = file => readFileSync(new URL(file, import.meta.url), 'utf8')
const sample = JSON.parse(read('example.json'))
const execute = data => vm.runInNewContext(read('run.js') + ';run(data)', {data}, {
  timeout: 1000, codeGeneration: {strings: false, wasm: false}
})

test('ai-news-collector · example and input validation', async () => {
  const out = await execute(sample)
  assert.equal(out, await execute(sample))
  for (const word of ["URLs · 2","duplicates · 1","excluded · 1","2026-03-18","https://example.org/release"]) assert.ok(out.includes(word), out)
  for (const bad of [null, {}, []]) await assert.rejects(execute(bad))
})

test('Filter sources and validate dates and links', async () => {
  const out = await execute(sample)
  assert.ok(!out.includes('Team B'))
  assert.ok(out.indexOf('Vendor') < out.indexOf('Team A'))
  const article = sample.articles[0]
  for (const invalid of [{date:'2026-02-29'}, {url:'javascript:bad'}]) {
    await assert.rejects(execute({articles:[{...article, ...invalid}]}))
  }
  assert.match(await execute({articles:[{}]}), /excluded · 1/)
})

test('Keep distinct public identifiers and discard unrelated URL parameters', async () => {
  const x = sample.articles[0]
  const rows = [1, 2].map(id => ({...x, id, url:'https://example.org/items?id='+id+'&extra=discard#fragment'}))
  const out = await execute({articles:rows})
  assert.match(out, /items\?id=1/)
  assert.match(out, /items\?id=2/)
  assert.doesNotMatch(out, /discard|fragment/)
})
