import {uid} from './schema.js'
// Axis-aligned box subtraction: disjoint pieces, preserving original metadata.
export function subtractBox(b,c){
 const lo=[b.x,b.z,b.y], hi=[b.x+b.w,b.z+b.d,b.y+b.h];
 const cl=[c.x,c.z,c.y],ch=[c.x+c.w,c.z+c.d,c.y+c.h];
 if(![...lo,...hi,...cl,...ch].every(Number.isFinite)||[c.w,c.d,c.h].some(n=>n<=0))throw Error('Dimensiones de corte inválidas');
 const a=lo.map((v,i)=>Math.max(v,cl[i])),z=hi.map((v,i)=>Math.min(v,ch[i]));
 if(a.some((v,i)=>v>=z[i]-1e-8))return [b];
 const out=[];let l=[...lo],r=[...hi];
 function piece(p,q){if(q.every((v,i)=>v-p[i]>1e-8))out.push({...b,id:uid(),name:b.name+' · '+(out.length+1),x:p[0],z:p[1],y:p[2],w:q[0]-p[0],d:q[1]-p[1],h:q[2]-p[2]})}
 for(let i=0;i<3;i++){let q=[...r];q[i]=a[i];piece(l,q);let p=[...l];p[i]=z[i];piece(p,r);l[i]=a[i];r[i]=z[i]}
 return out;
}
export function splitBox(b,axis,offset){const dim={x:'w',z:'d',y:'h'}[axis];if(!dim||!Number.isFinite(offset)||offset<=0||offset>=b[dim])throw Error('El corte debe quedar dentro del volumen');return [{...b,id:uid(),name:b.name+' · 1',[dim]:offset},{...b,id:uid(),name:b.name+' · 2',[axis]:b[axis]+offset,[dim]:b[dim]-offset}]}
