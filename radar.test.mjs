import {readFileSync} from 'node:fs'
import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
const run=vm.runInNewContext(readFileSync(new URL('./skills/ai-research-radar/run.js',import.meta.url),'utf8')+';run',{URL})
const a={date:'2026-12-01',text:'Sample',url:'https://example.org/a',kind:'vendor'}
test('source labels and missing evidence',async()=>assert.match(await run([a]),/Vendor claims.*No replication/s))
test('retains failed replication note',async()=>assert.match(await run([{...a,kind:'replication',text:'Did not reproduce'}]),/Did not reproduce/))
test('rejects invalid input and duplicates',async()=>{for(const r of [[],[a,a],[{...a,date:'2026-02-31'}],[{...a,url:'file:///etc'}],[{...a,url:'https://invalid@example.org'}],[{...a,text:''}],[{...a,kind:'__proto__'}],Array(21).fill(a)])await assert.rejects(run(r))})
test('newest first',async()=>assert.match(await run([a,{...a,date:'2026-12-02',url:a.url+'2'}]),/claims \(2\)\n2026-12-02/))

