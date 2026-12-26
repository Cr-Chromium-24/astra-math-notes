// Independent q6-only radial replay, ES2020+. Run: node this-file.js all
// Run any list of panel indices 44..66 instead. Add "labeled" to remove the
// within-category seed symmetry reduction (8 x 6! labeled starting assignments).
// The eight six-type seeds are embedded from the audited six-type failure census.
// The status vector is [DFS entries, isomorphic duplicates, empty domains,
// joint projected quotient-tensor failures, surviving terminal frames].
'use strict';
const cases=[{"A":3,"B":2,"C":1,"q":6,"N":13,"a":7,"b":24,"c":32,"z":0,"x":[1,2,4],"y":[8,16],"w":[0,32]},{"A":3,"B":2,"C":1,"q":6,"N":14,"a":7,"b":24,"c":32,"z":0,"x":[1,2,4],"y":[0,8,16],"w":[0,32]},{"A":3,"B":2,"C":1,"q":6,"N":14,"a":7,"b":24,"c":32,"z":0,"x":[0,1,2,4],"y":[8,16],"w":[0,32]},{"A":3,"B":2,"C":1,"q":6,"N":15,"a":7,"b":24,"c":32,"z":0,"x":[0,1,2,4],"y":[0,8,16],"w":[0,32]},{"A":3,"B":2,"C":0,"q":6,"N":12,"a":7,"b":24,"c":0,"z":32,"x":[1,2,4],"y":[8,16],"w":[0]},{"A":3,"B":2,"C":0,"q":6,"N":13,"a":7,"b":24,"c":0,"z":32,"x":[1,2,4],"y":[0,8,16],"w":[0]},{"A":3,"B":2,"C":0,"q":6,"N":13,"a":7,"b":24,"c":0,"z":32,"x":[0,1,2,4],"y":[8,16],"w":[0]},{"A":3,"B":2,"C":0,"q":6,"N":14,"a":7,"b":24,"c":0,"z":32,"x":[0,1,2,4],"y":[0,8,16],"w":[0]},{"A":2,"B":2,"C":2,"q":6,"N":12,"a":3,"b":12,"c":48,"z":0,"x":[1,2],"y":[4,8],"w":[16,32]},{"A":2,"B":2,"C":2,"q":6,"N":13,"a":3,"b":12,"c":48,"z":0,"x":[1,2],"y":[4,8],"w":[0,16,32]},{"A":2,"B":2,"C":2,"q":6,"N":14,"a":3,"b":12,"c":48,"z":0,"x":[1,2],"y":[0,4,8],"w":[0,16,32]},{"A":2,"B":2,"C":2,"q":6,"N":15,"a":3,"b":12,"c":48,"z":0,"x":[0,1,2],"y":[0,4,8],"w":[0,16,32]},{"A":3,"B":3,"C":2,"q":6,"N":14,"a":35,"b":44,"c":48,"z":0,"x":[1,2,32],"y":[4,8,32],"w":[16,32]},{"A":3,"B":3,"C":2,"q":6,"N":15,"a":35,"b":44,"c":48,"z":0,"x":[1,2,32],"y":[4,8,32],"w":[0,16,32]},{"A":3,"B":3,"C":2,"q":6,"N":15,"a":35,"b":44,"c":48,"z":0,"x":[1,2,32],"y":[0,4,8,32],"w":[16,32]},{"A":3,"B":3,"C":2,"q":6,"N":16,"a":35,"b":44,"c":48,"z":0,"x":[1,2,32],"y":[0,4,8,32],"w":[0,16,32]},{"A":3,"B":3,"C":2,"q":6,"N":16,"a":35,"b":44,"c":48,"z":0,"x":[0,1,2,32],"y":[0,4,8,32],"w":[16,32]},{"A":3,"B":3,"C":1,"q":6,"N":14,"a":19,"b":28,"c":32,"z":0,"x":[1,2,16],"y":[4,8,16],"w":[0,32]},{"A":3,"B":3,"C":1,"q":6,"N":15,"a":19,"b":28,"c":32,"z":0,"x":[1,2,16],"y":[0,4,8,16],"w":[0,32]},{"A":3,"B":3,"C":1,"q":6,"N":16,"a":19,"b":28,"c":32,"z":0,"x":[0,1,2,16],"y":[0,4,8,16],"w":[0,32]},{"A":3,"B":3,"C":0,"q":6,"N":13,"a":19,"b":28,"c":0,"z":32,"x":[1,2,16],"y":[4,8,16],"w":[0]},{"A":3,"B":3,"C":0,"q":6,"N":14,"a":19,"b":28,"c":0,"z":32,"x":[1,2,16],"y":[0,4,8,16],"w":[0]},{"A":3,"B":3,"C":0,"q":6,"N":15,"a":19,"b":28,"c":0,"z":32,"x":[0,1,2,16],"y":[0,4,8,16],"w":[0]}], seeds=[[[0,0],[0,1],[0,2],[0,3],[1,2],[4,5]],[[0,0],[0,1],[0,2],[1,1],[2,2],[3,4]],[[0,0],[0,1],[0,2],[1,2],[3,3],[3,4]],[[0,0],[0,1],[0,2],[1,2],[3,3],[4,5]],[[0,0],[0,1],[0,2],[1,3],[2,3],[4,5]],[[0,0],[0,1],[0,2],[1,3],[2,4],[3,4]],[[0,0],[0,1],[0,2],[1,3],[3,4],[4,4]],[[0,0],[0,1],[1,2],[2,3],[3,3],[4,5]]], seq=n=>Array.from({length:n},(_,i)=>i), bits=n=>{let a=[];while(n){let b=n&-n;a.push(31-Math.clz32(b));n^=b;}return a;},pop=n=>{let r=0;while(n){n&=n-1;r++}return r;};
function rootless(V,A){let W=V;for(;;){let v=bits(W).find(i=>pop(A[i]&W)<=2);if(v===undefined)break;W^=1<<v;}if(!W)return true;
 let order=bits(W).sort((a,b)=>pop(A[b]&W)-pop(A[a]&W)),used=[0,0,0];function f(j){if(j===order.length)return true;let i=order[j];for(let k=0;k<3;k++)if(!(used[k]&A[i])){used[k]^=1<<i;if(f(j+1))return true;used[k]^=1<<i;}return false}return f(0)}
