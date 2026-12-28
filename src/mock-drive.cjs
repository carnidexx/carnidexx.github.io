// In-memory Drive and Sheets fixtures. No real credentials or network.
const assert=require('node:assert/strict')
const fs=require('node:fs')
const path=require('node:path')
const root=path.resolve(__dirname,'..')
const home='https://example.test/'
const assets=new Set(['index.html','catalogo.html','config.js','style.css','app.js','catalogo.js','plant0.jpg','plant1.jpg','plant2.jpg','plant3.jpg'])
const sheetType='application/vnd.google-apps.spreadsheet'
const folderType='application/vnd.google-apps.folder'
const files=new Map(), writes=[], errors=[], guestRequests=[]
let counter=0
const fault={public:false}
const owner={id:'private-user-id',type:'user',role:'owner'}
function add(name,mimeType,body,settings={}) {
  const file={id:'testfileabc_'+(++counter),name,mimeType,body,ownedByMe:true,version:'1',permissions:[owner],trashed:false,...settings}
  files.set(file.id,file)
  return file
}
const folder=add('CarniDex',folderType,null,{appProperties:{carnidex:'v1'}})
const photos=[0,1,2,3].map(i=>add('private-'+i+'.jpg','image/jpeg',fs.readFileSync(path.join(root,'plant'+i+'.jpg'))))
const plants=['Sarracenia × moorei','Sarracenia leucophylla','Sarracenia flava','Sarracenia purpurea'].map((nome,i)=>{
  const row={id:'private-'+i,nome,codigo:'SAR-00'+(i+1),tipo:i?'Espécie':'Híbrido',mae:i?'':'private-1',pai:i?'':'private-2',clone:'',
    origem:'origem particular',notas:'Anotação confidencial',data:'2024-07-01',tipoData:'Multiplicação',status:'Em cultivo',extra:'preservar',
    fotos:[{fileId:photos[i].id,date:'2026-01-10',extra:'metadata antiga'}]}
  if(!i)row.fotos.push({fileId:photos[3].id,date:'2026-01-11'})
  return add(row.codigo+'-'+row.id+'.planta.json','application/json',JSON.stringify(row),{parents:[folder.id]})
})
const old=plants.map(f=>f.body)
const summary=({body,...obj})=>obj
const increment=f=>f.version=String(+f.version+1)
const sessions=new Map()
async function handle(route,guest) {
  const req=route.request(),url=new URL(req.url()),parts=url.pathname.split('/'),method=req.method(),params=url.searchParams
  const json=(value,status=200)=>route.fulfill({json:value,status,headers:{'access-control-allow-origin':'*'}})
  if(guest)guestRequests.push(req.url())
  if(req.url().startsWith(home)) {
    const asset=parts.at(-1)||'index.html'
    assert(assets.has(asset),asset)
    return route.fulfill({path:path.join(root,asset)})
  }
  if(url.hostname==='docs.google.com') {
    assert.equal(method,'GET')
    assert.equal(req.headers().authorization,undefined)
    assert.equal(req.headers().cookie,undefined)
    const f=files.get(parts[3])
    if (!f||!f.permissions.some(p=>p.type==='anyone'&&p.role==='reader'))return json({},403)
    const [,a,b]=params.get('range').match(/A(\d+):B(\d+)/)
    const rows=f.body.trim().split('\r\n').slice(+a-1,+b).map(line=>({c:line.split(',').map(v=>({v}))}))
    return route.fulfill({contentType:'application/javascript',headers:{'access-control-allow-origin':'*'},
      body:'/*O_o*/\ngoogle.visualization.Query.setResponse('+JSON.stringify({status:'ok',table:{rows}})+');'})
  }
  assert.equal(guest,false,'The viewer does not access Google login or private services')
  if(url.hostname==='accounts.google.com')return route.fulfill({contentType:'application/javascript',body:
    'window.google={accounts:{oauth2:{initTokenClient:({callback})=>({requestAccessToken:()=>callback({access_token:"fake",expires_in:3599})})}}}'})
  assert.equal(url.hostname,'www.googleapis.com')
  assert.equal(req.headers().authorization,'Bearer fake')
  if(url.pathname.endsWith('/about'))return json({user:{emailAddress:'private@example.test'}})
  const id=parts[parts.indexOf('files')+1],target=files.get(id)
  if(method!=='GET')writes.push([method,url.pathname])
  if(params.get('uploadType')) {
    let metadata,body
    if(method==='PUT'){
      metadata=sessions.get(url.pathname)
      body=req.postDataBuffer()
    }else if(params.get('uploadType')==='resumable'){
      sessions.set(url.pathname,req.postDataJSON())
      return route.fulfill({headers:{Location:req.url()+'&upload_id=test','Access-Control-Expose-Headers':'Location'},status:200,body:''})
    }else{
      const raw=req.postDataBuffer().toString('latin1')
      const [meta,data]=raw.split('--'+req.headers()['content-type'].split('boundary=')[1]).slice(1,3)
      metadata=JSON.parse(Buffer.from(meta.split('\r\n\r\n')[1].trim(),'latin1').toString())
      body=Buffer.from(data.slice(data.indexOf('\r\n\r\n')+4,-2),'latin1')
    }
    if(fault.public&&metadata.mimeType===sheetType)return json({},503)
    const f=target||add(metadata.name,metadata.mimeType||(metadata.name.endsWith('jpg')?'image/jpeg':'application/json'),null)
    if(target)increment(f)
    Object.assign(f,metadata,{body:f.mimeType==='image/jpeg'?body:body.toString()})
    return json(summary(f))
  }
  if(parts.includes('permissions')) {
    assert.equal(target.mimeType,sheetType)
    assert.equal(target.appProperties.carnidexPublic,folder.id)
    if(method==='POST'){
      const permission=req.postDataJSON()
      assert.deepEqual(permission,{type:'anyone',role:'reader',allowFileDiscovery:false})
      target.permissions.push({...permission,id:'anyoneWithLink'});increment(target)
      return json(target.permissions[1])
    }
    assert.equal(method,'DELETE')
    target.permissions=target.permissions.filter(p=>p.id!==parts.at(-1))
    increment(target)
    return route.fulfill({status:204})
  }
  if(method==='GET'&&params.has('q')){
    const q=params.get('q')
    const found=[...files.values()].filter(f=>!f.trashed && (q.includes('carnidexPublic')?f.appProperties?.carnidexPublic===folder.id:
        q.includes('appProperties')?f.appProperties?.carnidex==='v1':f.parents?.includes(folder.id)&&f.mimeType==='application/json'))
    return json({files:found.map(summary)})
  }
  if(method==='GET'&&target){
    if(params.get('alt')==='media')return route.fulfill({body:target.body,contentType:target.mimeType})
    return json(summary(target))
  }
  if(method==='PATCH'&&target) {
    assert(target.name.endsWith('.planta.json'))
    Object.assign(target,req.postDataJSON());increment(target)
    return json(summary(target))
  }
  if(method==='POST'&&!id) {
    const meta=req.postDataJSON()
    assert.equal(meta.mimeType,folderType)
    const f=add(meta.name,meta.mimeType,null,meta)
    return json(summary(f))
  }
  throw Error('Unexpected route '+req.url())
}
module.exports={home,files,folder,photos,plants,old,owner,writes,errors,guestRequests,increment,handle,fault}
