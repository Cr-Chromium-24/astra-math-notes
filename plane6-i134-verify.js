"use strict";
const fs=require("node:fs"),path=require("node:path"),zlib=require("node:zlib"),crypto=require("node:crypto");
const here=__dirname,read=n=>fs.readFileSync(path.join(here,n));
const m=JSON.parse(read("plane6-i134-manifest.json"));
const codec=new Function(read("plane6-i134-codec.js").toString("utf8")+"\nreturn {packPhase,decodePhase};")();
const ex=new Function(read("plane6-i134-checker.js").toString("utf8")+"\nconstants(134);return {replayPhase,lo:LOs[134],hi:HIs[134]};")();
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
if(!eq(m.lo,ex.lo)||!eq(m.hi,ex.hi)||m.bin!==134)throw Error("root scope");
function stats(t){
 let c={nodes:0,leaves:0,empty:0,depth:0,nmax:0,forced:0,small:0,frontier:0};
 function go(t,d){c.nodes++;c.depth=Math.max(c.depth,d);
 if(t===0){c.empty++;return}
 if(t===-2||t===-3){c.frontier++;return}
 if(!Array.isArray(t))throw Error("invalid token");
 if(t[0]===3||t[0]===5){c.leaves++;c.nmax=Math.max(c.nmax,t[1]);if(t[0]===5){c.small++;if(t[4]||t[12])c.forced++}else if(t[4]||t[11])c.forced++;return}
 if(t[0]===-1){go(t[2],d+1);go(t[3],d+1);return}
 if(t[0]===-7){go(t[4],d+1);go(t[5],d+1);return}
 throw Error("unexpected proof token")
 }
 go(t,0);return c;
}
const selected=process.argv.slice(2).map(Number),out=[];
for(let M of m.proofs){if(selected.length&&!selected.includes(M.mask))continue;
 let b=read(M.file),sha=crypto.createHash("sha256").update(b).digest("hex");if(sha!==M.sha256)throw Error("archive digest");
 let a=JSON.parse(zlib.gunzipSync(b).toString("utf8"));if(a.mask!==M.mask||a.kind!==1)throw Error("panel scope");
 let t=codec.decodePhase(a.packed.b64,a.packed.dict),p=codec.packPhase(t),s=stats(t);
 if(!eq(p,a.packed))throw Error("canonical pack/roundtrip");
 if(!eq(s,M.stats)||s.frontier!==0||s.nodes!==2*(s.leaves+s.empty)-1)throw Error("proof tree stats "+JSON.stringify(s));
 let r=ex.replayPhase(t,ex.lo,ex.hi,M.mask,1);
 if(r.frontier.length||r.nodes!==s.nodes||r.leaves!==s.leaves||r.empty!==s.empty||r.deep!==s.depth||r.maxNSeen!==s.nmax)throw Error("exact replay stats");
 out.push({mask:M.mask,sha256:sha,stats:s,elapsed:r.elapsed});
 console.log(JSON.stringify({PASS:true,...out.at(-1)}));
}
if(!out.length||(!selected.length&&out.length!==2))throw Error("no panel");
console.log(JSON.stringify({PASS:true,bin:134,panels:out.length,nodes:out.reduce((n,x)=>n+x.stats.nodes,0),frontier:0}));
