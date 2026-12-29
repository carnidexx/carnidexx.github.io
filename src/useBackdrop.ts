import {useRef,type MouseEvent} from 'react'

// A native dialog sends backdrop events to the dialog itself, just like its
// white padding. Close only when the entire click/tap started and ended outside.
function outside(e:MouseEvent<HTMLDialogElement>){
  if(e.target!==e.currentTarget || e.button!==0)return false
  const box=e.currentTarget.getBoundingClientRect()
  return e.clientX<box.left || e.clientX>=box.right || e.clientY<box.top || e.clientY>=box.bottom
}
export function useBackdrop(enabled:boolean,close:()=>void){
  const started=useRef(false)
  return {
    onPointerDownCapture(e:MouseEvent<HTMLDialogElement>){started.current=enabled&&outside(e)},
    onPointerCancel(){started.current=false},
    onClick(e:MouseEvent<HTMLDialogElement>){
      const dismiss=enabled&&started.current&&outside(e)
      started.current=false
      if(dismiss)close()
    }
  }
}
