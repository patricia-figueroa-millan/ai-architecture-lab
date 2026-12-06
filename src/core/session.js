import {clone,uid} from './schema.js'
export const emptySlots=()=>({A:null,B:null})
export const defaultSlotNames=()=>({A:'Alternativa A',B:'Alternativa B'})
export const defaultSlotNotes=()=>({A:'',B:''})
export const sameTerrain=(a,b)=>a.tw===b.tw&&a.td===b.td&&a.north===b.north
export function importState(p,kind,current,context=null,provider=null){
 const model=clone(p.model);const savedNames=model.slotNames,savedNotes=model.slotNotes,savedOrigin=model.stageOrigin;for(const k of ['stages','alternatives','slotNames','slotNotes','stageOrigin'])delete model[k]
 if(kind==='current'&&!sameTerrain(model,current.model))throw Error('El terreno u orientación difiere del proyecto activo. Crea otro proyecto o ajusta la referencia antes de aplicar.')
 if(kind==='restore'&&!p.slots)throw Error('El archivo no contiene un proyecto completo.')
 const incoming=clone(p.stages);if(kind!=='restore'&&context){const meta={source:'ia',provider,context:clone(context)};model.metadata={...model.metadata,...meta};for(const st of incoming)st.model.metadata={...st.model.metadata,...meta}}
 if(kind==='current'){const used=new Set(current.stages.map(st=>st.id));const ids=new Map();for(const st of incoming){const old=st.id;st.id=used.has(old)?uid():old;used.add(st.id);ids.set(old,st.id)}for(const st of incoming)st.parentId=ids.get(st.parentId)||st.parentId;return {model,stages:[...current.stages,...incoming],slots:current.slots,slotNames:current.slotNames,slotNotes:current.slotNotes,stageOrigin:incoming.at(-1)?.id||null}}
 const stages=incoming;return {model,stages,slots:kind==='restore'?clone(p.slots):emptySlots(),slotNames:kind==='restore'?{...defaultSlotNames(),...savedNames}:defaultSlotNames(),slotNotes:kind==='restore'?{...defaultSlotNotes(),...savedNotes}:defaultSlotNotes(),stageOrigin:kind==='restore'?(stages.some(st=>st.id===savedOrigin)?savedOrigin:null):stages.at(-1)?.id||null}
}
