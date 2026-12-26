"use strict";
const fs=require("node:fs"),path=require("node:path"),zlib=require("node:zlib"),crypto=require("node:crypto");
const here=__dirname,read=n=>fs.readFileSync(path.join(here,n)),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const m=JSON.parse(read("plane6-i133-mask64-manifest.json"));
const codec=new Function(read("plane6-i133-mask64-codec.js").toString("utf8")+"\nreturn {packPhase,decodePhase};")();
const ex=new Function(read("plane6-i133-mask64-checker.js").toString("utf8")+"\nconstants(133);return {initConeCertificate,replayPhase,lo:LOs[133],hi:HIs[133]};")();
if(m.bin!==133||m.mask!==64||m.kind!==1||!eq(m.lo,ex.lo)||!eq(m.hi,ex.hi))throw Error("root scope");
function archive(a){let b=read(a.file),sha=crypto.createHash("sha256").update(b).digest("hex");if(sha!==a.sha256||b.length!==a.bytes)throw Error("archive digest/size");return JSON.parse(zlib.gunzipSync(b).toString("utf8"));}
const cone=archive(m.cone),p=archive(m.physical);
if(p.mask!==64||p.kind!==1||p.bin!==133||p.packed.b64.length!==m.physical.b64len||p.packed.dict.length!==m.physical.dictcount)throw Error("physical data scope");
let t=codec.decodePhase(p.packed.b64,p.packed.dict),p0=codec.packPhase(t);if(!eq(p0,p.packed))throw Error("canonical codec roundtrip");
const co=ex.initConeCertificate(cone);
if(!eq(co,m.coneStats))throw Error("direction census "+JSON.stringify(co));
console.log(JSON.stringify({directionPASS:true,firstStage:{nodes:co.nodes,positive:co.leaves,deferred:co.front},secondary:co.secondary}));
const r=ex.replayPhase(t,ex.lo,ex.hi,64,1),stats={nodes:r.nodes,leaves:r.leaves,empty:r.empty,front:r.frontier.length,depth:r.deep,nmax:r.maxNSeen};
if(!eq(stats,m.exact)||stats.front!==0||stats.nodes!==2*(stats.leaves+stats.empty)-1)throw Error("physical exact census "+JSON.stringify(stats));
console.log(JSON.stringify({PASS:true,bin:133,mask:64,kind:1,stats,elapsed:r.elapsed}));
