import {useBackdrop} from './useBackdrop'
import {ContactLinks,SocialIcon} from './Contacts'
import {hasSession} from './session'
import {createRoot} from 'react-dom/client'
import {useState,useEffect,useRef,useMemo} from 'react'
import {Network,LayoutGrid,Search,Plus,SlidersHorizontal,Rows3,Download,Camera,X,Flower2,Pencil,Trash2,Star,BookOpen,Check} from 'lucide-react'
import {saveProfile,login,logout,resumeLogin,load,saveDrive,type CollectionData,photoUrl,exportCopy,DriveError} from './drive'
import {Listing,PublicQueue,currentListing,publish,publicLink,revoke} from './sharing'
import {samples} from './demo'
import {blank,emptyProfile,type Profile,title,types,statuses,dateTypes,fold,byCode,nextCode,matches,cross,parents,planImport,type Photo,type Plant} from './catalog'

const today=()=>new Date().toLocaleDateString('sv-SE')
const time=()=>new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})
const date=(s:string)=>s.split('-').reverse().join('/')
const labelOf=(p:Plant)=>p.codigo+' · '+p.nome
const count=(n:number,item:string)=>n+' '+item+(n===1?'':'s')
const orders=['Nome A–Z','Código','Data mais recente','Data mais antiga']
const sortBy=(order:string)=>(a:Plant,b:Plant)=>{
  if(order===orders[1])return byCode(a,b)
  if(order===orders[0])return a.nome.localeCompare(b.nome,'pt-BR',{sensitivity:'base'})||byCode(a,b)
  if(!a.data||!b.data)return Number(!a.data)-Number(!b.data)||byCode(a,b)
  return (order===orders[2]?-1:1)*a.data.localeCompare(b.data)||byCode(a,b)
}
async function resize(file:File){
  const img=await createImageBitmap(file)
  try{
    const c=document.createElement('canvas'),scale=Math.min(1,1600/Math.max(img.width,img.height))
    c.width=Math.max(1,Math.round(img.width*scale))
    c.height=Math.max(1,Math.round(img.height*scale))
    c.getContext('2d')!.drawImage(img,0,0,c.width,c.height)
    return c.toDataURL('image/jpeg',.87)
  }finally{img.close()}
}

function Picture({photo,name,kind='',revision}:{photo?:Photo,name:string,kind?:string,revision:number}){
  const frame=useRef<HTMLSpanElement>(null)
  const [url,setUrl]=useState(photo?.url||''),[failure,fail]=useState('')
  useEffect(()=>{
    setUrl(photo?.url||'')
    fail('')
    if(!photo||photo.url)return
    let active=true,observer:IntersectionObserver|undefined
    function start(){
      observer?.disconnect()
      photoUrl(photo!).then(u=>{if(active)setUrl(u)}).catch(e=>{
        if(active)fail(e.kind==='auth'?'Reconecte o Drive':'Foto indisponível')
      })
    }
    if(!frame.current||!('IntersectionObserver' in window)||kind==='hero')start()
    else{
      observer=new IntersectionObserver(entries=>{if(entries[0]?.isIntersecting)start()},{rootMargin:'120px'})
      observer.observe(frame.current)
    }
    return ()=>{active=false;observer?.disconnect()}
  },[photo?.url,photo?.fileId,revision])
  return <span ref={frame} className={'picture '+kind}>
    {url&&!failure?<img src={url} alt={name} onError={()=>fail('Foto indisponível')}/>:
    <span className="placeholder" role="img" aria-label={name+' · '+(failure||(!photo?'Sem foto':'Carregando foto'))}>
      <Flower2/>{failure&&<small>{kind==='thumb'?'Erro':failure}</small>}
    </span>}
  </span>
}

function ParentPicker({label,items,value,onChange}:{label:string,items:Plant[],value:string,onChange:(s:string)=>void}){
  const [query,setQuery]=useState(''),[expanded,toggle]=useState(false)
  const selected=items.find(p=>p.id===value)
  const choices=items.filter(p=>fold(labelOf(p)).includes(fold(query)))
  function choose(id:string){onChange(id);toggle(false);setQuery('')}
  return <div className="picker">
    <button type="button" className="pickbtn" aria-expanded={expanded} onClick={()=>toggle(!expanded)}>
      <span>{label}</span><span>{selected?labelOf(selected):value?'Ficha ausente':'Sem vínculo'}</span>
    </button>
    {expanded&&<div className="choices">
      <input type="search" autoFocus aria-label={'Buscar '+label} placeholder="Buscar por nome ou código" value={query}
        onChange={e=>setQuery(e.target.value)} onKeyDown={e=>{
          if(e.key==='Enter'){e.preventDefault();if(choices.length===1)choose(choices[0].id)}
          if(e.key==='Escape'){e.preventDefault();toggle(false)}
        }}/>
      <div><button type="button" onClick={()=>choose('')}>Sem vínculo</button>
        {!choices.length&&<p>Nenhuma planta encontrada.</p>}
        {choices.map(p=><button type="button" className={value===p.id?'selected':''} key={p.id} onClick={()=>choose(p.id)}>{labelOf(p)}</button>)}
      </div>
    </div>}
  </div>
}

