import {normalize, Plant, Profile} from './catalog'
import {photoUrl, api, base, checkCurrent, folderId, list, revision, upload} from './drive'
import {chunkSize, maxChunks, readPage} from './publicData'

const mimeType='application/vnd.google-apps.spreadsheet'
const fields='id,version,trashed,ownedByMe,mimeType,appProperties,permissions(id,type,role,allowFileDiscovery)'
const conflict='O compartilhamento mudou. Atualize do Drive antes de continuar.'
const unsafe='Confira no Drive as permissões de “CarniDex • Catálogo público”. Mantenha apenas o proprietário e o acesso de leitor pelo link.'
type Permission={type:string,role:string,id:string,allowFileDiscovery?:boolean}
type Sheet={id:string,version:string,ownedByMe:boolean,trashed:boolean,mimeType:string,permissions:Permission[],
  appProperties:{carnidexPublic:string,source:string}}
export type Listing={id:string,version:string,stale:boolean}

function validate(file:Sheet) {
  if(!folderId() || file.trashed || !file.ownedByMe || file.mimeType!==mimeType ||
      file.appProperties?.carnidexPublic!==folderId() || !file.permissions?.some(p=>p.role==='owner'))throw Error(unsafe)
  const other=file.permissions.filter(p=>p.role!=='owner')
  if(other.length>1 || other.some(p=>p.type!=='anyone'||p.role!=='reader'||(p.allowFileDiscovery!==false && !(p.allowFileDiscovery==null && p.id==='anyoneWithLink'))))throw Error(unsafe)
  return other[0]
}

async function inspect(id:string):Promise<Sheet> {
  const file=await api(base+'/'+id+'?fields='+fields)
  if(file.id!==id) throw Error(conflict)
  validate(file)
  return file
}
export async function currentListing():Promise<Listing|null> {
  if(!folderId())return null
  const files=await list<Sheet>("appProperties has { key='carnidexPublic' and value='"+folderId()+"' } and mimeType='"+mimeType+"'",fields)
  const active=files.filter(validate)
  if (active.length>1) throw Error('Há mais de um catálogo público. Restrinja as cópias extras no Drive e atualize.')
  const file=active[0]
  return file?{id:file.id, version:file.version, stale:file.appProperties.source!==await revision()}:null
}
export function publicLink(listing:Listing) {
  return new URL('./catalogo.html#'+listing.id,location.href).href
}

// Only images returned by the authenticated loader may be copied. Re-encoding
// also removes metadata and prevents disclosure of Drive URLs and photo IDs.
const previews=new Map<string,string>()
async function jpeg(url:string) {
  if(!url.startsWith('blob:'))throw Error('Atualize as fotos do Drive antes de publicar.')
  if(previews.has(url))return previews.get(url)!
  const image=new Image()
  image.src=url
  await image.decode()
  const canvas=document.createElement('canvas'), scale=Math.min(1,640/Math.max(image.width,image.height))
  canvas.width=Math.max(1,Math.round(image.width*scale))
  canvas.height=Math.max(1,Math.round(image.height*scale))
  canvas.getContext('2d')!.drawImage(image,0,0,canvas.width,canvas.height)
  const data=canvas.toDataURL('image/jpeg',.76).split(',')[1]
  canvas.width=canvas.height=0
  if(!data?.startsWith('/9j/'))throw Error('Não foi possível preparar uma foto para publicação.')
  previews.set(url,data)
  return data
}
function encode(value:object) {
  const bytes=new TextEncoder().encode(JSON.stringify(value))
  let binary=''
  for(let i=0;i<bytes.length;i+=8192)binary+=String.fromCharCode(...bytes.subarray(i,i+8192))
  return btoa(binary)
}
function chunks(s:string) {
  const pieces:string[]=[]
  for(let i=0;i<s.length;i+=chunkSize)pieces.push(s.slice(i,i+chunkSize))
  return pieces
}
async function snapshot(profile:Profile, rows:Plant[]) {
  const ids=new Map(rows.map((p,i)=>[p.id,String(i+1)]))
  const data=rows.map(p=>({
    id:ids.get(p.id),nome:p.nome,codigo:p.codigo,tipo:p.tipo,status:p.status,aVenda:p.aVenda===true,
    mae:ids.get(p.mae)||'',pai:ids.get(p.pai)||'',clone:ids.get(p.clone)||'',
    fotos:p.fotos.map(f=>({date:/^\d{4}-\d{2}-\d{2}$/.test(f.date)?f.date:'',parts:0}))
  }))
  const photos=rows.flatMap((p,i)=>p.fotos.map((f,j)=>({i,j,f}))).sort((a,b)=>a.j-b.j)
  const used=new Set<string>()
  const images:string[]=[]
  for(const {i,j,f} of photos) {
    const url=await photoUrl(f)
    used.add(url)
    const parts=chunks(await jpeg(url))
    data[i].fotos[j].parts=parts.length
    images.push(...parts)
    if(images.length>maxChunks)break
  }
  for(const k of previews.keys())if(!used.has(k))previews.delete(k)
  const head=chunks(encode({format:'CarniDex/1',profile:normalize(profile),rows:data,updated:new Date().toISOString()}))
  const cells=head.concat(images), nonce=crypto.randomUUID()
  if(cells.length>maxChunks)throw Error('A cópia pública ultrapassou o limite de 76 MB. Os originais continuam no Drive.')
  // ASCII and a fixed leading letter in both columns: no user formulas, date
  // conversion or locale-dependent CSV escaping. Every chunk is versioned.
  const csv=cells.map((cell,index)=>'cd1_'+nonce+'_'+cells.length+'_'+head.length+'_'+index+',d'+cell+'\r\n')
  return {blob:new Blob(csv,{type:'text/csv'}),nonce}
}

