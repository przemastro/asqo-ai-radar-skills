import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'

const read = file => readFileSync(new URL(file, import.meta.url), 'utf8')
const sample = JSON.parse(read('example.json'))
const execute = data => vm.runInNewContext(read('run.js') + ';run(data)', {data}, {
  timeout: 1000, codeGeneration: {strings: false, wasm: false}
})

test('signal-filter · example and input validation', async () => {
  const out = await execute(sample)
  assert.equal(out, await execute(sample))
  for (const word of ["selected 3 of 3","Distinct sources · 2","announcement or vendor claim"]) assert.ok(out.includes(word), out)
  for (const bad of [null, {}, []]) await assert.rejects(execute(bad))
})

test('Seven-day window, unsupported claim and weekly cap', async () => {
  const [a, b, vendor] = sample.articles
  const to = '2026-03-22'
  assert.match(await execute({articles:[vendor], to}), /selected 0/)
  const out = await execute({articles:[a, {...b, date:'2026-03-15'}, {...a, date:'2026-03-23'}], to})
  assert.match(out, /selected 1/)
  assert.match(out, /2026-03-16 · UI test automation/)
  const articles = Array.from({length:8},(_,i) => ({...a, title:'Study '+i, url:a.url+i}))
  assert.match(await execute({articles, limit:7}), /selected 7/)
  await assert.rejects(execute({articles, limit:8}))
})
