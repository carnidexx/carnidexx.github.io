import {blank} from './catalog'

// Local examples never reach the owner's Drive or a published snapshot.
export const samples=['× moorei','leucophylla','flava','purpurea'].map((name,i)=>({
  ...blank,id:String(i),nome:'Sarracenia '+name,codigo:'SAR-00'+(i+1),
  tipo:i?'Espécie':'Híbrido',mae:i?'':'1',pai:i?'':'2',aVenda:i===0||i===2,
  fotos:[{url:'./plant'+[2,0,1,3][i]+'.jpg',date:''}]
}))
