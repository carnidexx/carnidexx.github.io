export type Photo = {fileId?: string, url?: string, date: string}
export const blank = {id:'', nome:'', codigo:'', tipo:'Espécie', mae:'', pai:'', clone:'', origem:'', tipoData:'', data:'', notas:'', status:'Em cultivo', aVenda:false, fotos:[] as Photo[]}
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
    if(key==='fotos'||key==='aVenda') continue
    const v=input[key]??blank[key]
    if(typeof v!=='string'||v.length>(key==='notas'?3000:160)) throw Error('Campo inválido na ficha.')
    p[key]=v
  }
  p.aVenda=input.aVenda===true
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

export const emptyProfile = { nome: '', instagram: '', tiktok: '', whatsapp: '' }
export type Profile = typeof emptyProfile
export const title = (p: Profile) => p.nome || 'Minha coleção'
export const date = (s: string) => (s || '').split('-').reverse().join('/')
export const today = () => new Date().toLocaleDateString('sv-SE')

function account(value: string, site: 'instagram' | 'tiktok' | 'whatsapp') {
  let s = value.trim()
  if (!s) return ''
  const label = {instagram: 'Instagram', tiktok: 'TikTok', whatsapp: 'WhatsApp'}[site]
  const invalid = () => { throw Error('Confira o ' + label + (site === 'whatsapp'
    ? '. Use o número com DDD ou o link wa.me.' : '. Informe o @usuário ou o link do perfil.')) }
  if (s.includes('/')) {
    let u: URL
    try { u = new URL(/^https?:\/\//i.test(s) ? s : 'https://' + s) } catch { return invalid() }
    if (!['http:', 'https:'].includes(u.protocol) || u.username || u.password || u.port) return invalid()
    const host = u.hostname.replace(/^www\./, '')
    s = u.pathname.replace(/^\//, '').replace(/\/$/, '')
    if (site === 'whatsapp') {
      if (['api.whatsapp.com','whatsapp.com'].includes(host) && s==='send') s = u.searchParams.get('phone') || ''
      else if (host !== 'wa.me') return invalid()
      s = '+' + s.replace(/^\+/, '')
    } else if (host !== site + '.com' || (site === 'tiktok' && !s.startsWith('@'))) return invalid()
  }
  if (site === 'whatsapp') {
    if (!/^\+?[\d ().-]+$/.test(s)) return invalid()
    let digits = s.replace(/\D/g, '')
    if (!s.startsWith('+')) {
      if ([10,11].includes(digits.length)) digits = '55' + digits
      else if (!digits.startsWith('55')) return invalid()
    }
    if (!/^[1-9]\d{7,14}$/.test(digits) || (digits.startsWith('55') && !/^55[1-9]\d{9,10}$/.test(digits))) return invalid()
    return '+' + digits
  }
  s = s.replace(/^@/, '')
  if (!/^[a-zA-Z0-9_.]+$/.test(s) || s.endsWith('.') || s.includes('..') ||
      s.length > (site === 'instagram' ? 30 : 24)) return invalid()
  return s
}

export function normalize(p: Profile): Profile {
  const nome = p.nome.trim()
  if (nome.length > 80) throw Error('O nome deve ter até 80 caracteres.')
  return {nome, instagram: account(p.instagram, 'instagram'),
    tiktok: account(p.tiktok, 'tiktok'), whatsapp: account(p.whatsapp, 'whatsapp')}
}

// Never take arbitrary hrefs, external images or HTML from a shared file.
export function contacts(p: Profile) {
  return [
    {name: 'WhatsApp', href: p.whatsapp && 'https://wa.me/' + p.whatsapp.slice(1)},
    {name: 'Instagram', href: p.instagram && 'https://www.instagram.com/' + p.instagram + '/'},
    {name: 'TikTok', href: p.tiktok && 'https://www.tiktok.com/@' + p.tiktok}
  ].filter(link => link.href)
}
