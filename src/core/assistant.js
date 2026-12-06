import {clone} from './schema.js'

// Assistant state belongs to the project store, not to a mounted component.
// The context of a generated prompt is distinct from unlinked external files.
export const assistantDefaults=()=>({
  mode:'natural',source:'model',brief:'',evolution:false,
  prompt:'',json:'',message:'',candidate:null,importKind:'new',
  generatedContext:null,generatedProvider:null,referenceStage:null,referenceModel:null,
  provider:'Gemini',strategy:'strict',refinement:null,validatedContext:null,
  appliedRaw:null,refinementInput:null,promptRequest:null
})
export const refinementLabel=strategy=>({
  strict:'Generar prompt de corrección',
  justify:'Generar prompt de justificación',
  mixed:'Generar prompt de evaluación y soluciones'
}[strategy]||'Generar prompt de corrección')

export function hasDraft(a){return !!(a.brief||a.prompt||a.json||a.candidate||a.evolution)}
export function invalidate(a){
  Object.assign(a,{
    prompt:'',json:'',message:'',candidate:null,importKind:'new',
    generatedContext:null,generatedProvider:null,referenceStage:null,referenceModel:null,
    refinement:null,validatedContext:null,appliedRaw:null,refinementInput:null,promptRequest:null
  })
}
export function clearAssistant(a,{keepSelections=true}={}){
  const selections=keepSelections?{mode:a.mode,source:a.source,provider:a.provider}:{}
  Object.assign(a,assistantDefaults(),selections)
}
export function rememberRequest(a){
  a.promptRequest={context:clone(a.generatedContext),referenceStage:a.referenceStage,
    referenceModel:clone(a.referenceModel),refinement:a.refinement}
}
export function resumeRequest(a){
  if(a.generatedContext||!a.prompt||!a.promptRequest)return
  const r=a.promptRequest
  a.generatedContext=clone(r.context);a.generatedProvider=a.provider
  a.referenceStage=r.referenceStage;a.referenceModel=clone(r.referenceModel);a.refinement=r.refinement
}
export function finishAssistant(a){
  // Keep visible text for consultation, but do not stamp the next unrelated
  // response with the provenance of a request that was already completed.
  Object.assign(a,{candidate:null,validatedContext:null,appliedRaw:a.json,
    generatedContext:null,generatedProvider:null,referenceStage:null,
    referenceModel:null,refinement:null,refinementInput:null})
}
export function changeAssistant(a,key,value,confirm=()=>true){
  if(a[key]===value)return true
  if(key==='mode'||key==='source'){
    if(hasDraft(a)&&!confirm())return false
    if(key==='mode'){
      clearAssistant(a);a.mode=value;a.source='model'
    }else{
      invalidate(a);a.source=value;a.strategy='strict'
    }
    return true
  }
  if(key==='provider'){
    if((a.json||a.candidate)&&!confirm())return false
    Object.assign(a,{json:'',candidate:null,message:'',validatedContext:null,appliedRaw:null,refinementInput:null})
    a.provider=value
    resumeRequest(a)
    if(a.generatedContext)a.generatedProvider=value
    return true
  }
  if(key==='strategy'){
    a.strategy=value
    // The previous validated candidate and its provenance remain valid.
    // Only a generated refinement prompt depends on the strategy.
    if(a.refinement||a.promptRequest?.refinement){a.prompt='';a.promptRequest=null}
    return true
  }
  return false
}
export function generationContext(a){
  return {mode:a.mode,source:a.mode==='natural'?'language':a.mode==='reconstruct'?'plan':a.source,brief:a.brief,evolution:a.evolution}
}
const geometry=m=>JSON.stringify([m.tw,m.td,m.north,[...m.volumes]
  .sort((a,b)=>a.id.localeCompare(b.id))
  .map(v=>[v.id,v.x,v.z,v.y,v.w,v.d,v.h,v.type,v.level,v.zone,v.color])])

export function prepareResponse(p,a){
  const result=clone(p)
  if(!a.generatedContext)return result
  if(result.slots)throw Error('Una respuesta de IA no debe contener alternativas guardadas. Importa un proyecto completo desde 01. Proyecto.')
  if(a.refinement&&result.stages.length)throw Error('El refinamiento debe devolver un modelo, no una nueva secuencia de etapas.')
  const context=clone(a.generatedContext),provider=a.generatedProvider,reference=a.referenceModel
  if(a.refinement==='justify'&&reference){
    if(geometry(reference)!==geometry(result.model))throw Error('La respuesta modificó la geometría o clasificación. Justificar decisiones debe conservar el modelo; solicita una respuesta sin cambios.')
    // Keep the actual reference geometry, order, names and student decisions.
    // Only the explanations returned by the IA are incorporated.
    result.model={...clone(reference),justificaciones:result.model.justificaciones,
      supuestos:[...new Set([...(reference.supuestos||[]),...(result.model.supuestos||[])])]}
  }
  for(const st of result.stages)st.source='ia'
  const meta={source:'ia',provider,context}
  if(a.refinement)meta.refinement={strategy:a.refinement,provider,
    previousProvider:reference?.metadata?.provider||null,referenceSource:reference?.metadata?.source||'unknown'}
  for(const m of [result.model,...result.stages.map(st=>st.model)]){
    // The app stamps the context of the actual operation. Never accept an IA
    // response as if its generated evaluation records were student decisions.
    m.metadata={...meta}
    if(a.refinement&&reference){
      m.supuestos=[...new Set([...(reference.supuestos||[]),...(m.supuestos||[])])]
      m.evaluaciones=clone(reference.evaluaciones||[])
    }else delete m.evaluaciones
  }
  return result
}
export function stageOperationFor(model){
  const meta=model.metadata||{}
  if(meta.source!=='ia'&&meta.source!=='ai')return 'Edición manual'
  if(meta.refinement)return ({strict:'Refinamiento geométrico mediante IA',justify:'Justificación conceptual mediante IA',mixed:'Evaluación y refinamiento mediante IA'})[meta.refinement.strategy]||'Refinamiento mediante IA'
  return ({natural:'Generación desde lenguaje natural mediante IA',reconstruct:'Reconstrucción desde plano mediante IA',explore:'Exploración volumétrica mediante IA'})[meta.context?.mode]||'Generación mediante IA'
}
