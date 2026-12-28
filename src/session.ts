// Only the owner bundle uses this module. The tab keeps an expiring, sealed
// credential. IndexedDB stores only the browser's non-exportable key.
const slot='carnidex.drive.session.v1'
const scope=new TextEncoder().encode(slot)
type Session={access:string,email:string,expires:number}
let expiry:ReturnType<typeof setTimeout>|undefined

export function hasSession(){
  try{return !!sessionStorage.getItem(slot)}catch{return false}
}

export function forgetSession(){
  clearTimeout(expiry)
  try{sessionStorage.removeItem(slot)}catch{/* Storage can be disabled. */}
}

function schedule(expires:number){
  clearTimeout(expiry)
  expiry=setTimeout(forgetSession,Math.max(0,expires-Date.now()))
}

function sessionKey(candidate?:CryptoKey):Promise<CryptoKey>{
  return new Promise((resolve,reject)=>{
    const dbRequest=indexedDB.open('carnidex-device',1)
    dbRequest.onupgradeneeded=()=>dbRequest.result.createObjectStore('keys')
    dbRequest.onerror=dbRequest.onblocked=()=>reject(Error('Armazenamento indisponível.'))
    dbRequest.onsuccess=()=>{
      const db=dbRequest.result
      try{
        // Serialize creation across tabs so a concurrent login cannot replace a key.
        const tx=db.transaction('keys',candidate?'readwrite':'readonly')
        const store=tx.objectStore('keys'), read=store.get(slot)
        read.onsuccess=()=>{if(!read.result&&candidate)store.add(candidate,slot)}
        tx.oncomplete=()=>read.result||candidate?resolve(read.result||candidate):reject(Error('Chave indisponível.'))
        tx.onabort=()=>reject(Error('Falha ao acessar a chave.'))
      }catch(e){reject(e)}finally{db.close()}
    }
  })
}

const encode=(bytes:Uint8Array)=>btoa(String.fromCharCode(...bytes))
const decode=(text:string)=>Uint8Array.from(atob(text),c=>c.charCodeAt(0))

export async function rememberSession(data:Session){
  forgetSession()
  if(!Number.isFinite(data.expires)||data.expires<=Date.now())return false
  try{
    const key=await sessionKey(await crypto.subtle.generateKey(
      {name:'AES-GCM',length:256},false,['encrypt','decrypt']))
    const iv=crypto.getRandomValues(new Uint8Array(12))
    const sealed=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:scope},
      key,new TextEncoder().encode(JSON.stringify(data)))
    sessionStorage.setItem(slot,encode(iv)+'.'+encode(new Uint8Array(sealed)))
    schedule(data.expires)
    return true
  }catch{return false} // Keep the live login usable even with browser storage blocked.
}

export async function readSession():Promise<Session|null>{
  try{
    const parts=sessionStorage.getItem(slot)?.split('.')
    if(!parts||parts.length!==2)throw Error()
    const bytes=await crypto.subtle.decrypt({name:'AES-GCM',iv:decode(parts[0]),additionalData:scope},
      await sessionKey(),decode(parts[1]))
    const data=JSON.parse(new TextDecoder().decode(bytes))
    if(typeof data?.access!=='string'||!data.access||typeof data.email!=='string'||!data.email||
       !Number.isFinite(data.expires)||data.expires<=Date.now())throw Error()
    schedule(data.expires)
    return data
  }catch{
    forgetSession()
    return null
  }
}
