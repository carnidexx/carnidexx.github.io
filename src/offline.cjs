// Run the shipped React bundles in isolated DOMs. The canvas returns a reduced
// fixture image. No network, session or private account is needed.
const assert=require('node:assert/strict')
const fs=require('node:fs')
const path=require('node:path')
const {home,files,folder,photos,plants,old,owner,writes,errors,guestRequests,increment,handle,fault}=require('./mock-drive.cjs')
const {parseHTML}=require('linkedom/worker')
const vm=require('node:vm')
const sharp=require('sharp')
const {setTimeout:pause}=require('node:timers/promises')
const js=(p)=>fs.readFileSync(path.resolve(__dirname,'..',p),'utf8')
// Separate document lifetimes, shared tab storage and real Web Crypto.
// The in-memory key store emulates IndexedDB's structured clone.
function tabState(){
  const storage=new Map(),keys=new Map()
  return {
    storage,keys,logins:0,reloads:0,requests:[],
    sessionStorage:{
      getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)
    },
    indexedDB:{open(){
      const req={}
      req.result={close(){},transaction(){
        const tx={objectStore:()=>({
          get(k){
            const read={result:structuredClone(keys.get(k))}
            queueMicrotask(()=>{read.onsuccess();tx.oncomplete()})
            return read
          },
          add(v,k){assert.equal(keys.has(k),false);keys.set(k,structuredClone(v))}
        })}
        return tx
      }}
      queueMicrotask(()=>req.onsuccess())
      return req
    }}
  }
}
async function render(url,guest=false,tab=tabState()) {
  const {window:win,document}=parseHTML(js(guest?'catalogo.html':'index.html'))
  const location=new URL(url)
  location.reload=()=>tab.reloads++
  document.oninput=null
  const create=document.createElement.bind(document)
  const stubphoto=await sharp(photos[0].body).resize({width:360}).jpeg().toBuffer()
  document.createElement=function(name,...args){
    const el=create(name,...args)
    if(name==='dialog')Object.assign(el,{close(){el.removeAttribute('open')},showModal(){el.setAttribute('open','')},scrollTo(){}})
    if(name==='canvas')Object.assign(el,{getContext(){return {drawImage(){}}},toDataURL(){return 'data:image/jpeg;base64,'+stubphoto.toString('base64')}})
    return el
  }
  let fake={
    sessionStorage:tab.sessionStorage,indexedDB:tab.indexedDB,
    Date:class extends Date{static now(){return Date.now()+(tab.advance||0)}},
    window:null,document,console,location,URL,URLSearchParams,navigator:{userAgent:'node'},HTMLElement:win.HTMLElement,
    Image:class Image{width=800;height=650;async decode(){}},Node:win.Node,
    HTMLIFrameElement:win.HTMLIFrameElement,Blob,Event:win.Event,
    AbortController,Uint8Array,TextDecoder,TextEncoder,crypto,performance,
    setTimeout,clearTimeout,setImmediate,queueMicrotask,btoa,atob,
    scrollTo(){},alert(t){throw Error(t)},confirm(){return true},addEventListener(){},removeEventListener(){},
    async fetch(input,opts={}) {
      const u=String(input)
      if(u.startsWith('https://www.googleapis.com/')){
        tab.requests.push(u)
        if(tab.offline)throw Error('Offline')
        if(tab.denied)return new Response('',{status:401})
        if(tab.other&&u.includes('/about?'))return Response.json({user:{emailAddress:'another@example.test'}})
      }
      if(u.startsWith('blob:')||u.startsWith('data:'))return fetch(u,opts)
      if(u.startsWith('https://docs.google.com/'))assert.equal(opts.credentials,'omit')
      const payload=typeof opts.body==='string'?Buffer.from(opts.body):opts.body?Buffer.from(await opts.body.arrayBuffer()):null
      if(tab.before){
        const overridden=await tab.before(u,opts)
        if(overridden)return overridden
      }
      const request={
        url:()=>u,method:()=>opts.method||'GET',headers:()=>({'content-type':opts.body?.type,authorization:opts.headers?.Authorization}),
        postDataJSON:()=>JSON.parse(payload),postDataBuffer:()=>payload
      }
      return handle({request:()=>request,fulfill:({body,json,status,headers,contentType})=>new Response(json?JSON.stringify(json):body,{status,headers:contentType?{'Content-Type':contentType}:headers})},guest)
    }
  }
  fake.window=fake
  const context=vm.createContext(fake)
  if(!guest) {
    vm.runInContext(js('config.js'),context)
    fake.google={accounts:{oauth2:{initTokenClient:({callback})=>({requestAccessToken:()=>{tab.logins++;callback({access_token:'fake',expires_in:'3599'})}})}}}
  }
  vm.runInContext(js(guest?'catalogo.js':'app.js'),context)
  const all=selector=>[...document.querySelectorAll(selector)]
  const el=(selector,text)=>all(selector).find(n=>!text||n.textContent.trim()===text || n.getAttribute('aria-label')===text)
  const until=async selector=>{
    for(let i=0;i<240;i++){const result=selector();if(result)return result;await pause(10)}
    throw Error('timeout '+selector+' after '+document.body.textContent.slice(0,1800))
  }
  async function click(text) {
    let btn=typeof text==='string'?await until(()=>el('button',text)):text
    if(btn.hasAttribute('disabled'))throw Error('disabled '+text)
    btn.dispatchEvent(new win.Event('click',{bubbles:true,cancelable:true}))
    await pause(25)
  }
  async function fill(label,value) {
    const node=all('label').find(n=>n.textContent.trim()===label)?.querySelector('input')
    if(!node)throw Error('missing '+label)
    Object.getOwnPropertyDescriptor(win.HTMLInputElement.prototype,'value').set.call(node,value)
    node.dispatchEvent(new win.Event('input',{bubbles:true,cancelable:true}))
    await pause(15)
  }
  async function submit() {
    el('form').dispatchEvent(new win.Event('submit',{bubbles:true,cancelable:true}))
    await pause(65)
  }
  await pause(80)
  async function tap(from,to=from,kind='mouse'){
    const dialog=el('dialog')
    dialog.getBoundingClientRect=()=>({top:80,left:120,right:540,bottom:620})
    const dispatch=(type,x)=>dialog.dispatchEvent(Object.assign(new win.Event(type,{bubbles:true,cancelable:true}),{button:0,clientX:x,clientY:225,pointerType:kind}))
    dispatch('pointerdown',from)
    dispatch('pointerup',to)
    dispatch('click',to)
    await pause(25)
  }
  const published=()=>until(()=>el('.syncinfo')?.textContent.includes('Catálogo público atualizado'))
  return {el,all,click,fill,submit,until,document,win,fake,context,tap,published}
}
async function checkReload(){
  const tab=tabState()
  const login=async t=>{
    const initial=await render(home,false,t)
    await initial.click('Entrar com Google')
    await initial.until(()=>initial.el('button','Sair'))
    return initial
  }
  const original=await login(tab)
  assert.equal(tab.storage.size,1)
  assert.equal(tab.keys.size,1)
  assert.equal([...tab.keys.values()][0].extractable,false)
  const [slot,value]=[...tab.storage][0]
  assert(!value.includes('private@example.test')&&!value.includes('fake'))
  const other=await render(home)
  assert(other.el('button','Entrar com Google'))
  const oldRecord=plants[0].body
  plants[0].body=JSON.stringify({...JSON.parse(oldRecord),nome:'Atualizada em outro aparelho'})
  increment(plants[0])
  tab.requests=[]
  const reloaded=await render(home,false,tab)
  await reloaded.until(()=>reloaded.el('button','Sair'))
  assert(reloaded.el('button','Abrir Atualizada em outro aparelho'))
  assert(tab.requests[0].includes('/about?'))
  assert.equal(tab.logins,1)
  plants[0].body=oldRecord
  increment(plants[0])
  tab.offline=true
  const retry=await render(home,false,tab)
  await retry.until(()=>retry.el('button','Tentar novamente'))
  assert(!retry.el('button','Nova planta'))
  tab.offline=false
  await retry.click('Tentar novamente')
  await retry.until(()=>retry.el('button','Sair'))
  assert.equal(tab.logins,1)
  await retry.click('Sair')
  assert.equal(tab.storage.size,0)
  assert.equal(tab.reloads,1)
  assert((await render(home,false,tab)).el('button','Entrar com Google'))
  console.log('OK F5 atualiza sem novo login, aba separada, recuperação da conexão e Sair')
  for(const cause of ['expired','invalid','denied','other']){
    const t=tabState()
    await login(t)
    t.requests=[]
    if(cause==='expired')t.advance=3600*1000
    if(cause==='invalid')t.storage.set(slot,'invalid')
    t[cause]=true
    const after=await render(home,false,t)
    await after.until(()=>after.el('button','Entrar com Google'))
    assert.equal(t.storage.size,0)
    assert.equal(t.requests.length,cause==='other'||cause==='denied'?1:0)
    assert.equal(t.logins,1)
    assert.equal(after.all('article').length,0)
  }
  const blocked=tabState()
  blocked.indexedDB=undefined
  const temporary=await login(blocked)
  assert(temporary.el('.warning'))
  assert.equal(blocked.storage.size,0)
  assert.equal(writes.length,0)
  console.log('OK expiração, sessão inválida, permissão revogada, conta diferente e armazenamento bloqueado')
}
async function run(){
  await checkReload()
  const demo=await render(home+'catalogo.html#exemplo',true)
  assert.equal(demo.all('article').length,4)
  await demo.click(demo.el('.forSale'))
  assert.equal(demo.all('article').length,2)
  assert.equal(guestRequests.length,0)
  await demo.click('Abrir Sarracenia × moorei')
  await demo.tap(122)
  await demo.tap(150,40)
  assert(demo.el('dialog[open]'))
  await demo.tap(32,32,'touch')
  assert(!demo.el('dialog[open]'))
  assert.equal(demo.all('article').length,2)
  const tab=tabState()
  let a=await render(home,false,tab)
  await a.click('Entrar com Google')
  await a.until(()=>a.el('button','Personalizar'))
  assert.equal(a.all('article').length,4)
  assert.equal(writes.length,0)
  await a.click('Personalizar')
  assert.equal(a.all('.socialLabel .socialIcon').length,3)
  await a.fill('Nome da coleção','Coleção do Cerrado')
  await a.fill('WhatsApp','(67) 99999-1234')
  await a.fill('Instagram','@carnis.test')
  await a.submit()
  assert.equal(a.el('h1').textContent,'Coleção do Cerrado')
  assert.equal(a.all('.contacts a .socialIcon').length,2)
  a=await render(home,false,tab)
  await a.until(()=>a.el('button','Sair'))
  assert.equal(a.all('.contacts a .socialIcon').length,2)
  assert.equal(tab.logins,1)
  assert.deepEqual(old,plants.map(p=>p.body))
  assert.equal(writes.length,1)
  await a.click('Abrir Sarracenia × moorei')
  await a.tap(300)
  assert(a.el('dialog[open]'))
  await a.tap(650)
  assert(!a.el('dialog[open]'))
  await a.click('Abrir Sarracenia × moorei')
  await a.click('Editar')
  await a.tap(30)
  assert(a.el('dialog[open] form'))
  console.log('OK toque e clique fora nas duas páginas, edição e arrasto protegidos')
  const check=a.el('[type=checkbox]')
  assert(!check.checked)
  check.checked=true
  await a.click(check)
  tab.requests=[]
  await a.submit()
  assert.deepEqual(JSON.parse(plants[0].body),{...JSON.parse(old[0]),aVenda:true})
  assert.equal(tab.requests.length,4)
  assert(!tab.requests.some(u=>u.includes('alt=media')))
  console.log('OK edição comum em quatro chamadas, sem baixar as fichas de novo')
  await a.click('Compartilhar')
  await a.click('Publicar e gerar link')
  await a.until(()=>a.el('#share-link'))
  const link=a.el('#share-link').value
  const privateRequests=tab.requests.length
  let b=await render(link,true,tab)
  assert.equal(tab.requests.length,privateRequests)
  assert.equal(tab.storage.size,1)
  assert.equal(b.all('.contacts .socialIcon[aria-hidden=true]').length,2)
  assert.equal(b.all('article').length,4)
  assert.equal(b.all('form,input:not([type=search])').length,0)
  assert.equal(b.all('.contacts a').length,2)
  assert.equal(b.el('.contacts a').href,'https://wa.me/5567999991234')
  assert(!/Editar|Nova planta|Backup|Google|Compartilhar|Personalizar|Sair|TikTok/.test(b.document.body.textContent))
  const sheet=files.get(link.split('#')[1])
  assert.equal(sheet.permissions.length,2)
  assert.deepEqual(folder.permissions,[owner])
  const lines=sheet.body.trim().split('\r\n')
  const count=Number(lines[0].split('_')[3])
  const raw=Buffer.from(lines.slice(0,count).map(row=>row.split(',d')[1]).join(''),'base64').toString()
  assert(!/origem particular|confidencial|private|testfileabc|2024-07-01|metadata antiga|preservar|fileId|blob:|token/.test(raw))
  assert.equal(JSON.parse(raw).rows[0].mae,'2')
  const before=writes.length
  await b.click(b.el('.forSale'))
  assert.equal(b.all('article').length,1)
  await b.click('Lista')
  await b.click('Abrir Sarracenia × moorei')
  assert.equal(b.all('dialog .offer a .socialIcon').length,1)
  assert.equal(b.all('dialog .thumb').length,2)
  await b.click(b.all('dialog .thumb')[1])
  assert(b.el('dialog').textContent.includes('11/01/2026'))
  await b.click('Ver genealogia')
  assert.equal(b.all('.parents .node').length,2)
  assert.equal(writes.length,before)
  await a.click('Fechar')
  const changeSale=async value=>{
    await a.click('Abrir Sarracenia × moorei')
    await a.click('Editar')
    const box=a.el('[type=checkbox]')
    box.checked=value
    await a.click(box)
    await a.submit()
  }
  await changeSale(false)
  assert(a.el('.syncinfo').textContent.includes('Salvo no Drive'))
  assert(!a.el('button','Nova planta').hasAttribute('disabled'))
  assert.equal(a.el('button','Atualizar link'),undefined)
  await a.published()
  b=await render(link,true)
  assert.equal(b.el('.forSale').textContent.trim(),'À venda 0')
  await a.click('Personalizar')
  await a.fill('WhatsApp','')
  await a.fill('Instagram','')
  await a.fill('TikTok','@cerrado')
  await a.submit()
  await a.published()
  b=await render(link,true)
  assert.equal(b.all('.contacts a').length,1)
  assert.equal(b.el('.contacts a').href,'https://www.tiktok.com/@cerrado')
  assert.equal(b.all('.contacts .socialIcon').length,1)
  console.log('OK vendas e atualização de redes sociais')
  await a.click('Atualizar do Drive')
  await a.click('Compartilhar')
  assert.equal(a.el('#share-link').value,link)
  await a.click('Desativar link')
  await a.until(()=>a.document.body.textContent.includes('Link desativado.'))
  assert.deepEqual(sheet.permissions,[owner])
  b=await render(link,true)
  assert(b.el('h1').textContent.includes('Catálogo indisponível'))
  await a.click('Compartilhar')
  await a.click('Publicar e gerar link')
  await a.until(()=>a.el('#share-link'))
  const link2=a.el('#share-link').value
  assert.notEqual(link2,link)
  await a.click('Fechar')
  console.log('OK revogação e novo link')
  fault.public=true
  await changeSale(true)
  await a.until(()=>a.document.body.textContent.includes('Falha no catálogo público'))
  assert.equal(JSON.parse(plants[0].body).aVenda,true)
  fault.public=false
  const savedWrites=writes.filter(([,url])=>url.endsWith(plants[0].id)).length
  await a.click('Tentar novamente')
  await a.published()
  assert.equal(writes.filter(([,url])=>url.endsWith(plants[0].id)).length,savedWrites)
  await a.click('Compartilhar')
  assert.equal(a.el('#share-link').value,link2)
  assert(!a.el('button','Atualizar link'))
  await a.click('Fechar')
  // Metadata-only versions and unrelated changes should never block the save.
  increment(plants[0])
  const remote=(n,changes)=>{
    plants[n].body=JSON.stringify({...JSON.parse(plants[n].body),...changes})
    increment(plants[n])
  }
  remote(1,{nome:'Outro nome no Drive'})
  await changeSale(false)
  await a.published()
  assert(a.el('button','Abrir Outro nome no Drive'))
  assert.equal(JSON.parse(plants[0].body).aVenda,false)
  // Simultaneous changes to different fields of the same record are merged.
  remote(0,{notas:'Outro dispositivo',extra:'preservado'})
  await changeSale(true)
  await a.published()
  assert.equal(JSON.parse(plants[0].body).notas,'Outro dispositivo')
  assert.equal(JSON.parse(plants[0].body).extra,'preservado')
  // Coalesce two fast changes, while the next editor remains usable.
  const publicWrites=()=>writes.filter(([,url])=>url.endsWith(link2.split('#')[1])).length
  const oldCount=publicWrites()
  await changeSale(false)
  await a.click('Abrir Sarracenia × moorei')
  await a.click('Editar')
  await a.fill('Nome científico ou identificação','Nova identificação')
  await a.submit()
  await a.published()
  assert.equal(publicWrites(),oldCount+1)
  b=await render(link2,true)
  assert(b.el('button','Abrir Nova identificação'))
  assert.equal(b.el('.forSale').textContent.trim(),'À venda 0')
  // A private-only change must not trigger another full public upload.
  const beforePrivate=publicWrites()
  await a.click('Abrir Nova identificação')
  await a.click('Editar')
  await a.fill('Origem ou cultivador','Origem privada')
  await a.submit()
  await a.published()
  assert.equal(publicWrites(),beforePrivate)
  assert.equal(JSON.parse(plants[0].body).origem,'Origem privada')
  let release
  const held=new Promise(resolve=>{release=resolve})
  let inFlight=false
  tab.before=async(url,opts)=>{
    if(!inFlight&&url.includes('/upload/')&&url.includes(link2.split('#')[1])){
      inFlight=true
      await held
    }
  }
  const rename=async(from,to)=>{
    await a.click('Abrir '+from)
    await a.click('Editar')
    await a.fill('Nome científico ou identificação',to)
    await a.submit()
  }
  await rename('Nova identificação','Intermediária')
  await a.until(()=>inFlight)
  await rename('Intermediária','Última alteração')
  await pause(390)
  assert.equal(JSON.parse(plants[0].body).nome,'Última alteração')
  release()
  await a.published()
  tab.before=null
  b=await render(link2,true)
  assert(b.el('button','Abrir Última alteração'))
  assert(!b.el('button','Abrir Intermediária'))
  // Simulate a write precondition failure after the initial metadata read.
  let attempts=0
  tab.before=async(url,opts)=>{
    if(url.includes('/upload/')&&url.includes(plants[0].id)&&attempts++===0){
      remote(0,{origem:'Origem de outro aparelho'})
      return new Response('',{status:412})
    }
  }
  await rename('Última alteração','Nova identificação')
  await a.published()
  assert.equal(attempts,2)
  assert.equal(JSON.parse(plants[0].body).origem,'Origem de outro aparelho')
  tab.before=null
  console.log('OK alteração privada sem envio público, publicação concorrente, nova conferência após mudança no Drive')
  const safe=writes.length
  await a.click('Abrir Nova identificação')
  await a.click('Editar')
  await a.fill('Nome científico ou identificação','Meu rascunho')
  remote(0,{nome:'Nome do outro aparelho'})
  await a.submit()
  assert(a.el('dialog').textContent.includes('Edições diferentes em nome'))
  assert(a.all('dialog input').some(n=>n.value==='Meu rascunho'))
  assert(!a.el('button','Atualizar e manter rascunho'))
  assert.equal(writes.length,safe)
  await a.click('Usar versão do Drive')
  assert(a.all('dialog input').some(n=>n.value==='Nome do outro aparelho'))
  await a.click('Fechar')
  console.log('OK tentativas sem repetir o salvamento, fila, edição simultânea e conflito real')
  const last=files.get(link2.split('#')[1])
  last.permissions[1].role='writer'
  await a.click('Atualizar do Drive')
  await a.until(()=>a.document.body.textContent.includes('Confira no Drive as permissões'))
  assert(a.el('button','Compartilhar').hasAttribute('disabled'))
  assert.equal(writes.length,safe)
  assert(guestRequests.every(x=>x.startsWith(home)||x.startsWith('https://docs.google.com/spreadsheets/d/')))
  console.log('OK erros e conflitos')
  last.permissions[1].role='reader'
  await a.click('Tentar novamente')
  await a.published()
  const safeProfile=writes.length
  const profileFile=[...files.values()].find(f=>f.name==='perfil.carnidex.json')
  await a.click('Personalizar')
  profileFile.body=JSON.stringify({...JSON.parse(profileFile.body),nome:'Remoto'})
  increment(profileFile)
  await a.fill('Nome da coleção','Outra')
  await a.submit()
  assert(a.el('dialog').textContent.includes('Edições diferentes em nome'))
  assert.equal(writes.length,safeProfile)
  await a.click('Fechar')
  await a.click('Atualizar do Drive')
  await a.published()
  await a.click('Personalizar')
  await a.fill('TikTok','https://evil.example/@bad')
  await a.submit()
  assert(a.el('dialog').textContent.includes('Confira o TikTok'))
  await a.click('Fechar')
  await a.click('Personalizar')
  await a.fill('TikTok','')
  await a.submit()
  await a.published()
  b=await render(link2,true)
  assert.equal(b.all('.contacts').length,0)
  console.log('OK conflito de perfil, link inválido, remoção de todos os contatos')
  await a.click('Nova planta')
  await a.fill('Nome científico ou identificação','Sarracenia rubra')
  await a.submit()
  await a.until(()=>a.all('article').length===5)
  await a.published()
  await a.click('Atualizar do Drive')
  assert.equal(a.all('article').length,5)
  b=await render(link2,true)
  assert.equal(b.all('article').length,5)
  await a.click('Abrir Sarracenia rubra')
  await a.click('Editar')
  await a.click('Excluir')
  await a.until(()=>a.all('article').length===4)
  await a.published()
  assert.equal(a.all('article').length,4)
  b=await render(link2,true)
  assert.equal(b.all('article').length,4)
  console.log('OK criação e exclusão')
  const record=JSON.parse(plants[0].body)
  record.fotos=Array(240).fill(record.fotos[0])
  plants[0].body=JSON.stringify(record); increment(plants[0])
  await a.click('Atualizar do Drive')
  await a.published()
  await a.click('Compartilhar')
  await a.until(()=>a.el('#share-link'))
  b=await render(link2,true)
  await b.until(()=>b.all('article').length===4 && !b.el('[role=status]'))
  assert(writes.some(([m])=>m==='PUT'))
  console.log('OK coleção grande com envio retomável, múltiplas páginas',last.body.length)
  last.body=last.body.replace('cd1_','bad_')
  b=await render(link2,true)
  assert(b.el('h1').textContent.includes('Catálogo indisponível'))
  console.log('OK bloqueio de cópia inválida')
  assert.deepEqual(folder.permissions,[owner])
  assert(photos.concat(plants).every(f=>f.permissions.length===1))
  console.log('OK permissões dos originais inalteradas')
  // Independent account layout: nine old records, no photos, no sale field.
  files.clear()
  files.set(folder.id,folder)
  const originals=[]
  for(let i=0;i<9;i++){
    const name='SAR-00'+(i+1),id='legacy_'+i
    const body=JSON.stringify({id,nome:'Planta '+(i+1),codigo:name,fotos:[],mae:i===8?'legacy_2':'',data:'2024-09-18',tipoData:i%2?'Germinação':'Aquisição'})
    originals.push(body)
    files.set(id,{id,ownedByMe:true,trashed:false,name:name+'.planta.json',body,version:'1',mimeType:'application/json',parents:[folder.id]})
  }
  const start=writes.length
  const empty=await render(home)
  await empty.click('Entrar com Google')
  assert.equal(empty.all('article').length,9)
  assert.equal(empty.el('.forSale').textContent.trim(),'À venda 0')
  await empty.click('Compartilhar')
  await empty.click('Publicar e gerar link')
  await empty.until(()=>empty.el('#share-link'))
  const visitor=await render(empty.el('#share-link').value,true)
  assert.equal(visitor.all('article').length,9)
  assert.equal(visitor.all('.contacts').length,0)
  assert.equal(writes.length-start,2)
  for(let i=0;i<9;i++)assert.equal(files.get('legacy_'+i).body,originals[i])
  await empty.click('Fechar')
  await empty.click('Abrir Planta 9')
  assert(empty.el('dialog').textContent.includes('Aquisição em 18/09/2024'))
  await empty.click('Editar')
  const sale=empty.el('[type=checkbox]')
  sale.checked=true;await empty.click(sale);await empty.submit()
  await empty.published()
  assert.equal(JSON.parse(files.get('legacy_8').body).mae,'legacy_2')
  assert.equal(JSON.parse(files.get('legacy_8').body).tipoData,'Aquisição')
  for(let i=0;i<8;i++)assert.equal(files.get('legacy_'+i).body,originals[i])
  console.log('OK nove fichas antigas sem fotos, datas e vínculos preservados')
  const sharedSheet=Array.from(files.values()).find(x=>x.appProperties?.carnidexPublic)
  const sharedBody=sharedSheet.body
  await empty.click('Abrir Planta 9')
  await empty.click('Editar')
  await empty.fill('Nome científico ou identificação','Não publicar após revogação')
  await empty.submit()
  await empty.click('Compartilhar')
  await empty.click('Desativar link')
  await pause(480)
  assert.deepEqual(sharedSheet.permissions,[owner])
  assert.equal(sharedSheet.body,sharedBody)
  assert(!/drive\.file|sessionStorage|googleapis.com\/drive|access_token|saveDrive|PublicQueue/.test(js('catalogo.js')))
  console.log('OK revogação durante a fila e isolamento da página pública')
}
run().then(()=>process.exit(0)).catch(e=>{console.error(e);process.exit(1)})
