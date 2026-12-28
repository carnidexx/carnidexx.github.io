import {ReactNode, useState, useEffect, useRef} from 'react'
import {Network,LayoutGrid,Search,SlidersHorizontal,Rows3,X,Flower2,Check} from 'lucide-react'
import {byCode, parents as parentIds, cross, matches, contacts, date, Plant, Profile, title} from './catalog'

function PhotoBox({p}:{p:Plant}) {
  return p.fotos[0]?.url ? <img loading="lazy" src={p.fotos[0].url} alt={p.nome}/> :
    <div className="placeholder"><Flower2/>{p.fotos.length>0 && <small>Carregando foto…</small>}</div>
}
function Sale() {return <span className="sale">À venda</span>}
function ContactLinks({profile}:{profile:Profile}) {
  const links=contacts(profile)
  if(!links.length)return null
  return <div className="contacts">{links.map(({name,href})=>
    <a key={name} href={href} target="_blank" rel="noopener noreferrer">{name}<span aria-hidden="true">↗</span></a>)}</div>
}
export function Dialog({children,close,busy=false}:{children:ReactNode,close:()=>void,busy?:boolean}) {
  const ref=useRef<HTMLDialogElement>(null)
  useEffect(()=>{
    const d=ref.current!
    d.showModal()
    d.scrollTo(0,0)
    return ()=>d.close()
  },[])
  return <dialog ref={ref} onCancel={e=>{e.preventDefault();if(!busy)close()}}>
    <button className="close" aria-label="Fechar" onClick={close}><X/></button>
    {children}
  </dialog>
}

