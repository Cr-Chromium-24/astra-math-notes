// Independent BigInt endpoint check of the historical paused node 1665788, mask 8.
// Does not constitute a full-root verifier. The standalone full replay is separate.
// Uses a single fixed legal b=.536,a=.25, no original acceptance function or fine ranking.
const D=68719476736000n,U=2n**36n,b=536n*U,a=250n*U,
 L=[20302444625920n,27178754375680n,29149741711360n,30157381304320n,34043991162880n,37100128829440n],
 H=[20313517588480n,27189827338240n,29160814673920n,30168454266880n,34055064125440n,37111201792000n],mask=8;
if(a<D/4n||a>b-D/4n||b<D/2n||b>580n*U)throw Error("illegal fixed candidate");
function root(x){if(x<0n||x>D)throw Error("radical range");let l=0n,h=2n*D+1n,z=4n*(D*D-x*x);while(h-l>1n){let m=(l+h)/2n;if(m*m<=z)l=m;else h=m;}if(l*l>z||(l+1n)*(l+1n)<=z)throw Error("root");return[l,l*l===z?l:l+1n]}
let low=[{l:D/4n,h:D/4n}],high=[{l:580n*U,h:580n*U}],mid=[];
for(let i=0;i<6;i++){if(L[i]>H[i])throw Error("height interval");let sign=mask>>i&1,k=sign?a:b-a;if(H[i]<=k)low.push({l:L[i],h:H[i]});else if(L[i]>=b)high.push({l:L[i],h:H[i]});else if(L[i]>k&&H[i]<b)mid.push({l:L[i],h:H[i],i,sign});else throw Error("uncertain status");}
let A=low.map(p=>root(p.h)[0]).reduce((x,y)=>x<y?x:y),B=high.map(p=>root(p.l)[1]).reduce((x,y)=>x>y?x:y);
let lo=[[2n*B,"2B"]],hi=[[2n*A,"2A"]];
for(let m of mid){lo.push([B+root(m.l)[1],"B+"+(m.i+1)]);hi.push([A+root(m.h)[0],"A+"+(m.i+1)]);if(root(m.l)[1]>A||root(m.h)[0]<B)throw Error("amplitude");}
for(let i=0;i<mid.length;i++)for(let j=i;j<mid.length;j++){let p=mid[i],q=mid[j];if(p.sign!==q.sign)continue;let t=b+(p.sign?a:b-a);if(p.l+q.l>t)lo.push([root(p.l)[1]+root(q.l)[1],`L${p.i+1},${q.i+1}`]);else if(p.h+q.h<t)hi.push([root(p.h)[0]+root(q.h)[0],`U${p.i+1},${q.i+1}`]);else throw Error("threshold unresolved");}
lo.sort((x,y)=>x[0]>y[0]?-1:x[0]<y[0]?1:0);hi.sort((x,y)=>x[0]<y[0]?-1:x[0]>y[0]?1:0);
if(lo[0][0]!==248922768457388n||hi[0][0]!==250672388560566n||lo[0][0]>hi[0][0])throw Error("certificate mismatch");
console.log(JSON.stringify({b:String(b),a:String(a),scale:String(2n*D),lo:lo[0].map(String),hi:hi[0].map(String),verdict:"PASS"}));
