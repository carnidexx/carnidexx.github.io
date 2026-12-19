let token='',folder=''
const base='https://www.googleapis.com/drive/v3/files'
const query=(q:string)=>new URLSearchParams({q:q+" and trashed=false and 'me' in owners",fields:'nextPageToken,files(id,version,name)',pageSize:'1000'})
async function api(url:string,init:RequestInit={}){
 const r=await fetch(url,{...init,headers:{...init.headers,Authorization:'Bearer '+token},cache:'no-store'})
 if(!r.ok)throw Error(r.status===401?'Sessão expirada. Entre novamente antes de salvar.':'Erro do Drive ('+r.status+'). Verifique a conexão e as permissões.')
 return r.json()
}
async function list(q:string){
 const a=query(q),items:any[]=[]
 do{const page=await api(base+'?'+a);items.push(...page.files);if(!page.nextPageToken)break;a.set('pageToken',page.nextPageToken)}while(true)
 return items
}
export function login():Promise<string>{
 return new Promise((resolve,reject)=>{
 const w=window as any
 if(!w.CARNIDEX_CLIENT_ID)return reject(Error('Configure o ID do Google em config.js conforme o README.'))
 if(!w.google?.accounts?.oauth2)return reject(Error('Aguarde o Google carregar ou abra no Chrome.'))
 w.google.accounts.oauth2.initTokenClient({client_id:w.CARNIDEX_CLIENT_ID,scope:'https://www.googleapis.com/auth/drive.file',error_callback:()=>reject(Error('Login interrompido.')),callback:async(r:any)=>{
 if(!r.access_token)return reject(Error('Acesso não autorizado.'))
 try{token=r.access_token;folder=''
 const info=await api('https://www.googleapis.com/drive/v3/about?fields=user(emailAddress)')
 resolve(info.user.emailAddress||'Google Drive')}catch(e){reject(e)}
 }}).requestAccessToken({prompt:'select_account'})
 })
}
const meta=new Map<string,any>(),urls=new Map<string,string>()
async function write(name:string,blob:Blob,id=''){
 const boundary='carni'+crypto.randomUUID()
 const body=new Blob(['--'+boundary+'\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n',JSON.stringify(id?{name}:{name,parents:[folder]}),'\r\n--'+boundary+'\r\nContent-Type: '+blob.type+'\r\n\r\n',blob,'\r\n--'+boundary+'--'],{type:'multipart/related; boundary='+boundary})
 return api('https://www.googleapis.com/upload/drive/v3/files'+(id?'/'+id:'')+'?uploadType=multipart&fields=id,version',{method:id?'PATCH':'POST',body})
}
async function records(){
 if(!folder){
 const folders=await list("appProperties has { key='carnidex' and value='v1' } and mimeType='application/vnd.google-apps.folder'")
 if(folders.length>1)throw Error('Há duas pastas CarniDex. Confira o Drive antes de continuar.')
 if(!folders.length)return []
 folder=folders[0].id
 }
 return list("'"+folder+"' in parents and mimeType='application/json'")
}
export async function load(){
 const files=await records(),result:any[]=[],next=new Map()
 for(const file of files.filter(x=>x.name.endsWith('.planta.json'))){
 const p=await api(base+'/'+file.id+'?alt=media')
 if(!p.id||next.has(p.id)||!Array.isArray(p.fotos))throw Error('Ficha duplicada ou inválida.')
 next.set(p.id,file)
 for(const f of p.fotos){
 if(!/^[\w-]+$/.test(f.fileId))throw Error('Referência de foto inválida.')
 if(!urls.has(f.fileId)){
 const r=await fetch(base+'/'+f.fileId+'?alt=media',{headers:{Authorization:'Bearer '+token}})
 if(!r.ok)throw Error('Foto indisponível. Verifique a lixeira do Drive e reconecte.')
 urls.set(f.fileId,URL.createObjectURL(await r.blob()))
 }
 f.url=urls.get(f.fileId)
 }
 result.push(p)
 }
 meta.clear();next.forEach((v,k)=>meta.set(k,v));return result
}
export async function saveDrive(p:any,rows:any[]){
 const {remove,...plant}=p
 if(!plant.codigo||!plant.nome)throw Error('Preencha nome e código.')
 const others=rows.filter(x=>x.id!==p.id)
 if(remove&&others.some(x=>[x.mae,x.pai,x.clone].includes(p.id)))throw Error('Desvincule os descendentes antes de excluir.')
 if(!remove&&others.some(x=>x.codigo.toUpperCase()===p.codigo.toUpperCase()))throw Error('Código já cadastrado.')
 const seen=new Set([p.id])
 function check(id:string){if(!id)return
 const item=others.find(x=>x.id===id)
 if(!item||seen.has(id))throw Error('Revise os vínculos da genealogia.')
 seen.add(id);[item.mae,item.pai,item.clone].forEach(check);seen.delete(id)}
 if(!remove)[p.mae,p.pai,p.clone].forEach(check)
 const files=(await records()).filter(x=>x.name.endsWith('.planta.json'))
 if(files.length!==meta.size||[...meta.values()].some(x=>!files.some(f=>f.id===x.id&&f.version===x.version)))throw Error('A coleção mudou em outro dispositivo. Atualize antes de editar.')
 if(!folder)folder=(await api(base,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:'CarniDex',mimeType:'application/vnd.google-apps.folder',appProperties:{carnidex:'v1'}})})).id
 const old=meta.get(p.id)
 if(remove){
 await api(base+'/'+old.id,{method:'PATCH',headers:{'Content-Type':'application/json'},body:'{"trashed":true}'})
 meta.delete(p.id);return others
 }
 const fotos=[]
 for(const f of p.fotos){
 let fileId=f.fileId
 if(!fileId){
 if(!f.url.startsWith('data:image/jpeg;base64,'))throw Error('Foto inválida.')
 const blob=await (await fetch(f.url)).blob()
 fileId=(await write(p.codigo+'-'+crypto.randomUUID()+'.jpg',blob)).id
 urls.set(fileId,URL.createObjectURL(blob))
 }
 fotos.push({fileId,date:f.date})
 }
 const file=await write(p.codigo+'-'+p.id+'.planta.json',new Blob([JSON.stringify({...plant,fotos})],{type:'application/json'}),old?.id)
 meta.set(p.id,file)
 return [{...plant,fotos:fotos.map(f=>({...f,url:urls.get(f.fileId)}))},...others]
}
