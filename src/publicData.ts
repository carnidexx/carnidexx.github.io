import {blank, normalize, Profile, Plant} from './catalog'

export const pageSize = 48
export const chunkSize = 32000
export const maxChunks = 2400
const safeId = /^[A-Za-z0-9_-]{10,160}$/
const broken = 'Não foi possível ler esta versão. Atualize a página ou peça o link ao responsável.'
export type Snapshot = {profile: Profile, rows: Plant[], updated: string}
export type Section = {revision: string, total: number, metadata: number, cells: string[]}

// Fetch data as text, never as a script or JSONP. No OAuth token or cookies.
export async function readPage(id: string, start = 0, length = pageSize): Promise<Section> {
  if (!safeId.test(id)) throw Error('Link de catálogo inválido.')
  const query = new URLSearchParams({headers:'0', tqx:'out:json', range:'A'+(start+1)+':B'+(start+length), t: String(Date.now())})
  const timer = new AbortController()
  const timeout = setTimeout(() => timer.abort(), 25000)
  try {
    const r = await fetch('https://docs.google.com/spreadsheets/d/'+id+'/gviz/tq?'+query, {
      credentials:'omit', cache:'no-store', referrerPolicy:'no-referrer', signal:timer.signal
    })
    if (!r.ok) throw Error(broken)
    const text = await r.text()
    if (text.length > length * (chunkSize + 1000) + 10000) throw Error(broken)
    const response = JSON.parse(text.slice(text.indexOf('{'), text.lastIndexOf('}')+1))
    const rows = response.table?.rows
    if (response.status !== 'ok' || !Array.isArray(rows) || !rows.length || rows.length > length) throw Error(broken)
    const match = /^cd1_([a-f0-9-]{36})_(\d+)_(\d+)_\d+$/.exec(rows[0].c[0].v)
    if (!match) throw Error(broken)
    const revision = match[1], total = Number(match[2]), metadata = Number(match[3])
    if (metadata < 1 || total < metadata || total > maxChunks || rows.length !== Math.min(length, total-start)) throw Error(broken)
    const cells = rows.map((row:any, i:number) => {
      const [tag, data] = row.c
      if (tag.v !== 'cd1_'+revision+'_'+total+'_'+metadata+'_'+(start+i) ||
          typeof data.v !== 'string' || !/^d[A-Za-z0-9+/=]+$/.test(data.v) || data.v.length > chunkSize+1) throw Error(broken)
      return data.v.slice(1)
    })
    return {revision,total,metadata,cells}
  } finally { clearTimeout(timeout) }
}

export async function readCatalog(id: string, show: (v:Snapshot)=>void) {
  const first = await readPage(id)
  const {revision, total, metadata, cells} = first
  async function more() {
    const next = await readPage(id, cells.length)
    if (next.revision !== revision || total !== next.total || next.metadata !== metadata) throw Error(broken)
    cells.push(...next.cells)
  }
  while (cells.length < metadata) await more()
  const raw = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(cells.slice(0,metadata).join('')), ch=>ch.charCodeAt(0))))
  if (!Array.isArray(raw.rows) || raw.format !== 'CarniDex/1' || !Number.isFinite(Date.parse(raw.updated))) throw Error(broken)
  const profile = normalize(raw.profile)
  let count = metadata
  const rows: Plant[] = raw.rows.map((p:any, i:number) => {
    if (p.id !== String(i+1) || !Array.isArray(p.fotos) ||
        ![p.nome,p.codigo,p.tipo,p.status,p.mae,p.pai,p.clone].every(s => typeof s === 'string')) throw Error(broken)
    const fotos = p.fotos.map((f:any)=>{
      if (!Number.isSafeInteger(f.parts) || f.parts < 1 || f.parts > 64) throw Error(broken)
      count += f.parts
      return {url:'',date:typeof f.date === 'string' ? f.date : ''}
    })
    return {...blank,id:p.id,nome:p.nome,codigo:p.codigo,tipo:p.tipo,status:p.status,
      mae:p.mae,pai:p.pai,clone:p.clone,aVenda:p.aVenda===true,fotos}
  })
  if (count !== total) throw Error(broken)
  // Covers are stored first so the grid becomes usable before the gallery finishes.
  const photos = rows.flatMap((p,i)=>p.fotos.map((f,j)=>({i,j,parts:raw.rows[i].fotos[j].parts}))).sort((a,b)=>a.j-b.j)
  let cursor=metadata, completed=0
  while (true) {
    while (completed<photos.length && cursor+photos[completed].parts<=cells.length) {
      const {i,j,parts} = photos[completed++]
      const data=cells.slice(cursor,cursor+parts).join('')
      if (!data.startsWith('/9j/')) throw Error(broken)
      const plant = rows[i], fotos = plant.fotos.slice()
      fotos[j] = {...fotos[j],url:'data:image/jpeg;base64,'+data}
      rows[i] = {...plant,fotos}
      cursor += parts
    }
    show({rows:rows.slice(),profile,updated:raw.updated})
    if (cells.length === total) break
    await more()
  }
}