export default function Home(){
  const [rows,setRows]=useState<Plant[]>([]),[account,setAccount]=useState(''),[demo,setDemo]=useState(false)
  const [tree,setTree]=useState(false),[focus,setFocus]=useState(''),[trail,setTrail]=useState<string[]>([])
  const [list,setList]=useState(false),[q,setQ]=useState(''),[order,setOrder]=useState(orders[1]),[filter,setFilter]=useState('Todos'),[filters,showFilters]=useState(false)
  const [modal,modalSet]=useState(''),[draft,set]=useState(blank),[idx,index]=useState(0),[dirty,mark]=useState(false)
  const [failure,fail]=useState({message:'',kind:''}),[busy,wait]=useState(''),[last,synced]=useState(''),[notice,notify]=useState('')
  const [problems,warn]=useState<string[]>([]),[revision,tick]=useState(0),[conflict,block]=useState(false)
  const [preview,plan]=useState<ReturnType<typeof planImport>|null>(null)
  const dlg=useRef<HTMLDialogElement>(null),basePlant=useRef<Plant|undefined>(undefined)
  const baseProfile=useRef<Profile>(emptyProfile)
  const [publicQueue]=useState(()=>new PublicQueue())
  const [publishing,setPublishing]=useState(false),[linkFailure,setLinkFailure]=useState('')
  const lastRead=useRef(0)
  const writing=useRef(false)
  useEffect(()=>()=>publicQueue.cancel(),[publicQueue])
  const [profile,setProfile]=useState(emptyProfile), [input,setInput]=useState(emptyProfile)
  const [listing,setListing]=useState<Listing|null>(null), [shareError,setShareError]=useState('')
  const [profileError,setProfileError]=useState(''), [copied,setCopied]=useState(false)
  const [selling,setSelling]=useState(false)
  const owner=!!account&&!demo
  const [restoring,setRestoring]=useState(hasSession)
  const [temporary,setTemporary]=useState(false)
  const started=useRef(false)
  useEffect(()=>{
    if(restoring&&!started.current){
      started.current=true
      void sync(true,false,true)
    }
  },[])
  const data=demo?samples:rows
  const map=useMemo(()=>new Map(data.map(x=>[x.id,x])),[data])
  const active=map.get(focus)||data[0]
  const relatives=useMemo(()=>rows.filter(p=>p.id!==draft.id).sort(byCode),[rows,draft.id])
  const visible=data.filter(p=>(!selling||p.aVenda)&&(filter==='Todos'||[p.tipo,p.status].includes(filter))&&matches(p,q,map)).sort(sortBy(order))
  const kids=active?data.filter(r=>parents(r).includes(active.id)).sort(byCode):[]
  const isNew=!basePlant.current
  const locked=!!busy||!!problems.length
  const syncError=!!linkFailure||!!shareError||!!failure.message&&failure.kind!=='ok'&&!modal
  const clear=()=>fail({message:'',kind:''})
  function error(e:any){
    if(e.kind==='plantConflict')block(true)
    fail({message:e.message||'Não foi possível concluir. Tente novamente.',kind:e.kind||''})
  }
  function modalTo(m:string){
    clear()
    setCopied(false)
    modalSet(m)
    block(false)
    mark(false)
    plan(null)
    if(!m)set(blank)
  }
  const backdrop=useBackdrop(modal==='view'&&!busy,close)
  function close(){
    if(busy)return
    if(dirty&&!confirm('Descartar as alterações que ainda não foram salvas?'))return
    modalTo('')
  }
  useEffect(()=>{
    if(modal){
      if(!dlg.current?.open)dlg.current?.showModal()
      dlg.current?.scrollTo(0,0)
    }else dlg.current?.close()
  },[modal,draft.id])
  useEffect(()=>{
    if(restoring||!dirty&&!busy)return
    const leave=(e:BeforeUnloadEvent)=>{e.preventDefault();e.returnValue=true}
    window.addEventListener('beforeunload',leave)
    return ()=>window.removeEventListener('beforeunload',leave)
  },[dirty,busy,restoring])
  function reset(){setSelling(false);setFilter('Todos');setQ('');showFilters(false)}
  function open(p:Plant){set(p);index(0);modalTo('view')}
  function edit(p?:Plant){
    const record=p||{...blank,id:crypto.randomUUID(),codigo:nextCode(rows)}
    basePlant.current=p
    set(record);index(0);modalTo('edit')
  }
  function change(values:Partial<Plant>){mark(true);set(prev=>({...prev,...values}))}
  function go(id:string,remember=true){
    if(tree&&remember&&active&&id!==active.id)setTrail(t=>[...t.slice(-29),active.id])
    if(!tree)setTrail([])
    setFocus(id);setTree(true);modalTo('');window.scrollTo(0,0)
  }
  function back(){
    const t=trail.filter(id=>map.has(id))
    if(t.length)go(t.pop()!,false)
    setTrail(t)
  }
  function signOut(){
    publicQueue.cancel()
    logout()
    location.reload()
  }
  function acceptFresh(result:CollectionData){
    lastRead.current=Date.now()
    setRows(result.rows);warn(result.problems)
    setProfile(result.profile);setProfileError(result.profileError)
  }
  // Coming back to the tab can pick up changes from another device. Leave
  // forms and pending writes alone, they reconcile on save.
  useEffect(()=>{
    if(!owner||busy||modal||publishing||failure.kind==='auth')return
    const resume=()=>{
      if(document.visibilityState!=='hidden'&&Date.now()-lastRead.current>15000)void sync()
    }
    const online=()=>{if(linkFailure)void sync();else resume()}
    window.addEventListener('focus',resume)
    document.addEventListener('visibilitychange',resume)
    window.addEventListener('online',online)
    return ()=>{
      window.removeEventListener('focus',resume)
      document.removeEventListener('visibilitychange',resume)
      window.removeEventListener('online',online)
    }
  })
  async function sync(first=false,reconnect=false,restore=false){
    if(busy||writing.current||publishing)return
    writing.current=true
    wait(first?'Conectando…':'Atualizando…');clear();notify('')
    try{
      let email=account
      if(restore){
        setRestoring(true)
        email=await resumeLogin()
        setTemporary(false)
      }else if(first||reconnect){
        const connected=await login(first?'':account)
        email=connected.email
        setTemporary(!connected.remembered)
      }
      const result=await load()
      acceptFresh(result)
      setListing(null);setShareError('');setLinkFailure('')
      try{
        const found=await currentListing(result.profile,result.rows)
        setListing(found)
        if(found&&(found.stale||linkFailure)&&!result.profileError&&!result.problems.length)
          updatePublic(result.profile,result.rows,found,!!linkFailure)
      }catch(e:any){setShareError(e.message)}
      setAccount(email);setDemo(false);synced(time());tick(v=>v+1)
      if(first){setTree(false);setTrail([]);reset()}
      if(!result.rows.some(p=>p.id===focus))setFocus(result.rows[0]?.id||'')
      if(modal==='edit'){
        if(result.problems.length)fail({message:'Há fichas com erro no Drive. Seu rascunho continua aberto.',kind:'conflict'})
        else fail({message:'Conexão restabelecida. Seu rascunho continua aberto.',kind:'ok'})
      }else if(modal==='profile'){
        fail({message:'Conexão restabelecida. Seu rascunho continua aberto.',kind:'ok'})
      }else if(modal==='backup'){
        plan(null)
        fail({message:'Coleção atualizada. Você já pode retomar o backup.',kind:'ok'})
      }else if(!first)notify('Coleção atualizada')
    }catch(e:any){
      error(e)
      if(reconnect)fail({message:e.message,kind:'auth'})
    }finally{writing.current=false;wait('');setRestoring(false)}
  }
  async function save(remove=false){
    if(!owner||locked||conflict||writing.current)return
    if(remove&&!confirm('Mover a ficha para a lixeira? As fotos serão mantidas no Drive.'))return
    writing.current=true
    wait(remove?'Excluindo…':'Salvando…');clear();notify('')
    try{
      let freshProfile=profile,invalid=profileError
      const next=await saveDrive({...draft,codigo:draft.codigo.trim(),nome:draft.nome.trim()},basePlant.current,remove,result=>{
        acceptFresh(result)
        freshProfile=result.profile;invalid=result.profileError
      })
      setRows(next);modalTo('');setFocus(remove?next[0]?.id||'':draft.id)
      setDemo(false);reset();setTrail([]);synced(time())
      notify(remove?'Ficha movida para a lixeira':'Salvo no Drive')
      if(!next.length)setTree(false)
      if(!invalid&&!shareError)updatePublic(freshProfile,next,listing,!!linkFailure)
      else notify('Salvo no Drive. Confira o compartilhamento.')
    }catch(e:any){error(e)}finally{writing.current=false;wait('')}
  }
  async function attach(files:File[]){
    if(!files.length||busy)return
    clear();wait('Preparando fotos…')
    try{
      const added:Photo[]=[]
      for(const file of files)added.push({url:await resize(file),date:today()})
      set(prev=>({...prev,fotos:[...prev.fotos,...added]}));mark(true)
    }catch{fail({message:'Não consegui ler as fotos. Selecione novamente em JPG ou PNG.',kind:''})}
    finally{wait('')}
  }
  // The Drive write is already finished. Never hold the editor or send a
  // second private write while the existing public copy catches up.
  function updatePublic(p:Profile,a:Plant[],active=listing,force=false){
    if(!active)return
    setPublishing(true);setLinkFailure('')
    publicQueue.schedule({profile:p,rows:a,listing:active,force,
      done:latest=>{
        setListing(latest);setPublishing(false);synced(time())
        notify('Catálogo público atualizado')
      },
      fail:(e:any)=>{
        setListing({...active,stale:true});setPublishing(false)
        setLinkFailure(e.message||'Não foi possível atualizar o catálogo público.')
        if(e.kind==='auth')error(e)
      }
    })
  }
  async function personalize(){
    if(!owner||busy||profileError||writing.current)return
    writing.current=true
    wait('Salvando…');clear()
    try{
      let latest=rows
      const p=await saveProfile(input,baseProfile.current,result=>{
        acceptFresh(result);latest=result.rows
      })
      setProfile(p);modalTo('');synced(time());notify('Perfil salvo no Drive')
      if(!shareError)updatePublic(p,latest,listing,!!linkFailure)
    }catch(e:any){error(e)}finally{writing.current=false;wait('')}
  }
  async function share(stop=false) {
    if(!owner||busy||shareError||writing.current)return
    writing.current=true
    wait('Salvando…');clear();setCopied(false)
    try {
      if(stop&&listing) {
        publicQueue.cancel();setPublishing(false);setLinkFailure('')
        await revoke(listing);setListing(null);notify('Link desativado.')
        modalTo('');return
      }
      if(!listing&&!profileError&&!problems.length){
        const data=await load()
        acceptFresh(data)
        if(data.profileError||data.problems.length)throw Error('Confira os dados da coleção antes de publicar.')
        setListing(await publish(data.profile,data.rows,null))
        notify('Catálogo público atualizado');synced(time())
      }
    }catch(e:any) {
      error(e)
      try {
        const latest=await currentListing(profile,rows)
        setListing(latest?{...latest,stale:true}:null)
      } catch(e:any){setShareError(e.message)}
    }finally{writing.current=false;wait('')}
  }
  async function copyLink(active:Listing) {
    clear()
    try {await navigator.clipboard.writeText(publicLink(active));setCopied(true)}
    catch { document.querySelector<HTMLInputElement>('#share-link')?.select();error(Error('Selecione o endereço e use a opção Copiar do aparelho.')) }
  }
  function profileField(k:keyof Profile,name:string,hint:string) {
    return <label>{k==='nome'?name:<span className="socialLabel"><SocialIcon name={name}/>{name}</span>}<input type="text" value={input[k]} placeholder={hint} maxLength={k==='nome'?80:250} autoCapitalize="none"
      autoComplete="off" disabled={!!busy} onChange={e=>{mark(true);setInput({...input,[k]:e.target.value})}}/></label>
  }
  async function backup(){
    if(busy)return
    clear();wait('Preparando cópia…')
    try{
      const {blob,missing}=await exportCopy(rows,n=>wait('Preparando '+n+' de '+rows.length+'…'))
      const partial=!!(missing.length||problems.length)
      if(partial&&!confirm('Cópia parcial. Fichas não lidas ('+problems.length+') e fotos ausentes ('+missing.length+') '+[...new Set(missing)].slice(0,5).join(', ')+'. Baixar somente os dados disponíveis?'))return
      const a=document.createElement('a')
      a.href=URL.createObjectURL(blob)
      a.download='CarniDex-'+(partial?'parcial-':'')+today()+'.json'
      a.click()
      setTimeout(()=>URL.revokeObjectURL(a.href),30000)
    }catch(e:any){error(e)}finally{wait('')}
  }
  async function inspect(file?:File){
    if(!file||busy)return
    plan(null);clear();wait('Conferindo arquivo…')
    try{
      const raw=JSON.parse(await file.text())
      plan(planImport(raw,rows))
    }catch(e:any){error(e instanceof SyntaxError?Error('Arquivo inválido. Escolha o JSON baixado no CarniDex.'):e)}
    finally{wait('')}
  }
  async function restore(){
    if(locked||!preview?.added.length)return
    clear()
    let current=rows,n=0,latest=profile,invalid=profileError
    try{
      for(const p of preview.added){
        wait('Restaurando '+(n+1)+' de '+preview.added.length+'…')
        current=await saveDrive(p,undefined,false,data=>{
          current=data.rows;latest=data.profile;invalid=data.profileError;acceptFresh(data)
        })
        n++
      }
      modalTo('');reset();setTree(false);setFocus(preview.added[0].id)
      notify('Restauração concluída · '+count(n,'planta'))
    }catch(e:any){
      const rest=preview.added.slice(n)
      plan({added:rest,skipped:preview.skipped+n,photos:rest.reduce((sum,p)=>sum+p.fotos.length,0)})
      fail({message:'Restauração interrompida após '+count(n,'planta')+'. '+e.message,kind:e.kind||''})
    }finally{
      setRows(current)
      if(n){
        setDemo(false);synced(time())
        if(n===preview.added.length&&!invalid&&!shareError)updatePublic(latest,current)
        else if(listing)setListing({...listing,stale:true})
      }
      wait('')
    }
  }
  function field(k:keyof Omit<Plant,'fotos'|'aVenda'>,label:string,options?:string[]){
    const props={value:draft[k],onChange:(e:any)=>change({[k]:e.target.value})}
    return <label>{label}{options?<select {...props}>{options.map(o=><option key={o}>{o}</option>)}</select>:
      <input {...props} maxLength={120} required={k==='nome'||k==='codigo'} type={k==='data'?'date':'text'}/>}</label>
  }
  function parent(k:'mae'|'pai'|'clone',label:string){
    return <ParentPicker key={k} label={label} items={relatives} value={draft[k]} onChange={value=>{
      if(k==='clone'&&value&&(draft.mae||draft.pai)){
        if(!confirm('Registrar uma divisão vai remover os dois vínculos do cruzamento. Continuar?'))return
        change({clone:value,mae:'',pai:''})
      }else change({[k]:value})
    }}/>
  }
  function picture(p:Plant,kind=''){return <Picture revision={revision} photo={p.fotos[0]} name={p.nome} kind={kind}/>}
  function node(p:Plant|undefined,title:string){
    return <button type="button" className="node" disabled={!p||!!busy} onClick={()=>p&&open(p)}>
      <small>{title}</small>{p?<>{picture(p)}<b>{p.nome}</b><small>{p.codigo}</small>{p.aVenda&&<span className="sale">À venda</span>}</>:<span>Desconhecida</span>}
    </button>
  }
  function ancestors(p:Plant){
    const branches=parents(p).map(id=>map.get(id)).filter((x):x is Plant=>!!x)
    if(!branches.some(x=>parents(x).length))return null
    const group=(a:Plant,depth:number)=>{
      const links=a.clone?[[a.clone,'Origem']]:[[a.mae,'Mãe'],[a.pai,'Pólen']]
      return <ul>{links.filter(([id])=>id).map(([id,role])=>{
        const r=map.get(id)
        return <li key={role}><button type="button" onClick={()=>r&&open(r)} disabled={!r||!!busy}>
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
  const feedback=failure.message&&<div className={'feedback '+failure.kind} role={failure.kind==='ok'?'status':'alert'}>
    <span>{failure.message}</span>
    {account&&modal&&failure.kind==='auth'&&<button type="button" className="outline" disabled={!!busy||publishing}
      onClick={()=>sync(false,true)}>Reconectar ao Google</button>}
    {modal==='profile'&&failure.kind==='profileConflict'&&<button type="button" className="outline" onClick={()=>{
      if(confirm('Descartar o rascunho de perfil e usar os dados do Drive?')){
        baseProfile.current=profile;setInput(profile);mark(false);clear()
      }
    }}>Usar perfil do Drive</button>}
  </div>
  if(!account&&!demo&&(restoring||failure.message&&hasSession()))return <main className="login">
    <img src="./plant2.jpg" alt="Sarracenia"/><h1>CarniDex</h1>
    {restoring?<p role="status">Atualizando sua coleção do Drive…</p>:<>
      {feedback}
      <button className="primary" onClick={()=>sync(true,false,true)}>Tentar novamente</button>
      <button className="outline" onClick={signOut}>Sair</button>
    </>}
  </main>
  if(!account&&!demo)return <main className="login">
    <img src="./plant2.jpg" alt="Sarracenia"/><h1>CarniDex</h1>
    <p>Organize suas carnívoras no Google Drive e compartilhe um catálogo com fotos, genealogia e plantas à venda.</p>
    <button className="primary" disabled={!!busy} onClick={()=>sync(true)}>{busy||'Entrar com Google'}</button>
    <small>Use a mesma conta no celular e no computador.</small>
    <button className="outline" disabled={!!busy} onClick={()=>{setDemo(true);clear();setFocus('0')}}>Explorar exemplos</button>
    {feedback}
  </main>
  return <>
    <header><div className="wrap top">
      <strong>CarniDex</strong>
      <nav><button className={!tree?'on':''} aria-pressed={!tree} onClick={()=>setTree(false)}><LayoutGrid/>Coleção</button>
        <button className={tree?'on':''} aria-pressed={tree} onClick={()=>setTree(true)}><Network/>Genealogia</button></nav>
      {account&&!demo?<button className="export" disabled={!!busy} onClick={()=>modalTo('backup')}><Download/>Backup</button>:
        <button className="export" onClick={()=>{setDemo(false);setTree(false);reset();setTrail([])}}>{account?'Minha coleção':'Voltar ao início'}</button>}
    </div></header>
    <main className="wrap">
      {demo?<div className="account"><span>Exemplos ilustrativos · Somente leitura</span>
        {!account&&<button disabled={!!busy} onClick={()=>sync(true)}>{busy||'Entrar com Google'}</button>}</div>:
        <div className="account"><span>{account}</span>
          <span role="status" aria-live="polite" className={'syncinfo '+(busy?'working':syncError?'failed':publishing?'working':'')}>
            {busy|| (failure.message&&!modal?'Falha na sincronização':shareError?'Confira o compartilhamento':linkFailure?'Drive sincronizado · Falha no catálogo público':
              publishing?'Salvo no Drive · Atualizando catálogo público…':<><Check/>{notice||'Atualizado do Drive'} · {last}</>)}
          </span>
          <button disabled={!!busy||publishing} onClick={()=>sync(false,failure.kind==='auth')}>
            {failure.kind==='auth'?'Reconectar':syncError?'Tentar novamente':'Atualizar do Drive'}
          </button>
          <button disabled={!!busy} onClick={signOut}>Sair</button>
        </div>}
      {!modal&&feedback}
      {owner&&temporary&&<p className="warning">Este navegador não conseguiu guardar a sessão da aba. Ao recarregar, entre novamente com o Google.</p>}
      {!!problems.length&&<p role="alert">Leitura parcial. Confira {problems.slice(0,3).join(', ')} no Drive e atualize para voltar a editar.</p>}
      {owner&&profileError&&<p role="alert">{profileError}</p>}
      {owner&&shareError&&<p role="alert">Não foi possível verificar o link público. {shareError} Atualize do Drive.</p>}
      {owner&&!publishing&&listing?.stale&&<p className="warning">O link pode mostrar a versão anterior. {linkFailure}</p>}
      <div className="heading"><div className="identity">
        <h1>{tree?'Árvore genealógica':demo?'Coleção de exemplo':title(profile)}</h1>
        {owner&&<ContactLinks profile={profile}/>}
      </div>
      {owner&&<div className="collectionActions">
        <button className="outline" disabled={!!busy||!!profileError} onClick={()=>{baseProfile.current=profile;setInput(profile);modalTo('profile')}}><Pencil/>Personalizar</button>
        <button className="outline" disabled={!!busy||!!shareError} onClick={()=>modalTo('share')}>{listing&&<span className="dot"/>}Compartilhar</button>
        <button className="primary" disabled={locked} onClick={()=>edit()}><Plus/>Nova planta</button>
      </div>}</div>
      {!tree?<><div className="tools">
        <label className="search"><Search/><input type="search" aria-label="Buscar plantas" placeholder="Buscar por nome ou código" value={q} onChange={e=>setQ(e.target.value)}/></label>
        <button className={'forSale '+(selling?'primary':'outline')} aria-pressed={selling} onClick={()=>setSelling(!selling)}>
          {selling&&<Check/>}À venda <span>{data.filter(p=>p.aVenda).length}</span>
        </button>
        <button className="outline" aria-expanded={filters} onClick={()=>showFilters(!filters)}><SlidersHorizontal/>{filter==='Todos'?'Filtros':filter}</button>
        <select className="order" aria-label="Ordenar plantas" value={order} onChange={e=>setOrder(e.target.value)}>{orders.map(o=><option key={o}>{o}</option>)}</select>
        <div className="switch"><button aria-label="Grade" aria-pressed={!list} className={!list?'selected':''} onClick={()=>setList(false)}><LayoutGrid/></button>
          <button aria-label="Lista" aria-pressed={list} className={list?'selected':''} onClick={()=>setList(true)}><Rows3/></button></div>
      </div>
      {filters&&<div className="chips">{['Todos',...types,...statuses].map(v=><button key={v} className={filter===v?'primary':'outline'} onClick={()=>{setFilter(v);if(v==='Todos')setSelling(false);showFilters(false)}}>{v}</button>)}
        <button className={selling?'primary':'outline'} aria-pressed={selling} onClick={()=>{setSelling(!selling);showFilters(false)}}>{selling&&<Check/>}À venda</button></div>}
      <div className="meta"><span role="status">{count(visible.length,'planta')}</span>{(q||selling||filter!=='Todos')&&<button onClick={reset}>Limpar busca e filtros</button>}</div>
      <div className={list?'list':'grid'}>{visible.map(p=><article key={p.id}>
        <button className="cover" onClick={()=>open(p)} disabled={!!busy} aria-label={'Abrir '+p.nome}>{picture(p)}<span className={p.tipo==='Espécie'?'tag':p.tipo==='Híbrido'?'tag hybrid':'tag unknown'}>{p.tipo}</span>{p.aVenda&&<span className="sale">À venda</span>}</button>
        <div className="info"><button className="name" onClick={()=>open(p)} disabled={!!busy}>
          <small>{p.codigo}{p.status!=='Em cultivo'?' · '+p.status:''}</small><b>{p.nome}</b>{p.aVenda&&<span className="sale">À venda</span>}
        </button><button className="branch" disabled={!!busy} aria-label={'Genealogia de '+p.nome} title="Ver genealogia" onClick={()=>go(p.id)}><Network/></button></div>
      </article>)}</div>
      {!visible.length&&<div className="empty">{data.length?<p>Nenhuma planta encontrada.</p>:<>
        <h2>Cadastre sua primeira planta</h2><p>Comece pelas plantas que deram origem ao cruzamento.</p>
        <button disabled={!!busy} onClick={()=>{setDemo(true);setFocus('0');reset()}}><BookOpen/>Ver exemplos</button>
      </>}</div>}</>:active?<>
        <select aria-label="Planta da árvore" value={active.id} disabled={!!busy} onChange={e=>go(e.target.value)}>{[...data].sort(byCode).map(p=><option key={p.id} value={p.id}>{labelOf(p)}</option>)}</select>
        {trail.some(id=>map.has(id))&&<button className="back" onClick={back}>← Voltar à planta anterior</button>}
        <div className="family">
          {ancestors(active)}
          <div className="parents">{active.clone?node(map.get(active.clone),'Planta de origem'):<>{node(map.get(active.mae),'Planta mãe')}{node(map.get(active.pai),'Doadora de pólen')}</>}</div>
          <div className="stem"/>{node(active,'Planta selecionada')}
          {cross(active,map)&&<p className="formula">{cross(active,map)}</p>}
          {!!kids.length&&<><h2>Descendentes e divisões</h2><div className="chips">{kids.map(r=><div key={r.id}>{node(r,r.clone?'Divisão':'Descendente')}</div>)}</div></>}
        </div>
      </>:<p>Cadastre uma planta para visualizar sua genealogia.</p>}
    </main>
    <dialog {...backdrop} ref={dlg} aria-labelledby="dialog-title" onCancel={e=>{e.preventDefault();close()}}>
      <button className="close" aria-label="Fechar" disabled={!!busy} onClick={close}><X/></button>
      {owner&&modal==='profile'&&<form onSubmit={e=>{e.preventDefault();personalize()}}><h2 id="dialog-title">Personalizar coleção</h2>
        {profileField('nome','Nome da coleção','Minha coleção')}
        <div><h3>Contatos opcionais</h3><small>Deixe em branco para ocultar. Ao compartilhar, esses contatos ficam visíveis para quem tiver o link.</small></div>
        {profileField('instagram','Instagram','@usuario ou link do perfil')}
        {profileField('tiktok','TikTok','@usuario ou link do perfil')}
        {profileField('whatsapp','WhatsApp','(67) 99999-1234 ou link wa.me')}
        <small>Para outro país, inclua + e o código do país.</small>
        <button className="primary" disabled={!!busy}><Check/>{busy||'Salvar perfil'}</button>{feedback}</form>}
      {owner&&modal==='share'&&<><h2 id="dialog-title">{listing?'Link público':'Compartilhar coleção'}</h2>
        <div className="share-info"><b>{title(profile)}</b>
          <p>Quem tiver o link poderá ver a coleção sem login, em modo somente leitura.</p>
          <p>Inclui todas as plantas, até as arquivadas, fotos reduzidas com datas, genealogia, situação, disponibilidade e contatos preenchidos.</p>
          <p>A página não exibe seu e-mail de login, a origem, a data de aquisição nem as observações. O Google pode identificar o proprietário na planilha compartilhada.</p>
        </div>
        {listing?<>{!listing.stale&&<><label>Link do catálogo<input id="share-link" readOnly value={publicLink(listing)} onFocus={e=>e.target.select()}/></label>
          <div className="chips"><button className="primary" disabled={!!busy} onClick={()=>copyLink(listing)}>{copied?'Link copiado!':'Copiar link'}</button>
            <a className="outline" href={publicLink(listing)} target="_blank" rel="noopener noreferrer">Ver catálogo ↗</a></div></>}
          <p role="status">{publishing?'Atualizando o catálogo público…':listing.stale?'O link pode estar desatualizado. Confira a sincronização no topo da coleção.':'As alterações salvas atualizam este mesmo link.'}</p>
          <div className="chips">
            <button className="danger" disabled={!!busy||!!shareError} onClick={()=>{if(confirm('Desativar o acesso de todos pelo link? Uma nova publicação terá outro endereço.'))share(true)}}>Desativar link</button></div>
        </>:<><p>Ao publicar, o CarniDex cria uma cópia separada no seu Drive e a atualiza quando você salva alterações. Você pode desativar o link quando quiser. Visitantes podem guardar cópias do que veem.</p>
          {rows.length?<button className="primary" disabled={locked||!!profileError||!!shareError} onClick={()=>share()}>Publicar e gerar link</button>:<p>Cadastre a primeira planta para gerar um link.</p>}</>}
        {busy&&<p role="status">Verificando o acesso do catálogo…</p>}{feedback}</>}
      {modal==='backup'&&<>
        <h2 id="dialog-title">Backup da coleção</h2>
        <p>Baixe as fichas, os vínculos e as fotos da sua coleção em um arquivo JSON. Guarde-o em um lugar seguro.</p>
        {rows.length?<button className="primary" disabled={!!busy} onClick={backup}><Download/>Baixar backup</button>:<small>Você ainda não cadastrou nenhuma planta.</small>}
        <h3>Restaurar backup</h3>
        <p>Escolha um arquivo do CarniDex para conferir o conteúdo. Só serão adicionadas as plantas que faltam. Fichas existentes serão mantidas.</p>
        <label className="upload"><BookOpen/>Escolher arquivo JSON<input type="file" accept=".json,application/json" disabled={locked} onChange={e=>{const file=e.target.files?.[0];e.target.value='';inspect(file)}}/></label>
        {preview&&<div className="preview">
          <p>{count(preview.added.length,'planta')} para adicionar · {count(preview.photos,'foto')} · {preview.skipped} já na coleção</p>
          <small>Destino no Drive de {account}</small>
          {!!preview.added.length&&<><ul>{preview.added.map(p=><li key={p.id}>{labelOf(p)}</li>)}</ul>
            <button className="primary" disabled={locked} onClick={restore}>Restaurar {count(preview.added.length,'planta')}</button></>}
        </div>}
        {busy&&<p role="status">{busy}</p>}{feedback}
      </>}
      {modal==='view'&&<>
        <small className="eyebrow">{draft.codigo} · {draft.tipo} · {demo?'Exemplo ilustrativo':draft.status}</small>
        <h2 id="dialog-title">{draft.nome}</h2>
        {draft.aVenda&&<div className="offer"><span className="sale">À venda</span>{owner&&profile.whatsapp&&
          <a target="_blank" rel="noopener noreferrer" href={'https://wa.me/'+profile.whatsapp.slice(1)+'?text='+encodeURIComponent('Olá! Tenho interesse em '+draft.nome+' ('+draft.codigo+'). Ainda está à venda?')}><SocialIcon name="WhatsApp"/>Consultar pelo WhatsApp ↗</a>}</div>}
        {draft.fotos[idx]&&<>
          <Picture revision={revision} photo={draft.fotos[idx]} name={draft.nome} kind="hero"/>
          <div className="photometa"><small>{date(draft.fotos[idx].date)}</small><small>{idx+1} de {draft.fotos.length}</small></div>
          {draft.fotos.length>1&&<div className="chips thumbs">{draft.fotos.map((f,i)=><button key={i} aria-label={'Mostrar foto '+(i+1)} aria-pressed={idx===i} onClick={()=>index(i)}>
            <Picture revision={revision} photo={f} name={'Foto '+(i+1)} kind="thumb"/></button>)}</div>}
        </>}
        {(draft.origem||draft.data||draft.tipoData)&&<p>{[draft.origem,[draft.tipoData,date(draft.data)].filter(Boolean).join(' em ')].filter(Boolean).join(' · ')}</p>}
        {draft.notas&&<p className="notes">{draft.notas}</p>}
        <div className="chips"><button className="primary" onClick={()=>go(draft.id)}><Network/>Ver genealogia</button>
          {!demo&&<button className="outline" disabled={locked} onClick={()=>edit(draft)}><Pencil/>Editar</button>}</div>
        {cross(draft,map)&&<><p className="formula">{cross(draft,map)}</p>
          <div className="parents">{draft.clone?node(map.get(draft.clone),'Origem'):<>{node(map.get(draft.mae),'Planta mãe')}{node(map.get(draft.pai),'Doadora de pólen')}</>}</div></>}
      </>}
      {modal==='edit'&&<form onSubmit={e=>{e.preventDefault();save()}}>
        <h2 id="dialog-title">{isNew?'Nova planta':'Editar planta'}</h2>
        <fieldset disabled={!!busy}>
          {field('nome','Nome científico ou identificação')}
          <div className="pair">{field('codigo','Código')}{field('tipo','Tipo',types)}</div>
          <label className="upload"><Camera/>Adicionar fotos<input type="file" accept="image/*" multiple onChange={e=>{
            const files=Array.from(e.target.files||[]);e.target.value='';attach(files)
          }}/></label>
          {draft.fotos.map((f,i)=><div key={i} className="photoedit">
            <Picture revision={revision} photo={f} name={'Foto '+(i+1)} kind="thumb"/>
            <input aria-label={'Data da foto '+(i+1)} type="date" value={f.date} onChange={e=>change({fotos:draft.fotos.map((x,j)=>i===j?{...x,date:e.target.value}:x)})}/>
            <button type="button" title="Usar como capa" aria-label={'Usar foto '+(i+1)+' como capa'} aria-pressed={!i} onClick={()=>change({fotos:[f,...draft.fotos.filter(x=>x!==f)]})}><Star fill={!i?'currentColor':'none'}/></button>
            <button type="button" aria-label={'Remover foto '+(i+1)} onClick={()=>change({fotos:draft.fotos.filter(x=>x!==f)})}><X/></button>
          </div>)}
          {!!draft.fotos.length&&<small>A estrela indica a capa. Remover uma foto da ficha mantém o arquivo no Drive.</small>}
          <label className="availability"><input type="checkbox" checked={draft.aVenda} onChange={e=>change({aVenda:e.target.checked})}/>
            <span>À venda<small>Destaca esta planta no catálogo e no filtro de vendas.</small></span></label>
          {field('status','Situação',statuses)}
          <h3>Genealogia</h3>
          <small>Cadastre os pais primeiro. Use “Só referência” para plantas de outros cultivadores.</small>
          {parent('clone','Divisão de rizoma de')}
          {!draft.clone&&<>{parent('mae','Planta mãe (sementes)')}{parent('pai','Doadora de pólen')}</>}
          {cross(draft,map)&&<p className="formula">{cross(draft,map)}</p>}
          {field('origem','Origem ou cultivador')}
          <div className="pair plant-date">
            <label>Tipo de data
              <select value={draft.tipoData} onChange={e=>change({tipoData:e.target.value})}>
                <option value="">Não informado</option>
                {dateTypes.map(t=><option key={t} value={t}>{t}</option>)}
              </select>
            </label>
            {field('data','Data')}
          </div>
          <label>Observações<textarea maxLength={3000} rows={3} value={draft.notas} onChange={e=>change({notas:e.target.value})}/></label>
        </fieldset>
        <div className="formfoot">
          {feedback}
          {conflict?<div className="feedback" role="alert">
            <span>Você pode guardar o rascunho com outro código ou usar a ficha do Drive.</span>
            <button type="button" className="primary" onClick={()=>{
              change({id:crypto.randomUUID(),codigo:nextCode(rows)});basePlant.current=undefined;block(false);clear()
            }}>Manter como nova planta</button>
            <button type="button" className="outline" onClick={()=>{
              if(!confirm('Descartar o rascunho local?'))return
              const current=rows.find(x=>x.id===draft.id)
              if(current)edit(current);else modalTo('')
            }}>Usar versão do Drive</button>
          </div>:<div className="actions">
            <button disabled={locked} className="primary" type="submit"><Check/>{busy||'Salvar planta'}</button>
            {!isNew&&<button type="button" disabled={locked} onClick={()=>save(true)}><Trash2/>Excluir</button>}
          </div>}
        </div>
      </form>}
    </dialog>
  </>
}
createRoot(document.getElementById('root')!).render(<Home/>)
