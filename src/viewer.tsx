import {createRoot} from 'react-dom/client'
import {useEffect,useState} from 'react'
import {samples} from './demo'
import {title} from './catalog'
import {Collection} from './Collection'
import {readCatalog,Snapshot} from './publicData'

function Viewer() {
  const [data,setData]=useState<Snapshot>(), [error,setError]=useState(false)
  const [loading,setLoading]=useState(true)
  useEffect(()=>{
    window.addEventListener('hashchange',()=>location.reload(),{once:true})
    readCatalog(location.hash.slice(1),snapshot=>{
      document.title=title(snapshot.profile)+' | CarniDex'
      setData(snapshot)
    }).catch(()=>setError(true)).finally(()=>setLoading(false))
  },[])
  if(error)return <main className="login"><h1>Catálogo indisponível</h1><p role="alert">Confira o link e sua conexão. O responsável pode ter desativado o catálogo ou estar atualizando as fotos.</p>
    <button className="primary" onClick={()=>location.reload()}>Tentar novamente</button></main>
  if(!data)return <main className="login" role="status"><h1>CarniDex</h1><p>Abrindo o catálogo…</p></main>
  return <Collection {...data} header={<span className="export readonly">Somente leitura</span>}
    tools={loading&&<p role="status">Carregando as fotos da coleção…</p>}/>
}
const demo=location.hash==='#exemplo'
if(demo)window.addEventListener('hashchange',()=>location.reload(),{once:true})
createRoot(document.getElementById('root')!).render(demo?
  <Collection demo rows={samples} profile={{nome:'Coleção de exemplo',instagram:'',whatsapp:'',tiktok:''}}
    header={<span className="export readonly">Somente leitura</span>}/> : <Viewer/>)
