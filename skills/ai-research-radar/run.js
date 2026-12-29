async function run(input){
 const titles={replication:'Replication attempts',study:'Research',vendor:'Vendor claims',other:'Other publications'}
 if(!Array.isArray(input)||!input.length||input.length>20)throw Error('Provide 1 to 20 sources.')
 const seen=new Set()
 const rows=input.map((item,i)=>{
  const fail=msg=>{throw Error('Source '+(i+1)+' · '+msg)}
  const {date,url,kind,text}=item||{}
  if(typeof date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Number.isFinite(Date.parse(date))||new Date(date).toISOString().slice(0,10)!==date)fail('Check the date.')
  if(typeof kind!=='string'||!Object.hasOwn(titles,kind))fail('Select a publication type.')
  if(typeof text!=='string'||!text.trim()||text.length>2000)fail('Provide an excerpt of up to 2000 characters.')
  let u
  if(typeof url!=='string'||!/^https:\/\//i.test(url)||/\s/.test(url))fail('Provide a full HTTPS URL.')
  try{u=new URL(url)}catch{fail('Invalid URL.')}
  if(u.protocol!=='https:'||u.username||u.password||u.href.length>1500)fail('Use an HTTPS URL of at most 1500 characters without credentials.')
  u.hash=''
  if(seen.has(u.href))fail('Duplicate URL.')
  seen.add(u.href)
  return {date,kind,url,text:text.trim().replace(/\s+/g,' ')}
 }).sort((a,b)=>b.date.localeCompare(a.date))
 const lines=['AI Radar · draft for review','Sources: '+rows.length+' · '+rows.at(-1).date+' — '+rows[0].date,'Source labels supplied by the user. Claims and results have not been independently verified.']
 for(const [kind,title] of Object.entries(titles)){
  const group=rows.filter(r=>r.kind===kind)
  if(!group.length)continue
  lines.push('',title+' ('+group.length+')')
  for(const r of group)lines.push(r.date+' · '+r.text,r.url)
 }
 lines.push('','Review',rows.some(r=>r.kind==='replication')?'Compare replication methods and results with the original study.':'No replication attempts identified in this sample.','Horizon scores are unchanged.')
 return lines.join('\n')
}