type Props={
  rows:Plant[], profile:Profile, demo?:boolean, updated?:string, header?:ReactNode,
  tools?:ReactNode
}
export function Collection({rows,profile,demo,updated,header,tools}:Props) {
  const [tree,setTree]=useState(false), [focus,setFocus]=useState(''), [list,setList]=useState(false)
  const [q,setQ]=useState(''),[filter,setFilter]=useState('Todos'),[filters,showFilters]=useState(false)
  const [selling,setSelling]=useState(false), [show,setShow]=useState(false),[idx,index]=useState(0)
  const find=(id:string)=>rows.find(x=>x.id===id), active=find(focus)||rows[0]
  const byId=new Map(rows.map(p=>[p.id,p]))
  const [order,setOrder]=useState('Código')
  const saleCount=rows.filter(p=>p.aVenda).length
  const visible=rows.filter(p=>(!selling||p.aVenda) && (filter==='Todos'||[p.tipo,p.status].includes(filter))
    && matches(p,q,byId)).sort(order==='Código'?byCode:(a,b)=>a.nome.localeCompare(b.nome,'pt-BR')||byCode(a,b))
  const kids=active?rows.filter(r=>[r.mae,r.pai,r.clone].includes(active.id)):[]
  const photo=active?.fotos[idx]
  function reset(){setFilter('Todos');setSelling(false);setQ('');showFilters(false)}
  function open(p:Plant){setFocus(p.id);index(0);setShow(true)}
  function node(p:Plant|undefined,t:string) {
    return <button className="node" disabled={!p} onClick={()=>p&&open(p)}><small>{t}</small>
      {p?<><PhotoBox p={p}/><b>{p.nome}</b><small>{p.codigo}</small>{p.aVenda&&<Sale/>}</>:<span>Desconhecida</span>}</button>
  }
  function ancestors(p:Plant){
    const parents=parentIds
    const map=byId
    const picture=(r:Plant,_kind:string)=><span className="picture thumb"><PhotoBox p={r}/></span>
    const branches=parents(p).map(id=>map.get(id)).filter((x):x is Plant=>!!x)
    if(!branches.some(x=>parents(x).length))return null
    const group=(a:Plant,depth:number)=>{
      const links=a.clone?[[a.clone,'Origem']]:[[a.mae,'Mãe'],[a.pai,'Pólen']]
      return <ul>{links.filter(([id])=>id).map(([id,role])=>{
        const r=map.get(id)
        return <li key={role}><button type="button" onClick={()=>r&&open(r)} disabled={!r}>
          {r&&picture(r,'thumb')}<span><small>{role} · {r?.codigo||'Sem ficha'}</small>{r?.nome||'Desconhecida'}</span>
        </button>{r&&depth>1&&parents(r).length>0&&group(r,depth-1)}</li>
      })}</ul>
    }
    return <details key={p.id} className="ancestors"><summary>Avós e bisavós</summary>
      <div>{branches.map((a,i)=><section key={i}>
        <h3>{p.clone?'Planta de origem':i===0&&p.mae?'Planta mãe':'Doadora de pólen'} · {a.codigo}</h3>
        <p>{a.nome}</p>{parents(a).length?group(a,2):<small>Sem outros vínculos.</small>}
      </section>)}</div>
    </details>
  }
  function parents(p:Plant) {
    return <div className="parents">{p.clone ? node(find(p.clone),'Planta de origem') :
      <>{node(find(p.mae),'Planta mãe')}{node(find(p.pai),'Doadora de pólen')}</>}</div>
  }
  return <>
    <header><div className="wrap top"><strong>CarniDex</strong>
      <nav><button className={!tree?'on':''} onClick={()=>setTree(false)}><LayoutGrid/>Coleção</button>
        <button className={tree?'on':''} onClick={()=>setTree(true)}><Network/>Genealogia</button></nav>
      {header}
    </div></header>
    <main className="wrap">
      <div className="heading">
        <div className="identity">
          {tree && <small>{title(profile)}</small>}
          <h1>{tree?'Árvore genealógica':title(profile)}</h1>
          {!tree && <ContactLinks profile={profile}/>}
        </div>
      </div>
      {tools}
      {!tree?<><div className="tools">
        <label className="search"><Search/><input aria-label="Buscar plantas" type="search" placeholder="Buscar por nome ou código" value={q} onChange={e=>setQ(e.target.value)}/></label>
        <button className={'forSale '+(selling?'primary':'outline')} aria-pressed={selling} onClick={()=>setSelling(!selling)}>
          {selling&&<Check/>}À venda <span>{saleCount}</span>
        </button>
        <button className="outline filters" aria-expanded={filters} onClick={()=>showFilters(!filters)}><SlidersHorizontal/>{filter==='Todos'?'Filtros':filter}</button>
        <select className="order" aria-label="Ordenar plantas" value={order} onChange={e=>setOrder(e.target.value)}><option>Código</option><option>Nome A–Z</option></select>
        <div className="switch"><button aria-label="Grade" className={!list?'selected':''} onClick={()=>setList(false)}><LayoutGrid/></button>
          <button aria-label="Lista" className={list?'selected':''} onClick={()=>setList(true)}><Rows3/></button></div>
      </div>
      {filters&&<div className="chips">{['Todos','Espécie','Híbrido','Indefinido','Em cultivo','Só referência','Arquivada'].map(v=>
        <button key={v} className={filter===v?'primary':'outline'} onClick={()=>{setFilter(v);if(v==='Todos')setSelling(false);showFilters(false)}}>{v}</button>)}
        <button className={selling?'primary':'outline'} aria-pressed={selling} onClick={()=>{setSelling(!selling);showFilters(false)}}>{selling&&<Check/>}À venda</button>
      </div>}
      <div className="meta" aria-live="polite">{visible.length} {visible.length===1?'planta':'plantas'}
        {demo&&<span>Exemplos ilustrativos</span>}
        {updated&&<span>Atualizado em {new Date(updated).toLocaleDateString('pt-BR')}</span>}
        {(q||selling||filter!=='Todos')&&<button onClick={reset}>Limpar filtros</button>}
      </div>
      <div className={list?'list':'grid'}>{visible.map(p=><article key={p.id}>
        <button className="cover" aria-label={'Abrir '+p.nome} onClick={()=>open(p)}><PhotoBox p={p}/>
          <span className={p.tipo==='Espécie'?'tag':'tag hybrid'}>{p.tipo}</span>{p.aVenda&&<Sale/>}</button>
        <div className="info"><button className="name" onClick={()=>open(p)}>
          <small>{p.codigo}{p.status!=='Em cultivo'?' · '+p.status:''}</small>
          <b>{p.nome}</b>{p.aVenda&&<Sale/>}</button>
          <button className="branch" aria-label={'Genealogia de '+p.nome} title="Ver genealogia" onClick={()=>{setFocus(p.id);setTree(true)}}><Network/></button>
        </div>
      </article>)}</div>
      {!visible.length&&<div className="empty">{rows.length?<><h2>{selling?'Nenhuma planta à venda com estes filtros':'Nenhuma planta encontrada'}</h2>
        <button className="outline" onClick={reset}>Limpar busca e filtros</button></>:<p>Esta coleção ainda não tem plantas.</p>}</div>}
      </>:active?<><select aria-label="Planta da árvore" value={active.id} onChange={e=>setFocus(e.target.value)}>
        {rows.map(p=><option key={p.id} value={p.id}>{p.codigo} · {p.nome}</option>)}</select>
        <div className="family">{ancestors(active)}{demo&&<p>Exemplo ilustrativo</p>}{parents(active)}
          <div className="stem"/>{node(active,'Planta selecionada')}{cross(active,byId)&&<p className="formula">{cross(active,byId)}</p>}
          {!!kids.length&&<><h2>Descendentes e divisões</h2><div className="chips">
            {kids.map(r=><div key={r.id}>{node(r,r.clone?'Divisão':'Descendente')}</div>)}</div></>}
        </div></>:<p>Não há plantas para visualizar.</p>}
    </main>
    {show&&active&&<Dialog key={active.id} close={()=>setShow(false)}>
      <small>{active.codigo} · {active.tipo} · {demo?'Exemplo ilustrativo':active.status}</small>
      <h2>{active.nome}</h2>
      {active.aVenda&&<div className="offer"><Sale/>{profile.whatsapp&&
        <a target="_blank" rel="noopener noreferrer" href={'https://wa.me/'+profile.whatsapp.slice(1)+'?text='+encodeURIComponent('Olá! Tenho interesse em '+active.nome+' ('+active.codigo+'). Ainda está à venda?')}>Consultar pelo WhatsApp ↗</a>}</div>}
      {photo?.url?<><img className="hero" src={photo.url} alt={active.nome}/><small>{date(photo.date)}</small>
        {active.fotos.length>1&&<div className="chips">{active.fotos.map((f,i)=><button key={i} disabled={!f.url} onClick={()=>index(i)}>
          {f.url?<img className="thumb" src={f.url} alt={'Foto '+(i+1)}/>:<small>Carregando…</small>}</button>)}</div>}</>:photo&&<p>Carregando foto…</p>}
      {(active.origem||active.data)&&<p>{[active.origem,date(active.data)].filter(Boolean).join(' · ')}</p>}
      {active.notas&&<p>{active.notas}</p>}
      <div className="chips"><button className="primary" onClick={()=>{setTree(true);setShow(false);window.scrollTo(0,0)}}><Network/>Ver genealogia</button>
      </div>
      {cross(active,byId)&&<p className="formula">{cross(active,byId)}</p>}{(active.mae||active.pai||active.clone)&&parents(active)}
    </Dialog>}
  </>
}
