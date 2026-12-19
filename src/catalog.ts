export type Photo = {fileId?: string, url?: string, date: string}
export const blank = {id:'', nome:'', codigo:'', tipo:'Espécie', mae:'', pai:'', clone:'', origem:'', tipoData:'', data:'', notas:'', status:'Em cultivo', fotos:[] as Photo[]}
export type Plant = typeof blank
export const types = ['Espécie','Híbrido','Indefinido']
export const statuses = ['Em cultivo','Só referência','Arquivada']
export const dateTypes = ['Aquisição','Germinação','Multiplicação']
export const fold = (s:string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()
export const byCode = (a:Plant,b:Plant) => a.codigo.localeCompare(b.codigo,'pt-BR',{numeric:true,sensitivity:'base'})
export const parents = (p:Plant) => [p.mae,p.pai,p.clone].filter(Boolean)
export function nextCode(rows:Plant[]) {
  const codes = new Set(rows.map(p=>fold(p.codigo)))
  let n=rows.length+1
  while(codes.has('sar-'+String(n).padStart(3,'0'))) n++
  return 'SAR-'+String(n).padStart(3,'0')
}
export function matches(p:Plant, query:string, map:Map<string,Plant>) {
  if (!query.trim()) return true
  const relatives = parents(p).map(id=>map.get(id)).map(r=>r ? r.codigo+' '+r.nome : '')
  return fold([p.nome,p.codigo,p.origem,p.notas,...relatives].join(' ')).includes(fold(query))
}
export function cross(p:Plant,map:Map<string,Plant>) {
  const name = (id:string) => map.get(id)?.nome || (id?'Ficha ausente':'?')
  return p.clone ? 'Divisão de '+name(p.clone) : p.mae||p.pai ? name(p.mae)+' × '+name(p.pai) : ''
}
const validId = (s:unknown) => typeof s==='string' && /^[a-z0-9_-]{1,160}$/i.test(s)
export const validJpeg = (s:unknown) => typeof s==='string' && s.startsWith('data:image/jpeg;base64,/9j/') && !/[^A-Za-z0-9+/=]/.test(s.slice(23))
export function readPlant(input:any,backup=false):Plant {
  if (!input || !validId(input.id) || !Array.isArray(input.fotos)) throw Error('Ficha inválida.')
  const p={...blank}
  for(const key of Object.keys(blank) as (keyof Plant)[]) {
    if(key==='fotos') continue
    const v=input[key]??blank[key]
    if(typeof v!=='string'||v.length>(key==='notas'?3000:160)) throw Error('Campo inválido na ficha.')
    p[key]=v
  }
  p.nome=p.nome.trim()
  p.codigo=p.codigo.trim()
  if(!dateTypes.includes(p.tipoData))p.tipoData=''
  if(!p.nome||!p.codigo||parents(p).some(id=>!validId(id))||(p.clone&&(p.mae||p.pai))) throw Error('Identificação ou vínculos inválidos.')
  if(backup&&(!types.includes(p.tipo)||!statuses.includes(p.status))) throw Error('Tipo ou situação desconhecida no backup.')
  p.fotos=input.fotos.map((f:any)=>{
    const date=typeof f?.date==='string'?f.date.slice(0,10):''
    if(backup) {
      if(!validJpeg(f?.url)) throw Error('Foto inválida no backup de '+p.codigo+'. Use o JSON completo gerado pelo CarniDex.')
      return {date,url:f.url}
    }
    return {date,fileId:validId(f?.fileId)?f.fileId:''}
  })
  return p
}
export function validate(p:Plant,rows:Plant[],remove=false){
  if(!p.codigo.trim()||!p.nome.trim()) throw Error('Preencha nome e código.')
  const others=rows.filter(x=>x.id!==p.id)
  if(remove){
    if(others.some(x=>parents(x).includes(p.id))) throw Error('Desvincule os descendentes antes de excluir.')
    return
  }
  if(others.some(x=>fold(x.codigo)===fold(p.codigo))) throw Error('Código já cadastrado. Escolha outro código.')
  if(p.clone&&(p.mae||p.pai)) throw Error('Escolha uma divisão ou um cruzamento.')
  const map = new Map(rows.map(x=>[x.id,x])), done=new Set<string>(), seen=new Set([p.id])
  function visit(id:string) {
    if(done.has(id))return
    const parent=map.get(id)
    if(!parent || seen.has(id)) throw Error('Revise os vínculos. Uma planta não pode ser sua própria ancestral e todos os parentes precisam de ficha.')
    seen.add(id)
    parents(parent).forEach(visit)
    seen.delete(id)
    done.add(id)
  }
  parents(p).forEach(visit)
}

export function planImport(input:unknown,rows:Plant[]){
  if(!Array.isArray(input)||!input.length) throw Error('Escolha um backup JSON do CarniDex com pelo menos uma planta.')
  const existing=new Map(rows.map(x=>[x.id,x])), codes=new Map(rows.map(x=>[fold(x.codigo),x.id]))
  const savedIds=new Set<string>(), savedCodes=new Set<string>(), pending=new Map<string,Plant>()
  let skipped=0
  for(const raw of input){
    const p=readPlant(raw,true), code=fold(p.codigo)
    if(savedIds.has(p.id)||savedCodes.has(code))throw Error('Há fichas duplicadas no backup. Confira o código '+p.codigo+'.')
    savedIds.add(p.id)
    savedCodes.add(code)
    if(existing.has(p.id)){ skipped++;continue }
    if(codes.has(code)) throw Error('O código '+p.codigo+' já pertence a outra planta. Resolva o conflito antes de importar.')
    pending.set(p.id,p)
  }
  const added:Plant[]=[], visiting=new Set<string>()
  function add(id:string){
    if(existing.has(id)) return
    const p=pending.get(id)
    if(!p||visiting.has(id)) throw Error('O backup tem vínculos ausentes ou circulares. Confira a genealogia antes de importar.')
    visiting.add(id)
    parents(p).forEach(add)
    visiting.delete(id)
    validate(p,Array.from(existing.values()))
    added.push(p)
    existing.set(id,p)
  }
  pending.forEach(p=>add(p.id))
  return {added,skipped,photos:added.reduce((n,p)=>n+p.fotos.length,0)}
}
