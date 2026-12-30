import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'

const read = file => readFileSync(new URL(file, import.meta.url), 'utf8')
const sample = JSON.parse(read('example.json'))
const execute = data => vm.runInNewContext(read('run.js') + ';run(data)', {data}, {
  timeout: 1000, codeGeneration: {strings: false, wasm: false}
})

test('market-monitor · example and input validation', async () => {
  const out = await execute(sample)
  assert.equal(out, await execute(sample))
  for (const word of ["comparable series · 1","missing or inconsistent · 1","Demo B"]) assert.ok(out.includes(word), out)
  for (const bad of [null, {}, []]) await assert.rejects(execute(bad))
})

test('The result matches the weekly contract and preserves the price basis', async () => {
  const out = await execute(sample)
  const data = JSON.parse(out.split('\n').at(-1))
  assert.deepEqual(data, {from:sample.from, to:sample.to, indices:[
    {name:'Demo (USD)',source:'Series A',previous:100,current:102}
  ]})
  const [a,b] = sample.prices
  for (const diff of [{close:0},{close:null},{currency:'EUR'},{source:'Series B'},{date:'2026-03-17'}]) {
    const weak = await execute({...sample,prices:[{...a,...diff},b]})
    assert.doesNotMatch(weak, /"indices"/)
  }
  const conflict = await execute({...sample,prices:[a,b,{...b,close:104},b]})
  assert.doesNotMatch(conflict, /"indices"/)
  await assert.rejects(execute({...sample, to:'2026-03-20'}))
})
