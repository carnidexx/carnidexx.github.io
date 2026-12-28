import {forgetSession,readSession,rememberSession} from './session'
import {emptyProfile,normalize,type Profile,readPlant,validJpeg,validate,type Photo,type Plant} from './catalog'
export const base='https://www.googleapis.com/drive/v3/files'
type FileInfo={id:string,name:string,version:string}
const profileName='perfil.carnidex.json'
let profileFile:FileInfo|undefined, savedProfile:Record<string,unknown>|undefined
const uploadBase='https://www.googleapis.com/upload/drive/v3/files'
let token='', folder=''
let meta=new Map<string,FileInfo>(), cache=new Map<string,Plant>(), index:FileInfo[]=[]
let sent=new WeakMap<Photo,string>()
const previews=new Map<string,string>(), pending=new Map<string,Promise<string>>()
export class DriveError extends Error {
  constructor(message:string,public kind='other'){super(message)}
}
function errorFor(status:number) {
  if(status===401) return new DriveError('Sua sessão expirou. Reconecte a mesma conta para continuar.','auth')
  if(status===404) return new DriveError('Arquivo não encontrado no Drive.','missing')
  if(status===403) return new DriveError('O Drive recusou a operação. Verifique as permissões e o espaço disponível.')
  return new DriveError('O Drive não respondeu como esperado ('+status+'). Tente novamente.')
}
async function request(url:string, init:RequestInit={}, auth=token) {
  if(!auth||new URL(url).origin!=='https://www.googleapis.com')throw new DriveError('Reconecte o Drive.','auth')
  let r:Response
  try{ r=await fetch(url,{...init,headers:{...init.headers,Authorization:'Bearer '+auth},cache:'no-store'}) }
  catch{throw new DriveError('Sem conexão com o Drive. Confira sua internet e tente novamente.')}
  if(r.status===401&&auth===token)logout()
  if(!r.ok)throw errorFor(r.status)
  return r
}
export async function api(url:string,init?:RequestInit){
  const r=await request(url,init)
  return r.status===204?null:r.json()
}
export async function list<T=FileInfo>(q:string,fields='id,version,name') {
  const params=new URLSearchParams({q:q+" and trashed=false and 'me' in owners",fields:'nextPageToken,incompleteSearch,files('+fields+')',pageSize:'1000'})
  const items:T[]=[]
  for(;;){
    const page=await api(base+'?'+params)
    if(page.incompleteSearch)throw Error('O Drive retornou uma lista parcial. Atualize novamente.')
    items.push(...page.files)
    if(!page.nextPageToken)return items
    params.set('pageToken',page.nextPageToken)
  }
}
export function logout(){
  token=''
  forgetSession()
}
async function accountOf(access:string){
  const info=await (await request('https://www.googleapis.com/drive/v3/about?fields=user(emailAddress)',{},access)).json()
  const email=info.user?.emailAddress
  if(typeof email!=='string'||!email)throw new DriveError('Não foi possível confirmar a conta do Drive.','auth')
  return email
}
export async function resumeLogin(){
  const saved=await readSession()
  if(!saved)throw errorFor(401)
  try{
    // No collection requests until Google confirms the original account.
    const email=await accountOf(saved.access)
    if(email!==saved.email||saved.expires<=Date.now())throw errorFor(401)
    token=saved.access
    return email
  }catch(e){
    if(e instanceof DriveError&&e.kind==='auth')logout()
    throw e
  }
}
export function login(expected=''):Promise<{email:string,remembered:boolean}>{
  return new Promise((resolve,reject)=>{
    const w=window as any
    if(!w.CARNIDEX_CLIENT_ID||!w.google?.accounts?.oauth2)return reject(Error('Aguarde o Google carregar e tente novamente.'))
    w.google.accounts.oauth2.initTokenClient({
      client_id:w.CARNIDEX_CLIENT_ID,scope:'https://www.googleapis.com/auth/drive.file',
      error_callback:()=>reject(Error('Login interrompido.')),callback:async(r:any)=>{
        if(!r.access_token)return reject(Error('Acesso não autorizado.'))
        try{
          const expires=Date.now()+Number(r.expires_in)*1000
          const email=await accountOf(r.access_token)
          if(expected&&email!==expected)throw Error('Use a mesma conta da coleção para continuar.')
          token=r.access_token
          if(!expected){folder='';profileFile=undefined;savedProfile=undefined;meta.clear();cache.clear();index=[];sent=new WeakMap();clearPhotos()}
          const remembered=await rememberSession({access:token,email,expires})
          resolve({email,remembered})
        }catch(e){reject(e)}
      }
    }).requestAccessToken({prompt:'select_account'})
  })
}
export async function pool<A,B>(items:A[],task:(a:A)=>Promise<B>,limit=5){
  const out=new Array<B>(items.length)
  let at=0,failed=false
  await Promise.all(Array.from({length:Math.min(items.length,limit)},async()=>{
    while(!failed&&at<items.length){
      const i=at++
      try{out[i]=await task(items[i])}catch(e){failed=true;throw e}
    }
  }))
  return out
}
async function records(check=false,includeProfile=false){
  if(check||!folder){
    const folders=await list("appProperties has { key='carnidex' and value='v1' } and mimeType='application/vnd.google-apps.folder'")
    if(folders.length>1)throw Error('Há duas pastas CarniDex. Confira o Drive antes de continuar.')
    if(folder&&folder!==folders[0]?.id)throw Error('A pasta CarniDex mudou. Confira a lixeira do Drive antes de entrar novamente.')
    if(!folders.length)return []
    folder=folders[0].id
  }
  return (await list("'"+folder+"' in parents and mimeType='application/json'")).filter(x=>x.name.endsWith('.planta.json') || (includeProfile && x.name===profileName))
}
export function versionOf(id:string){
  const file=meta.get(id)
  return file ? file.id+':'+file.version : undefined
}
export async function load(){
  const all=await records(true,true)
  const files=all.filter(f=>f.name.endsWith('.planta.json'))
  const fresh=new Map<string,Plant>(), next=new Map<string,FileInfo>()
  const data=await pool(files,async file=>{
    const key=file.id+':'+file.version
    if(cache.has(key))return cache.get(key)!
    let raw
    try{raw=await api(base+'/'+file.id+'?alt=media')}
    catch(e){if(e instanceof SyntaxError||e instanceof DriveError&&e.kind==='missing')return null;throw e}
    try{return readPlant(raw)}catch{return null}
  })
  const rows:Plant[]=[], problems:string[]=[]
  data.forEach((p,i)=>{
    const file=files[i]
    if(!p||next.has(p.id)){problems.push(file.name);return}
    next.set(p.id,file)
    fresh.set(file.id+':'+file.version,p)
    rows.push(p)
  })
  cache=fresh
  meta=next
  index=files
  const profiles=all.filter(f=>f.name===profileName)
  let profile=emptyProfile,profileError=''
  profileFile=profiles[0]
  savedProfile=undefined
  try{
    if(profiles.length>1)throw Error('Perfil duplicado.')
    const raw=profileFile?await api(base+'/'+profileFile.id+'?alt=media'):{}
    if(profileFile&&raw.format!=='CarniDex/profile/1')throw Error('Perfil incompatível.')
    profile=normalize({...emptyProfile,...raw})
    savedProfile=raw
  }catch{
    profileError='Não foi possível ler o perfil. Confira o arquivo de perfil e atualize do Drive. As fichas continuam acessíveis.'
  }
  return {rows,problems,profile,profileError}
}
let running=0
const queue:Array<()=>void>=[]
async function limited<T>(fn:()=>Promise<T>){
  if(running>=4)await new Promise<void>(resolve=>queue.push(resolve))
  else running++
  try{return await fn()}finally{const wake=queue.shift();if(wake)wake();else running--}
}
function clearPhotos(){
  for(const url of previews.values()) URL.revokeObjectURL(url)
  previews.clear()
  pending.clear()
}
export function photoUrl(f:Photo):Promise<string>{
  if(f.url)return Promise.resolve(f.url)
  const id=f.fileId||''
  if(!/^[\w-]+$/.test(id))return Promise.reject(new DriveError('Foto sem referência.','missing'))
  if(previews.has(id))return Promise.resolve(previews.get(id)!)
  if(!pending.has(id))pending.set(id,limited(async()=>{
    const blob=await (await request(base+'/'+id+'?alt=media')).blob()
    if(!blob.type.startsWith('image/'))throw Error('Foto inválida.')
    const url=URL.createObjectURL(blob)
    previews.set(id,url)
    return url
  }).finally(()=>pending.delete(id)))
  return pending.get(id)!
}
async function write(name:string,blob:Blob,id=''):Promise<FileInfo>{
  const boundary='carni'+crypto.randomUUID()
  const body=new Blob(['--'+boundary+'\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n',JSON.stringify(id?{name}:{name,parents:[folder]}),'\r\n--'+boundary+'\r\nContent-Type: '+blob.type+'\r\n\r\n',blob,'\r\n--'+boundary+'--'],{type:'multipart/related; boundary='+boundary})
  const result=await api('https://www.googleapis.com/upload/drive/v3/files'+(id?'/'+id:'')+'?uploadType=multipart&fields=id,version',{method:id?'PATCH':'POST',body})
  return {...result,name}
}
async function unchanged(profile=false){
  const entries=await records(true,profile)
  if(profile){
    const profiles=entries.filter(f=>f.name===profileName)
    if(!savedProfile||(profileFile?profiles.length!==1||profiles[0].id!==profileFile.id||profiles[0].version!==profileFile.version:profiles.length>0))
      throw new DriveError('O perfil mudou em outro dispositivo. Atualize do Drive antes de salvar.','conflict')
  }
  const files=entries.filter(f=>f.name.endsWith('.planta.json'))
  const versions=new Map(files.map(x=>[x.id,x.version]))
  if(files.length!==index.length||index.some(x=>x.version!==versions.get(x.id)))throw new DriveError('A coleção mudou em outro dispositivo. Atualize para continuar.','conflict')
}
export async function saveDrive(p:Plant,rows:Plant[],remove=false):Promise<Plant[]>{
  if(!token)throw new DriveError('Reconecte o Drive.','auth')
  validate(p,rows,remove)
  if(index.length!==meta.size)throw Error('Há fichas que não puderam ser lidas. Confira o Drive antes de salvar.')
  await unchanged()
  const old=meta.get(p.id)
  const others=rows.filter(x=>x.id!==p.id)
  if(remove){
    if(!old)throw Error('A ficha já não está na coleção.')
    await api(base+'/'+old.id,{method:'PATCH',headers:{'Content-Type':'application/json'},body:'{"trashed":true}'})
    meta.delete(p.id)
    index=index.filter(f=>f.id!==old.id)
    cache.delete(old.id+':'+old.version)
    return others
  }
  if(!folder)folder=(await api(base,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:'CarniDex',mimeType:'application/vnd.google-apps.folder',appProperties:{carnidex:'v1'}})})).id
  const fotos:Photo[]=[]
  let uploaded=false
  for(const f of p.fotos){
    let fileId=f.fileId||sent.get(f)
    if(!fileId&&f.url){
      if(!validJpeg(f.url))throw Error('Foto inválida. Adicione uma imagem em JPG.')
      const blob=await (await fetch(f.url)).blob()
      fileId=(await write(p.codigo+'-'+crypto.randomUUID()+'.jpg',blob)).id
      sent.set(f,fileId)
      previews.set(fileId,URL.createObjectURL(blob))
      uploaded=true
    }
    fotos.push({fileId:fileId||'',date:f.date})
  }
  if(uploaded)await unchanged()
  // Preserve unrecognized fields from the same verified version of an older file.
  const plant={...p,fotos}
  let stored=plant
  if(old){
    const original=await api(base+'/'+old.id+'?alt=media')
    if(original.id!==p.id||!Array.isArray(original.fotos))throw new DriveError('A ficha mudou. Atualize do Drive.','conflict')
    const byId=new Map<string,Photo>(original.fotos.map((f:Photo)=>[f.fileId||'',f] as const))
    stored={...original,...plant,fotos:fotos.map(f=>{
      const {url,...data}={...byId.get(f.fileId||''),...f}
      return data
    })}
    await unchanged()
  }
  const file=await write(p.codigo+'-'+p.id+'.planta.json',new Blob([JSON.stringify(stored)],{type:'application/json'}),old?.id)
  if(old)cache.delete(old.id+':'+old.version)
  cache.set(file.id+':'+file.version,plant)
  index=[file,...index.filter(x=>x.id!==file.id)]
  meta.set(p.id,file)
  return [plant,...others]
}

