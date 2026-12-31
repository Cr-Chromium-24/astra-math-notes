const F=65535;
function add(S,x){let T=S;for(let v=0;v<16;v++)if((S>>>v)&1)T|=1<<(v^x);return T}
const spaces=[1], ids=new Map([[1,0]]);
for(let i=0;i<spaces.length;i++)for(let x=0;x<16;x++){
 const t=add(spaces[i],x);
 if(!ids.has(t)){ids.set(t,spaces.length);spaces.push(t)}
}
const trans=spaces.map(s=>Array.from({length:16},(_,x)=>ids.get(add(s,x))));
const full=ids.get(F);
const js=[];for(let m=0;m<1024;m++){let q=0;for(let i=0;i<10;i++)if(m>>i&1)q++;if(q===4)js.push(m)}
const low=[];for(let m=1;m<1024;m++)low[m]=Math.log2(m&-m);
function spans(B){let S=new Uint8Array(1024);for(let m=1;m<1024;m++){
 let i=low[m];S[m]=trans[S[m&~(1<<i)]][B[i]]
}return S}
const survivors=[],counts=[0,0,0,0,0];
function visit(a,start){
 if(a.length<6){for(let n=start;n<=15;n++)visit([...a,n],n);return}
 const B=[1,2,4,8,...a], S=spans(B);counts[0]++;
 if(B.some((_,i)=>S[1023^(1<<i)]!==full))return;
 let viable=false,anyColoop=false;
 for(let j of js){let t=1023^j;if(S[j]!==full||S[t]!==full)continue;viable=true;
  for(let i=0;i<10;i++)if((t>>i&1)&&S[t^(1<<i)]!==full){anyColoop=true;break;}
  if(anyColoop)break;
 }
 if(!viable)return;counts[1]++;
 if(new Set(B).size===10)counts[2]++;else counts[3]++;
 if(!anyColoop){counts[4]++;survivors.push(B.sort((a,b)=>a-b).map(x=>x.toString(16)).join(''))}
}
visit([],1);
console.log(JSON.stringify({subspaces:spaces.length,counts,survivors}));

