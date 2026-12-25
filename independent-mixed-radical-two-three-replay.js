// Independent exact replay; generate norm-one type-2 and type-3 scaled menus,
// and derive the four special type-2 rows via integral complex multiplication.
const V=114,Q=57,norm=([a,b,c])=>a*a+2*b*b+3*c*c;
const key=v=>v.join(','),mod=(x,m)=>((x%m)+m)%m,assert=(ok,msg)=>{if(!ok)throw Error(msg);};
const units=new Map();
for(let a=-V;a<=V;a++){
  for(let b=-V;b<=V;b++)if(a*a+2*b*b===V*V)units.set(key([a,b,0]),[a,b,0]);
  for(let c=-V;c<=V;c++)if(a*a+3*c*c===V*V)units.set(key([a,0,c]),[a,0,c]);
}
const mul2=([a,b],[c,d])=>[a*c-2*b*d,a*d+b*c];
const r19=[-17,6],v3=[[-1,-2],[-1,2]];
const rows=[...v3.map(([a,b])=>[19*a,19*b/2]),...v3.map(v=>{const [a,b]=mul2(r19,v);return [a,b/2];})];
for(const [p,r] of rows){
  assert(Number.isInteger(p)&&Number.isInteger(r)&&p*p+8*r*r===Q*Q,'norm at 57');
  assert(units.has(key([2*p,4*r,0])),'scaled by 114');
}
// Independently choose all 60 degree neighbors in integer type-3 menu,
// rather than using the author's prescribed rotation formula.
const triangleRows=[];
for(const s of [[114,0,0],[78,0,48],[78,0,-48]]){
 assert(units.has(key(s)),'triangle side');
 const mates=[...units.values()].filter(v=>v[1]===0&&norm(s.map((a,i)=>a-v[i]))===V*V);
 assert(mates.length===2,'each unit has exactly two 60deg mates');
 for(const t of mates)assert(units.has(key(s.map((a,i)=>a-t[i]))),'difference unit');
 triangleRows.push({s,mates});
}
assert(units.has('-102,36,0')&&units.has('-102,-36,0'),'type2 conjugates');
// Construct phase solution sets by intersections of exact modular bands.
let states=[];for(let h=0;h<9;h++)for(let q=0;q<9;q++)
 if(mod(3*h,9)===3)states.push([h,q]);
const phase=([h,q],[p,r])=>mod(h*p+q*r,9);
const initial=states.length;
let counts=[initial];
for(const row of rows.slice(0,2)){states=states.filter(pair=>[3,4,5,6].includes(phase(pair,row)));counts.push(states.length);}
const table=states.map(pair=>[...pair,...rows.slice(2).map(row=>phase(pair,row))]);
for(const row of rows.slice(2)){states=states.filter(pair=>[3,4,5,6].includes(phase(pair,row)));counts.push(states.length);}
assert(initial===27&&counts[2]===5&&states.length===0,'phase exclusion');
// Full integer-lattice upper: A positions x=a/114 etc; X=2x=a/57,
// and denominator 57=1 mod4 so its inverse mod4 is 1.
const color=([a,b,c])=>[mod(a,2),Math.floor(mod(a+2*b+c,4)/2)].join(',');
let upperChecks=0;
for(const d of units.values())for(let x=0;x<4;x++)for(let y=0;y<4;y++)for(let z=0;z<4;z++){
 assert(color([x,y,z])!==color([x+d[0],y+d[1],z+d[2]]),'upper color failure');
 upperChecks++;
}
console.log({all114UnitDirections:units.size,triangleRows,rows,counts,table,upperChecks});
