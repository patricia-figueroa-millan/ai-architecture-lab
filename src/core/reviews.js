// Acknowledgements are tied to the exact geometry and warning, not a structural certification.
export function alertKey(model,alert){const elements=alert.indices.map(i=>model.volumes[i]).filter(Boolean).map(v=>[v.id,v.x,v.z,v.y,v.w,v.d,v.h,v.type]);return JSON.stringify([alert.message,elements])}
export function evaluateAlert(model,alert,note,status='justified'){
 if(typeof note!=='string'||!note.trim())throw Error('Escribe el criterio de revisión antes de guardar.')
 const key=alertKey(model,alert);const record={key,message:alert.message,note:note.trim(),status:status==='rejected'?'rejected':'justified'};model.evaluaciones=[...(model.evaluaciones||[]).filter(x=>x.key!==key),record];return record
}
export function reviewState(model,alert){return (model.evaluaciones||[]).find(x=>x.key===alertKey(model,alert))||null}
export function reviewHistory(model,alerts){const active=new Set(alerts.map(a=>alertKey(model,a)));return (model.evaluaciones||[]).filter(x=>!active.has(x.key))}
