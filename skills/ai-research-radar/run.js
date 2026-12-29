async function run(input){
 const titles={replication:'Próby niezależnego powtórzenia',study:'Badania',vendor:'Deklaracje dostawców',other:'Pozostałe publikacje'}
 if(!Array.isArray(input)||!input.length||input.length>20)throw Error('Podaj od 1 do 20 źródeł.')
 const seen=new Set()
 const rows=input.map((item,i)=>{
  const fail=msg=>{throw Error('Źródło '+(i+1)+' · '+msg)}
  const {date,url,kind,text}=item||{}
  if(typeof date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Number.isFinite(Date.parse(date))||new Date(date).toISOString().slice(0,10)!==date)fail('Sprawdź datę.')
  if(typeof kind!=='string'||!Object.hasOwn(titles,kind))fail('Wybierz rodzaj publikacji.')
  if(typeof text!=='string'||!text.trim()||text.length>2000)fail('Wpisz fragment lub notatkę do 2000 znaków.')
  let u
  if(typeof url!=='string'||!/^https:\/\//i.test(url)||/\s/.test(url))fail('Wpisz pełny adres HTTPS.')
  try{u=new URL(url)}catch{fail('Nieprawidłowy adres.')}
  if(u.protocol!=='https:'||u.username||u.password||u.href.length>1500)fail('Użyj adresu HTTPS bez danych logowania, do 1500 znaków.')
  u.hash=''
  if(seen.has(u.href))fail('Ten adres jest już na liście.')
  seen.add(u.href)
  return {date,kind,url,text:text.trim().replace(/\s+/g,' ')}
 }).sort((a,b)=>b.date.localeCompare(a.date))
 const lines=['AI Radar · szkic do weryfikacji','Liczba źródeł: '+rows.length+' · '+rows.at(-1).date+' — '+rows[0].date,'Klasyfikacja użytkownika. Treści i wyniki nie zostały niezależnie sprawdzone.']
 for(const [kind,title] of Object.entries(titles)){
  const group=rows.filter(r=>r.kind===kind)
  if(!group.length)continue
  lines.push('',title+' ('+group.length+')')
  for(const r of group)lines.push(r.date+' · '+r.text,r.url)
 }
 lines.push('','Do sprawdzenia',rows.some(r=>r.kind==='replication')?'Porównaj metody i wynik próby powtórzenia z oryginałem.':'Brak oznaczonych prób niezależnego powtórzenia w tym zestawie.','Punktacja Horyzontu pozostaje bez zmian.')
 return lines.join('\n')
}