async function verifyAnonymous(id:string,nonce:string) {
  for(const delay of [0,600,1500,3000]) {
    if(delay)await new Promise(ok=>setTimeout(ok,delay))
    try {if((await readPage(id,0,1)).revision===nonce)return} catch { /* Drive permission propagation */ }
  }
  throw Error('A leitura sem login ainda não foi confirmada. Tente atualizar o link.')
}
async function removeReader(id:string) {
  const reader=validate(await inspect(id))
  if(reader)await api(base+'/'+id+'/permissions/'+encodeURIComponent(reader.id),{method:'DELETE'})
  if(validate(await inspect(id)))throw Error('Confira o acesso à cópia pública no Drive.')
}
export async function revoke(listing:Listing) {
  // Only a separately tagged, owned spreadsheet can ever reach the ACL endpoint.
  await removeReader(listing.id)
}
export async function publish(profile:Profile,rows:Plant[],previous:Listing|null):Promise<Listing> {
  await checkCurrent()
  const {blob,nonce}=await snapshot(profile,rows)
  const current=await currentListing()
  if (current?.id!==previous?.id || current?.version!==previous?.version)throw Error(conflict)
  await checkCurrent()
  const source=await revision()
  const metadata={name:'CarniDex • Catálogo público',mimeType,
    appProperties:{carnidexPublic:folderId(),source}}
  // New sheets start private in My Drive. No permission is applied to a parent,
  // a profile, a *.planta.json, a JPEG or an ID taken from a user's data.
  if(current) {
    const original=await inspect(current.id)
    if(!validate(original) || original.version!==current.version)throw Error(conflict)
  }
  const uploaded=await upload(metadata,blob,current?.id)
  const id=uploaded.id
  if(current && current.id!==id) throw Error(conflict)
  if(!current) {
    const fresh=await inspect(id)
    if(validate(fresh))throw Error(conflict)
    try {
      await api(base+'/'+id+'/permissions?fields=id,type,role,allowFileDiscovery',{
        method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({type:'anyone',role:'reader',allowFileDiscovery:false})
      })
      if(!validate(await inspect(id)))throw Error(unsafe)
      await verifyAnonymous(id,nonce)
    } catch (error) {
      try { await removeReader(id) }
      catch { throw Error('Não foi possível confirmar a desativação. Confira o acesso à cópia “CarniDex • Catálogo público” no Drive.') }
      throw error
    }
  } else await verifyAnonymous(id,nonce)
  const file=await inspect(id)
  if (!validate(file) || file.appProperties.source!==source)throw Error(conflict)
  return {id,version:file.version,stale:false}
}
