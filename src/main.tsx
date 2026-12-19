import {createRoot} from 'react-dom/client'
import {login,load,saveDrive} from './drive'
'use client'
import {useState,useEffect,useRef} from 'react'
import {Leaf,Network,LayoutGrid,Search,Plus,SlidersHorizontal,Rows3,Download,Camera,X,Flower2,Pencil,Trash2,Star,BookOpen,Check} from 'lucide-react'
type Photo={url:string,date:string}
const blank={id:'',nome:'',codigo:'',tipo:'Espécie',mae:'',pai:'',clone:'',origem:'',data:'',notas:'',status:'Em cultivo',fotos:[] as Photo[]}
type Plant=typeof blank
const samples=['× moorei','leucophylla','flava','purpurea'].map((name,i)=>({...blank,id:String(i),nome:'Sarracenia '+name,codigo:'SAR-00'+(i+1),tipo:i?'Espécie':'Híbrido',mae:i?'':'1',pai:i?'':'2',fotos:[{url:'./plant'+[2,0,1,3][i]+'.jpg',date:''}]}))
const today=()=>new Date().toLocaleDateString('sv-SE')
const date=(s:string)=>s.split('-').reverse().join('/')
async function resize(file:File){
 const img=await createImageBitmap(file),c=document.createElement('canvas'),scale=Math.min(1,1600/Math.max(img.width,img.height))
 c.width=img.width*scale;c.height=img.height*scale;c.getContext('2d')!.drawImage(img,0,0,c.width,c.height);img.close()
 return c.toDataURL('image/jpeg',.87)
}
function PhotoBox({p}:{p:Plant}){return p.fotos[0]?<img src={p.fotos[0].url} alt={p.nome}/>:<div className="placeholder"><Flower2 size={46}/></div>}
export default function Home(){
 const [rows,setRows]=useState<Plant[]>([]),[demo,setDemo]=useState(true),[loading,setLoading]=useState(true),[offline,setOffline]=useState(false)
 const [tree,setTree]=useState(false),[focus,setFocus]=useState('0'),[list,setList]=useState(false),[q,setQ]=useState(''),[filter,setFilter]=useState('Todos'),[filters,showFilters]=useState(false)
 const [modal,setModal]=useState(''),[draft,set]=useState(blank),[idx,index]=useState(0),[error,err]=useState(''),[busy,wait]=useState(false)
 const dlg=useRef<HTMLDialogElement>(null)

 const [account,accountSet]=useState(''),[message,msg]=useState('')
 async function sync(first=false){
 wait(true);msg('')
 try{const email=first?await login():account;const a=await load();setRows(a);accountSet(email);setDemo(false);setFocus(a[0]?.id||'');setLoading(false);reset()}catch(e:any){msg(e.message)}finally{wait(false)}
 }
 useEffect(()=>{if(modal){dlg.current?.showModal();dlg.current?.scrollTo(0,0)}else dlg.current?.close();err('')},[modal])
 const data=demo?samples:rows,find=(id:string)=>data.find(x=>x.id===id),active=find(focus)||data[0]
 const visible=data.filter(p=>(filter==='Todos'||[p.tipo,p.status].includes(filter))&&[p.nome,p.codigo,p.origem,p.notas,find(p.mae)?.nome,find(p.pai)?.nome].join(' ').toLowerCase().includes(q.trim().toLowerCase()))
 function open(p:Plant){setFocus(p.id);set(p);index(0);setModal('view')}
 function create(){let n=rows.length+1;while(rows.some(p=>p.codigo==='SAR-'+String(n).padStart(3,'0')))n++
 set({...blank,id:crypto.randomUUID(),codigo:'SAR-'+String(n).padStart(3,'0')});setModal('edit')}
 function reset(){setFilter('Todos');setQ('');showFilters(false)}
 async function save(remove=false){
 wait(true);err('')
 try{
 const a=await saveDrive({...draft,codigo:draft.codigo.trim(),nome:draft.nome.trim(),remove},rows)
 setRows(a);setDemo(false);setModal('');setFocus(remove?a[0]?.id:draft.id);reset();if(!a.length)setTree(false)
 }catch(e:any){err(e.message)}finally{wait(false)}
 }
 async function backup(){
 wait(true);try{
 const copy=structuredClone(rows)
 for(const p of copy)for(const f of p.fotos){
 const r=await fetch(f.url);if(!r.ok)throw Error()
 const b=await r.blob();f.url=await new Promise<string>((ok,fail)=>{const fr=new FileReader();fr.onload=()=>ok(String(fr.result));fr.onerror=fail;fr.readAsDataURL(b)})
 }
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(copy)],{type:'application/json'}));a.download='CarniDex-'+today()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }catch{alert('Não foi possível exportar todas as fotos. Tente novamente.')}finally{wait(false)}
 }
 function field(k:keyof Omit<Plant,'fotos'>,label:string,options?:string[]){
 const props={value:draft[k],onChange:(e:any)=>set({...draft,[k]:e.target.value})}
 return <label>{label}{options?<select {...props}>{options.map(o=><option key={o}>{o}</option>)}</select>:<input {...props} maxLength={120} required={['nome','codigo'].includes(k)} type={k==='data'?'date':'text'}/>}</label>
 }
 function parent(k:'mae'|'pai'|'clone',label:string){return <label>{label}<select value={draft[k]} onChange={e=>set({...draft,[k]:e.target.value,...(k==='clone'&&e.target.value?{mae:'',pai:''}:{})})}><option value="">Sem vínculo</option>{rows.filter(r=>r.id!==draft.id).map(r=><option key={r.id} value={r.id}>{r.codigo} · {r.nome}</option>)}</select></label>}
 function node(p:Plant|undefined,t:string){return <button className="node" disabled={!p} onClick={()=>p&&open(p)}><small>{t}</small>{p?<><PhotoBox p={p}/><b>{p.nome}</b><small>{p.codigo}</small></>:<span>Desconhecida</span>}</button>}
 const kids=active?data.filter(r=>[r.mae,r.pai,r.clone].includes(active.id)):[]
 if(!account)return <main className="login"><img src="./plant2.jpg" alt="Sarracenia"/><h1>CarniDex</h1><p>Guarde as fotos e a genealogia das suas carnívoras no seu Google Drive.</p>{(window as any).CARNIDEX_CLIENT_ID?<><button className="primary" disabled={busy} onClick={()=>sync(true)}>{busy?'Conectando…':'Entrar com Google'}</button><small>Use a mesma conta no celular e no computador.</small></>:<p>Login do Google em configuração.</p>}<button className="outline" disabled={busy} onClick={()=>accountSet("Demonstração")}>Explorar exemplos</button>{message&&<p role="alert">{message}</p>}</main>
 return <><header><div className="wrap top"><strong><Leaf size={31}/>CarniDex</strong><nav><button className={!tree?'on':''} onClick={()=>setTree(false)}><LayoutGrid/>Coleção</button><button className={tree?'on':''} onClick={()=>setTree(true)}><Network/>Genealogia</button></nav><button className="export" onClick={()=>setModal('backup')}><Download/>Backup</button></div></header>
 <main className="wrap">
 <div className="account"><span>{account}</span>{!loading&&<button disabled={busy} onClick={()=>sync()}>Atualizar do Drive</button>}<button onClick={()=>location.reload()}>Sair</button></div>{message&&<p role="alert">{message}</p>}<div className="heading"><h1>{tree?'Árvore genealógica':'Minha coleção'}</h1>{!loading&&<button className="primary" disabled={busy||offline} onClick={create}><Plus/>Nova planta</button>}</div>
 {offline&&<p role="alert">Não foi possível acessar a coleção. <button onClick={()=>location.reload()}>Tentar novamente</button></p>}
 {!tree?<><div className="tools"><label className="search"><Search/><input placeholder="Buscar por nome ou código" value={q} onChange={e=>setQ(e.target.value)}/></label><button className="outline" onClick={()=>showFilters(!filters)}><SlidersHorizontal/>{filter==='Todos'?'Filtros':filter}</button><div className="switch"><button aria-label="Grade" className={!list?'selected':''} onClick={()=>setList(false)}><LayoutGrid/></button><button aria-label="Lista" className={list?'selected':''} onClick={()=>setList(true)}><Rows3/></button></div></div>
 {filters&&<div className="chips">{['Todos','Espécie','Híbrido','Em cultivo','Só referência','Arquivada'].map(v=><button key={v} className={filter===v?'primary':'outline'} onClick={()=>{setFilter(v);showFilters(false)}}>{v}</button>)}</div>}
 <div className="meta">{visible.length} {visible.length===1?'planta':'plantas'}{demo&&<><span>Exemplos ilustrativos</span><button disabled={loading} style={{display:loading?"none":"flex"}} onClick={()=>{localStorage.hideDemo='1';setDemo(false);reset()}}>Ocultar exemplos</button></>}</div>
 <div className={list?'list':'grid'}>{visible.map(p=><article key={p.id}><button className="cover" onClick={()=>open(p)}><PhotoBox p={p}/><span className={p.tipo==='Espécie'?'tag':'tag hybrid'}>{p.tipo}</span></button><div className="info"><button className="name" onClick={()=>open(p)}><small>{p.codigo}{p.status!=='Em cultivo'?' · '+p.status:''}</small><b>{p.nome}</b></button><button className="branch" aria-label={'Genealogia de '+p.nome} title="Ver genealogia" onClick={()=>{setFocus(p.id);setTree(true)}}><Network/></button></div></article>)}</div>
 {!visible.length&&!loading&&<div className="empty">{data.length?<button onClick={reset}>Nenhuma planta encontrada. Limpar busca e filtros</button>:<><h2>Cadastre sua primeira planta</h2><p>Comece pelas plantas que deram origem ao cruzamento.</p><button onClick={()=>{setDemo(true);setFocus('0')}}><BookOpen/>Ver exemplos</button></>}</div>}</>:active?<><select aria-label="Planta da árvore" value={active.id} onChange={e=>setFocus(e.target.value)}>{data.map(p=><option key={p.id} value={p.id}>{p.codigo} · {p.nome}</option>)}</select>
 <div className="family">{demo&&<p>Exemplo ilustrativo</p>}<div className="parents">{active.clone?node(find(active.clone),'Planta de origem'):<>{node(find(active.mae),'Planta mãe')}{node(find(active.pai),'Doadora de pólen')}</>}</div><div className="stem"/>{node(active,'Planta selecionada')}{!!kids.length&&<><h2>Descendentes e divisões</h2><div className="chips">{kids.map(r=><div key={r.id}>{node(r,r.clone?'Divisão':'Descendente')}</div>)}</div></>}</div></>:<p>Cadastre uma planta para visualizar sua genealogia.</p>}
 </main>
 <dialog ref={dlg} onCancel={e=>{if(busy)e.preventDefault();else setModal('')}}><button className="close" aria-label="Fechar" disabled={busy} onClick={()=>setModal('')}><X/></button>
 {modal==='backup'&&<><h2>Backup da coleção</h2><p>Baixe um arquivo JSON com as fichas, os vínculos e as fotos salvas. Os exemplos ficam de fora.</p>{rows.length?<button className="primary" disabled={busy} onClick={backup}><Download/>{busy?'Preparando…':'Baixar backup'}</button>:<p>Adicione sua primeira planta para fazer o backup.</p>}</>}
 {modal==='view'&&<><small>{draft.codigo} · {draft.tipo} · {demo?'Exemplo ilustrativo':draft.status}</small><h2>{draft.nome}</h2>{draft.fotos[idx]&&<><img className="hero" src={draft.fotos[idx].url} alt={draft.nome}/><small>{date(draft.fotos[idx].date)}</small><div className="chips">{draft.fotos.length>1&&draft.fotos.map((f,i)=><button key={i} onClick={()=>index(i)}><img className="thumb" src={f.url} alt={'Foto '+(i+1)}/></button>)}</div></>}
 <p>{[draft.origem,date(draft.data)].filter(Boolean).join(' · ')}</p><p>{draft.notas}</p>
 <div className="chips"><button className="primary" onClick={()=>{setTree(true);setModal('');window.scrollTo(0,0)}}><Network/>Ver genealogia</button>{!demo&&<button className="outline" onClick={()=>setModal('edit')}><Pencil/>Editar</button>}</div>
 {(draft.mae||draft.pai||draft.clone)&&<div className="parents">{draft.clone?node(find(draft.clone),'Origem'):<>{node(find(draft.mae),'Planta mãe')}{node(find(draft.pai),'Doadora de pólen')}</>}</div>}</>}
 {modal==='edit'&&<form onSubmit={e=>{e.preventDefault();save()}}><h2>{rows.some(x=>x.id===draft.id)?'Editar planta':'Nova planta'}</h2>
 {field('nome','Nome científico ou identificação')}<div className="pair">{field('codigo','Código')}{field('tipo','Tipo',['Espécie','Híbrido','Indefinido'])}</div>
 <label className="upload"><Camera/>Adicionar fotos<input hidden type="file" accept="image/*" multiple onChange={async e=>{const files=Array.from(e.target.files||[]);e.target.value='';wait(true);try{const fotos=[...draft.fotos];for(const file of files)fotos.push({url:await resize(file),date:today()});set({...draft,fotos})}catch{err('Não foi possível ler a foto. Tente um arquivo JPG.')}finally{wait(false)}}}/></label>
 {draft.fotos.map((f,i)=><div key={i} className="photoedit"><img className="thumb" alt={'Foto '+(i+1)} src={f.url}/><input aria-label="Data da foto" type="date" value={f.date} onChange={e=>set({...draft,fotos:draft.fotos.map((x,j)=>i===j?{...x,date:e.target.value}:x)})}/><button type="button" title="Usar como capa" onClick={()=>set({...draft,fotos:[f,...draft.fotos.filter(x=>x!==f)]})}><Star fill={!i?'currentColor':'none'}/></button><button type="button" aria-label="Remover foto" onClick={()=>set({...draft,fotos:draft.fotos.filter(x=>x!==f)})}><X/></button></div>)}
 {field('status','Situação',['Em cultivo','Só referência','Arquivada'])}
 <small>Remover uma foto da ficha mantém o arquivo no Drive.</small><h3>Genealogia</h3><small>Cadastre os pais primeiro. Use “Só referência” para exemplares de outros cultivadores.</small>
 {parent('clone','Divisão de rizoma de')}{!draft.clone&&<>{parent('mae','Planta mãe (sementes)')}{parent('pai','Doadora de pólen')}</>}
 {field('origem','Origem ou cultivador')}{field('data','Data de aquisição ou germinação')}
 <label>Observações<textarea maxLength={3000} value={draft.notas} onChange={e=>set({...draft,notas:e.target.value})}/></label>
 <div className="chips"><button disabled={busy} className="primary"><Check/>{busy?'Processando…':'Salvar planta'}</button>{rows.some(x=>x.id===draft.id)&&<button type="button" disabled={busy} onClick={()=>{if(confirm('Mover a ficha para a lixeira? As fotos serão mantidas no Drive.'))save(true)}}><Trash2/>Excluir</button>}</div></form>}
 {error&&<p role="alert">{error}</p>}</dialog></>
}

createRoot(document.getElementById('root')!).render(<Home/>)
