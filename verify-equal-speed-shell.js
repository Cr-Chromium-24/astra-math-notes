const norm=t=>t.map(a=>a*((t.find(x=>x!==0)===2)?2:1)%3).join('');
const P=[...new Set(Array.from({length:26},(_,i)=>norm([...(i+1).toString(3).padStart(3,'0')].map(Number))))];
const dot=(u,v)=>[...u].reduce((s,x,i)=>s+(+x)*(+v[i]),0)%3;
for(const X of [['110','120','101','102','011','012'],['110','120','001','102','121','111']]){
 const W=P.map(p=>Math.min(...P.filter(a=>dot(p,a)===0).map(a=>X.filter(x=>dot(x,a)===0).length)));
 if(!W.every(w=>w<=1)||!X.every(x=>W[P.indexOf(x)]===1))throw Error('failed');
 console.log(W.join(''));
}
