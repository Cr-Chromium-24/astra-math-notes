// Independent construction of concrete cyclic leaf words for the 81-cycle certificate.
// B encoded by an H-bit sequence of increments, given in lower-bit-first order.
function concreteLeaf(z,H,a,d){const N=3*H,pos=x=>(x%3+3)%3;let b=[0],diff=i=>((z>>i)&1)?1:-1;for(let t=0;t<N;t++)b[t+1]=pos(b[t]+diff(t%H));if(b[N]||![1,2].includes(b[H]))throw Error('bad reference');b.pop();
 if(b.some((c,i)=>b[(i+H)%N]!==pos(c+b[H])||b[(i+1)%N]===c))throw Error('bad equivariance');
 let c=Array(N).fill(-1);function ok(i,h){return h!==b[i]&&h!==b[(i+d+N)%N];}
 for(let j=0;j<N;j++)if(c[j]<0){let orb=[],s=j;do{orb.push(s);s=(s+a)%N}while(s!==j);
 let word=null;for(let t=0;t<3&&!word;t++){if(!ok(j,t))continue;let choice=new Map([[t,[t]]]);for(const i of orb.slice(1)){let next=new Map;for(const [prev,row]of choice)for(let hue=0;hue<3;hue++)if(hue!==prev&&ok(i,hue)&&!next.has(hue))next.set(hue,row.concat(hue));choice=next;}for(let [last,row]of choice)if(last!==t){word=row;break}}
 if(!word)return false;orb.forEach((v,i)=>c[v]=word[i]);}
 if(c.some((h,i)=>h<0||h===c[(i+a)%N]||!ok(i,h)))throw Error('not explicit');return true;}
function verify(W){let n=0,holes=[];for(let a=1;a<=40;a++)if(a%3)for(let d=0;d<41;d++){let z=W[a][d];if(z===null){holes.push([a,d]);continue}for(let sign of [-1,1]){if(!concreteLeaf(z,27,a,sign*d))throw Error('witness missing');n++;}}return {positiveSigned:n,holes};}
if(require.main===module)console.log(JSON.stringify(verify(JSON.parse(require('fs').readFileSync(process.argv[2],'utf8')))));