export async function exportCopy(rows:Plant[],progress:(n:number)=>void){
  await unchanged()
  let completed=0
  const missing:string[]=[]
  const parts=await pool(rows,async p=>{
    const fotos:Photo[]=[]
    for(const f of p.fotos){
      try{
        const blob=await (await fetch(await photoUrl(f))).blob()
        const url=await new Promise<string>((ok,fail)=>{
          const reader=new FileReader()
          reader.onload=()=>ok(String(reader.result))
          reader.onerror=fail
          reader.readAsDataURL(blob)
        })
        if(!validJpeg(url))throw Error('Imagem inválida.')
        fotos.push({date:f.date,url,fileId:f.fileId})
      }catch(e){
        if(e instanceof DriveError&&e.kind==='missing')missing.push(p.codigo)
        else throw e
      }
    }
    progress(++completed)
    return new Blob([JSON.stringify({...p,fotos})])
  },3)
  return {blob:new Blob(['[',...parts.flatMap((part,i)=>i?[',',part]:[part]),']'],{type:'application/json'}),missing}
}

export async function upload(metadata:object, blob:Blob, id='', fields='id,version,name') {
  const url=uploadBase+(id?'/'+id:'')
  const method=id?'PATCH':'POST'
  if (blob.size > 4800000) {
    const r=await request(url+'?uploadType=resumable&fields='+fields,{
      method,headers:{'Content-Type':'application/json','X-Upload-Content-Type':blob.type,
        'X-Upload-Content-Length':String(blob.size)},body:JSON.stringify(metadata)
    })
    const target=r.headers.get('Location')
    if(!target || !target.startsWith(uploadBase+'?') && !target.startsWith(uploadBase+'/')) throw Error('Falha ao iniciar o envio ao Drive.')
    return api(target,{method:'PUT',body:blob})
  }
  const boundary='carni'+crypto.randomUUID()
  const body=new Blob(['--'+boundary+'\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n',
    JSON.stringify(metadata),'\r\n--'+boundary+'\r\nContent-Type: '+blob.type+'\r\n\r\n',blob,'\r\n--'+boundary+'--\r\n'],
    {type:'multipart/related; boundary='+boundary})
  return api(url+'?uploadType=multipart&fields='+fields,{method,body})
}

export function folderId(){return folder}
export async function checkCurrent(){
  if(!token||!folder||index.length!==meta.size)throw Error('Atualize a coleção do Drive antes de publicar.')
  await unchanged(true)
}
export async function revision() {
  const files=[...meta.values()]
  if (profileFile) files.push(profileFile)
  const text=JSON.stringify(files.map(f=>[f.id,f.version]).sort())
  const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text))
  return Array.from(new Uint8Array(bytes),n=>n.toString(16).padStart(2,'0')).join('')
}

export async function saveProfile(input:Profile){
  if(!token||!savedProfile)throw Error('Atualize o perfil do Drive antes de salvar.')
  const p=normalize(input)
  await unchanged(true)
  if(!folder)folder=(await api(base,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:'CarniDex',mimeType:'application/vnd.google-apps.folder',appProperties:{carnidex:'v1'}})})).id
  const data={...savedProfile,format:'CarniDex/profile/1',...p}
  profileFile=await write(profileName,new Blob([JSON.stringify(data)],{type:'application/json'}),profileFile?.id)
  savedProfile=data
  return p
}
