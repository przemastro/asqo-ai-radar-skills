import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'

const read = file => readFileSync(new URL(file, import.meta.url), 'utf8')
const sample = JSON.parse(read('example.json'))
const execute = data => vm.runInNewContext(read('run.js') + ';run(data)', {data}, {
  timeout: 1000, codeGeneration: {strings: false, wasm: false}
})

test('horizon-impact · example and input validation', async () => {
  const out = await execute(sample)
  assert.equal(out, await execute(sample))
  for (const word of ["reassess","watch","no matching","Causality is unproven"]) assert.ok(out.includes(word), out)
  for (const bad of [null, {}, []]) await assert.rejects(execute(bad))
})

test('Missing assumptions and partial word collisions', async () => {
  assert.match(await execute({articles:[]}), /Provide Horizon/)
  const assumptions = [{name:'Test', keywords:['UI']}]
  const articles = [{...sample.articles[0], title:'Build', text:'Building'}]
  assert.match(await execute({assumptions, articles}), /no matching/)
  await assert.rejects(execute({articles, assumptions:[{name:'Test', keywords:[]}]}))
})
