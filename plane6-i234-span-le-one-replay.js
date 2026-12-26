const fs=require("node:fs"),path=require("node:path"),zlib=require("node:zlib");
const read=n=>fs.readFileSync(path.join(__dirname,n));
const data=JSON.parse(zlib.gunzipSync(read("plane6-i234-span-le-one-proof.json.gz")));
const decode=new Function(read("plane6-i234-span-le-one-codec.js").toString("utf8")+"\nreturn decodeProof;")();
const check=new Function(read("plane6-i234-span-le-one-exact.js").toString("utf8")+"\nconstants(234);return replayPhase;")();
const lo=[577350269189,777861913430,1000000000000,1461902200081,1732050807568],hi=[777861913431,1000000000000,1229296667788,1777861913431,2000000000000];
let r=check(decode(data.b64,data.dict),lo,hi,1048575,2);
let q=[r.nodes,r.leaves,r.empty,r.deep,r.maxNSeen,r.frontier.length];if(JSON.stringify(q)!==JSON.stringify([109301,45839,8812,54,2279,0]))throw Error(JSON.stringify(q));
console.log(JSON.stringify({PASS:true,nodes:r.nodes,leaves:r.leaves,empty:r.empty,depth:r.deep,maxWinding:r.maxNSeen,frontier:r.frontier.length,elapsed:r.elapsed}));