function geomGood(all,A,loops){
 let unseen=all;while(unseen){let comp=unseen&-unseen,Q=comp;while(Q){let b=Q&-Q;Q^=b;let next=A[31-Math.clz32(b)]&~comp;comp|=next;Q|=next;}unseen&=~comp;
 let rooted=loops&comp;if(!rooted){if(!rootless(comp,A))return false;continue}
 let C=comp;for(;;){let i=bits(C&~rooted).find(i=>pop(A[i]&C)<=1);if(i===undefined)break;C^=1<<i;}
 if(pop(C)<=2)continue;if(pop(C)!==3||pop(rooted)!==2)return false;let [a,b]=bits(rooted);if(A[a]>>b&1)return false;
 }return true;
}
const geoCache=new Map;
function survives(edges){let code=edges.sort((a,b)=>a-b).join('/');if(geoCache.has(code))return geoCache.get(code);
 let A=Array(32).fill(0),all=0,loops=0;for(let e of edges){let a=e>>5,b=e%32;all|=(1<<a)|(1<<b);if(a===b)loops|=1<<a;else{A[a]|=1<<b;A[b]|=1<<a;}}
 let pass=geomGood(all,A,loops);
 if(!pass)for(let i of bits(all)){let B=A.slice();B[i]^=all^(1<<i);for(let j of bits(all^(1<<i)))B[j]^=1<<i;if(geomGood(all,B,loops)){pass=true;break}}
 if(geoCache.size>500000)geoCache.clear();geoCache.set(code,!pass);return !pass;
}
function canonical(s){let sig=Array(32).fill(0);s.forEach((v,i)=>{if(v>=0){sig[v>>5]|=1<<i;sig[v%32]|=1<<i;}});let order=seq(32).filter(i=>sig[i]).sort((a,b)=>sig[a]-sig[b]);let inv=new Map(order.map((v,j)=>[v,j]));return s.map(v=>{if(v<0)return '-';let i=inv.get(v>>5),j=inv.get(v%32);return String.fromCharCode(80+32*Math.min(i,j)+Math.max(i,j));}).join('');}
function spanContains(vectors,target){let row=[];function red(x){while(x){let i=x.toString(2).length-1;if(row[i]===undefined)break;x^=row[i]}return x}for(let x of vectors){x=red(x);if(x)row[x.toString(2).length-1]=x}return red(target)===0n;}
function panel(r,allSeeds){let sig=[1,2,4,8,16,32,...r.x.map(x=>64+x),...r.y.map(x=>128+x),...r.w.map(x=>192+(x^r.z))],N=sig.length,full=(1<<N)-1;
 let subsets=[],xor=new Uint8Array(full+1);for(let S=1;S<=full;S++){let f=S&-S;xor[S]=xor[S^f]^sig[31-Math.clz32(f)];if(xor[S]===63&&pop(S)<=8){if(pop(S)<6)throw Error('short');subsets.push([S,bits(S)])}}
 let nr=[0,0,0,0,0],seen=new Set,plans=new Map;
 function plan(mask){if(plans.has(mask))return plans.get(mask);
 let done=seq(N).map(()=>[]),hole=seq(N).map(()=>[]);for(let [S,T] of subsets){let m=S&~mask;if(!m)for(let i of T)done[i].push(T);else if(!(m&(m-1)))hole[31-Math.clz32(m)].push(T);}
 let un=bits(full^mask),F=un.filter(i=>!hole[i].length),base=Array(8).fill(0);function reduce(c){for(let i=7;i>=0;i--)if(c>>i&1&&base[i])c^=base[i];return c}
 for(let j of F){let c=reduce(sig[j]);if(c)base[31-Math.clz32(c)]=c}
 let ret={done,hole,un,F,S:reduce(63),col:sig.map(reduce)};plans.set(mask,ret);return ret;}
 function dfs(s,mask,n){nr[0]++;const key=canonical(s);if(seen.has(key)){nr[1]++;return}seen.add(key);const used=new Set(s),C=[],P=plan(mask),bit=n+1;
 for(let b=0;b<n+1;b++)for(let a=0;a<=b;a++)if(!used.has(32*a+b))C.push(32*a+b);C.push(32*n+n+1);
 const cache=Array(N).fill(null);function get(i){if(cache[i])return cache[i];let over=s[i]>=0,T=over?P.done[i]:P.hole[i],loops=over&&((s[i]>>5)===(s[i]%32));let L=C.filter(e=>(!loops||((e>>5)===(e%32)))&&T.every(K=>survives(K.map(j=>j===i?e:s[j]))));return cache[i]=L;}
 let index=-1,choice=null;for(let i of P.un){let g=get(i);if(!g.length){nr[2]++;return}if(choice===null||g.length<choice.length){choice=g;index=i;}}
 function moment(e){let a=e>>5,b=e%32;return (1n<<BigInt(n))^(a<n?1n<<BigInt(a):0n)^(b<n?1n<<BigInt(b):0n);}
 let rowMap=Array(256),embed=(x,c)=>{if(!rowMap[c])rowMap[c]=bits(c).map(j=>BigInt(j*bit));return rowMap[c].reduce((t,j)=>t^(x<<j),0n);};
 let T=embed(1n<<BigInt(n),P.S),vec=[];for(let j=0;j<N;j++)if(P.col[j]){if(s[j]>=0)T^=embed(moment(s[j]),P.col[j]);for(let m of new Set(get(j).map(moment)))vec.push(embed(m,P.col[j]));}
 if(!spanContains(vec,T)){nr[3]++;return}if(mask===full){nr[4]++;return}
 for(let e of choice){s[index]=e;dfs(s,mask|1<<index,Math.max(n,1+e%32));s[index]=-1;}
 }
 for(let edges of seeds){let e=edges.map(([a,b])=>32*a+b),n=1+Math.max(...edges.flat()),a=Array(N).fill(-1),groups=seq(6).map(i=>((r.a>>i&1)*1+(r.b>>i&1)*2+(r.c>>i&1)*4+(r.z>>i&1)*8));
 function run(j,used){if(j===6){if(!survives(a.slice(0,6)))throw Error('bad seed');dfs(a,63,n);return;}for(let k=0;k<6;k++)if(!(used>>k&1)&&(allSeeds||!seq(j).some(l=>groups[l]===groups[j]&&a[l]>e[k]))){a[j]=e[k];run(j+1,used|1<<k);a[j]=-1;}}run(0,0);}
 return nr;
}
for(let [i,r] of cases.entries()){if(process.argv.slice(1).includes(String(i+44))||process.argv.slice(1).includes('all')){let stats=panel(r,process.argv.includes('labeled'));console.log(JSON.stringify([44+i,stats]));if(stats[4])throw Error('surviving frame');}}