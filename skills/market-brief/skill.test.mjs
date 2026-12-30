import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
const read=file=>readFileSync(new URL(file,import.meta.url),'utf8')
const sample=JSON.parse(read('example.json'))
const execute=data=>vm.runInNewContext(read('run.js')+';run(data)',{data},{timeout:1000,codeGeneration:{strings:false,wasm:false}})
test('market-brief · example and contract',async()=>{
 const manifest=JSON.parse(read('runtime.json'))
 assert.equal(manifest.id,'market-brief')
 assert.deepEqual(manifest.capabilities,[])
 const out=await execute(sample)
 assert.ok(out.includes("2.00%"),out)
 assert.equal(await execute(sample),out)
})
test('market-brief · missing or inconsistent data',async()=>{
 for(const bad of [null,{},[],{"from":"2026-01-05","to":"2026-01-05","indices":[{"name":"Demo","previous":100,"current":102,"source":"Series A"}]}])await assert.rejects(execute(bad))
})
