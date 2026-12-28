import {useId} from 'react'
import {contacts,type Profile} from './catalog'

const note='M13.4 4h3.4c.15 2.5 1.5 4.1 4.2 4.6V12a9.3 9.3 0 0 1-4.2-1.5v5.6a5.85 5.85 0 1 1-5.05-5.8v3.5a2.48 2.48 0 1 0 1.65 2.34Z'

export function SocialIcon({name}:{name:string}){
  const id=useId()
  return <svg className="socialIcon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    {name==='Instagram'?<>
      <defs><radialGradient id={id} cx="23%" cy="104%" r="117%">
        <stop stopColor="#ffda57"/><stop offset=".29" stopColor="#ff7130"/>
        <stop offset=".56" stopColor="#ed2066"/><stop offset=".8" stopColor="#b31daf"/>
        <stop offset="1" stopColor="#5d48d4"/>
      </radialGradient></defs>
      <rect width="24" height="24" rx="6.4" fill={'url(#'+id+')'}/>
      <g fill="none" stroke="#fff"><rect x="4.3" y="4.3" width="15.4" height="15.4" rx="4.8"/>
        <circle cx="12" cy="12" r="3.8"/></g>
      <circle cx="17" cy="7" r="1.1" fill="#fff"/>
    </>:name==='TikTok'?<>
      <rect width="24" height="24" rx="6.4" fill="#101012"/>
      <g transform="translate(.6 .4) scale(.92)">
        <path fill="#25f4ee" transform="translate(-.95 -.8)" d={note}/>
        <path fill="#fe2c55" transform="translate(.95 .8)" d={note}/>
        <path fill="#fff" d={note}/>
      </g>
    </>:name==='WhatsApp'?<>
      <rect width="24" height="24" rx="6.4" fill="#16b95a"/>
      <path fill="none" stroke="#fff" strokeWidth="1.65" d="M4 20.2l1.2-4.1A8 8 0 1 1 8 19.1Z"/>
      <path fill="#fff" d="M9 7.6c.3 0 .5.1.62.4l.92 2.07c.1.25.06.4-.1.62l-.72.91c-.11.15-.12.25-.02.43.78 1.35 1.77 2.12 3.07 2.7.2.09.34.07.49-.12l.96-1.2c.14-.18.31-.21.53-.12l2.11 1c.24.12.3.24.26.51-.22 1.49-1.29 2.12-2.49 2.12-1.66 0-4.52-1.63-6.26-4.04-.81-1.11-1.32-2.13-1.24-3.2.06-.95.68-1.78 1.13-2 .2-.09.5-.08.74-.08Z"/>
    </>:null}
  </svg>
}

export function ContactLinks({profile}:{profile:Profile}){
  const links=contacts(profile)
  if(!links.length)return null
  return <div className="contacts">{links.map(({name,href})=>
    <a key={name} href={href} target="_blank" rel="noopener noreferrer">
      <SocialIcon name={name}/>{name}<span aria-hidden="true">↗</span>
    </a>)}</div>
}
