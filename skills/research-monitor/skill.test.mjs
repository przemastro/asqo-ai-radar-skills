import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'

const read = file => readFileSync(new URL(file, import.meta.url), 'utf8')
const sample = JSON.parse(read('example.json'))
const execute = data => vm.runInNewContext(read('run.js') + ';run(data)', {data}, {
  timeout: 1000, codeGeneration: {strings: false, wasm: false}
})

test('research-monitor · example and input validation', async () => {
  const out = await execute(sample)
  assert.equal(out, await execute(sample))
  for (const word of ["source · 1","One demo application","Limitations · not reported","9 of 20"]) assert.ok(out.includes(word), out)
  for (const bad of [null, {}, []]) await assert.rejects(execute(bad))
})

test('Same-source trials and papers with no matching study ID', async () => {
  const [paper, copy] = sample.articles
  const out = await execute({articles:[paper, {...copy, source:paper.source}]})
  assert.match(out, /No trial/)
  const split = await execute({articles:[paper, {...copy, studyId:''}]})
  assert.match(split, /2 groups/)
  assert.match(split, /Original study missing/)
  assert.doesNotMatch(await execute(sample), /Vendor/)
})
