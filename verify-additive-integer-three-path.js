"use strict";
const small=[
  {
    "E": 2,
    "d": -1,
    "m": 0,
    "C": [
      "0102",
      "1122",
      "0101"
    ]
  },
  {
    "E": 2,
    "d": -1,
    "m": 1,
    "C": [
      "0110",
      "0212",
      "0212"
    ]
  },
  {
    "E": 2,
    "d": -1,
    "m": 2,
    "C": [
      "0102",
      "0101",
      "1122"
    ]
  },
  {
    "E": 2,
    "d": 1,
    "m": 0,
    "C": [
      "0102",
      "1122",
      "0101"
    ]
  },
  {
    "E": 2,
    "d": 1,
    "m": 1,
    "C": [
      "0110",
      "0212",
      "2120"
    ]
  },
  {
    "E": 2,
    "d": 1,
    "m": 2,
    "C": [
      "0102",
      "0101",
      "2112"
    ]
  },
  {
    "E": 4,
    "d": -1,
    "m": 0,
    "C": [
      "01010202",
      "11212212",
      "01010101"
    ]
  },
  {
    "E": 4,
    "d": -1,
    "m": 1,
    "C": [
      "01211002",
      "01201202",
      "02111200"
    ]
  },
  {
    "E": 4,
    "d": -1,
    "m": 2,
    "C": [
      "02010102",
      "01010101",
      "22111122"
    ]
  },
  {
    "E": 4,
    "d": 1,
    "m": 0,
    "C": [
      "01010202",
      "11212212",
      "01010101"
    ]
  },
  {
    "E": 4,
    "d": 1,
    "m": 1,
    "C": [
      "01211002",
      "01201202",
      "21112000"
    ]
  },
  {
    "E": 4,
    "d": 1,
    "m": 2,
    "C": [
      "02010102",
      "01010101",
      "22211112"
    ]
  }
];
const templates=[
  {
    "d": -1,
    "m": 0,
    "base": [
      "01010101",
      "02020202",
      "11212121",
      "22121212",
      "01010101",
      "01010101"
    ],
    "blocks": [
      "1010",
      "2020",
      "1212",
      "2121",
      "1010",
      "1010"
    ]
  },
  {
    "d": -1,
    "m": 1,
    "base": [
      "01100121",
      "10011002",
      "02120120",
      "12021202",
      "02120211",
      "12021200"
    ],
    "blocks": [
      "1100",
      "0011",
      "2120",
      "2021",
      "2120",
      "2021"
    ]
  },
  {
    "d": -1,
    "m": 2,
    "base": [
      "02020201",
      "01010102",
      "01010101",
      "01010101",
      "22222211",
      "11111122"
    ],
    "blocks": [
      "2020",
      "1010",
      "1010",
      "1010",
      "2222",
      "1111"
    ]
  },
  {
    "d": 1,
    "m": 0,
    "base": [
      "01010101",
      "02020202",
      "11212121",
      "22121212",
      "01010101",
      "01010101"
    ],
    "blocks": [
      "1010",
      "2020",
      "1212",
      "2121",
      "1010",
      "1010"
    ]
  },
  {
    "d": 1,
    "m": 1,
    "base": [
      "01100121",
      "10011002",
      "02120120",
      "12021202",
      "21202111",
      "20212000"
    ],
    "blocks": [
      "1100",
      "0011",
      "2120",
      "2021",
      "1202",
      "0212"
    ]
  },
  {
    "d": 1,
    "m": 2,
    "base": [
      "02020201",
      "01010102",
      "01010101",
      "01010101",
      "22222221",
      "11111112"
    ],
    "blocks": [
      "2020",
      "1010",
      "1010",
      "1010",
      "2222",
      "1111"
    ]
  }
];
function assert(q,m){if(!q)throw Error(m)}
const mod=(x,N)=>(x%N+N)%N;
let count=0,inequalities=0;
function verify(L,C){const N=C[0].length;
assert(L.length===C.length&&C.every(x=>x.length===N&&/^[012]+$/.test(x)), "word size");
for(let t=0;t<N;t++){
 for(let r=0;r<L.length;r++){assert(C[r][t]!==C[r][mod(t+L[r],N)],"self "+L+" "+r+" "+t);inequalities++}
 for(let r=1;r<L.length;r++){
  assert(C[0][t]!==C[r][mod(t+L[0],N)],"cross plus "+L+" "+r+" "+t);inequalities++;
  assert(C[0][t]!==C[r][mod(t-L[r],N)],"cross minus "+L+" "+r+" "+t);inequalities++;
 }
}count++}
function lengths(E,d,m){const s=[1,E,E+d];return [s[m],...s.filter((_,i)=>i!==m)]}
const ids=new Set;
for(const {E,d,m,C} of small){assert([2,4].includes(E)&&[-1,1].includes(d)&&[0,1,2].includes(m),"small panel");assert(!ids.has([E,d,m].join()),"duplicate small");ids.add([E,d,m].join());assert(C[0].length===2*E,"small modulus");verify(lengths(E,d,m),C)}
assert(ids.size===12,"complete small panel");
const tid=new Set;
for(const {d,m,base,blocks} of templates){
 assert([-1,1].includes(d)&&[0,1,2].includes(m)&&base.length===6&&blocks.length===6&&base.every(x=>x.length===8)&&blocks.every(x=>x.length===4),"template");
 const id=[d,m].join();assert(!tid.has(id),"duplicate template");tid.add(id);
 for(let k=0;k<=2;k++){const E=8+4*k, R=base.map((x,i)=>x[0]+blocks[i].repeat(k)+x.slice(1));
 const C=[R[0]+R[1],R[2]+R[3],R[4]+R[5]];assert(C.every(x=>x.length===2*E),"template modulus");verify(lengths(E,d,m),C)}
}
assert(tid.size===6,"complete templates");
// The unbounded extension is a local-column argument, not this finite test alone:
// in index t=hE+j, h in {0,1}, all shifts 1,E,E±1 use one column
// or two neighboring columns; wrap changes h. Inserting blocks after j=0
// preserves first and last columns. k=0 checks base seam, k=1 both
// base/inserted seams + block interiors, k=2 repeated-block seam.
console.log(JSON.stringify({pass:true,smallPanels:ids.size,templates:tid.size,templatePanels:18,totalPanels:count,inequalities}));
