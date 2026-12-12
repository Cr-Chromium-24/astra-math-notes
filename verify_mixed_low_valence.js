'use strict';
// Exact finite certificate for the mixed low-valence obstruction.
// Standalone: node verify_mixed_low_valence.js
function check(ok,why){if(!ok)throw Error(why)}
const st=[],colors=[0,1,2,3,4,5];

// Enumerate words t, then one point-neighbor hue at each four-valent corner.
for(let k=3;k<=5;k++)for(let mask=0;mask<2**k;mask++){
 const t=Array.from({length:k},(_,j)=>3+(mask>>j&1));
 const prev=i=>(i+k-1)%k, next=i=>(i+1)%k;
 const rows=t.map(()=>[]), spon=Array(k).fill(-1);
 function build(i){
  if(i<k){
   if(t[i]===3){build(i+1);return}
   for(let c=0;c<5;c++){
    if(c<k){
     if(c===i||c===prev(i)||spon[c]>=0)continue;
     if(t[next(i)]===3&&c===next(i))continue;
     if(t[prev(i)]===3&&c===prev(prev(i)))continue;
    }
    if(rows[prev(i)][0]===c||rows[next(i)][0]===c)continue;
    rows[i].push(c);
    if(c<k)spon[c]=i;
    build(i+1);
    if(c<k)spon[c]=-1;
    rows[i].pop();
   }
   return;
  }
  const g=t.map(()=>t.map(()=>false));
  function mark(i,j){g[i][j]=g[j][i]=true}
  for(let u=0;u<k;u++)for(let c of rows[u]){
   if(c<k){mark(u,c);mark(u,next(c))}
   else for(let v=0;v<u;v++)if(rows[v][0]===c)mark(u,v);
  }
  for(let a=0;a<k;a++)for(let b=a+1;b<k;b++)
   for(let c=b+1;c<k;c++)for(let d=c+1;d<k;d++)
    if((g[a][b]&&g[c][d])||(g[a][d]&&g[b][c]))return;
  if(t.some((v,u)=>v===3&&g[u][next(u)]&&g[u][prev(u)]))return;
  st.push({k,t,key:t.join(''),pt:rows.flat(),g,spon:spon.slice(),
           rows:rows.map(r=>r.slice()),H:rows.map((r,u)=>[5,u,...r,prev(u)])});
 }
 build(0);
}

// Rotation fixes the residual labels and label 5.
const rot=(h,k,j)=>h>=k?h:(h+k-j)%k;
function stateName(s,d){
 return s.t.map((_,j)=>s.rows[(j+d)%s.k].map(h=>rot(h,s.k,d)).join('')).join('/');
}
const pos=new Map(st.map((s,i)=>[stateName(s,0),i]));
for(let s of st){
 s.turn=s.t.map((_,j)=>pos.get(stateName(s,j)));
 check(!s.turn.includes(undefined),'missing rotation');
}
function orbit(s){
 const words=[];
 for(let q of s.turn){
  const t=st[q].t.join('')+'~',a=st[q].pt;
  words.push(t+a.join(''));
  if(s.k===3)words.push(t+a.map(c=>c>=3?7-c:c).join(''));
 }
 return words.sort()[0];
}

// Nodes and pair arcs, in deterministic creation order.
function perm(L){
 return L.length?L.flatMap(x=>perm(L.filter(y=>x!==y)).map(a=>[x,...a])):[[]];
}
const sig=(i,j,m)=>i+':'+j+':'+m.join('');
const index=new Map(),start=[],target=[],reverse=[],rel=[],blocks=[];
for(let t of [3,4]){
 const nodes=[],left=new Map();
 for(let [i,s] of st.entries())if(s.t[0]===t){
  for(let ext of perm(colors.slice(t))){
   const pal=colors.map(h=>s.H[0].indexOf(h));
   for(let j=0,v=0;j<6;j++)if(pal[j]<0)pal[j]=ext[v++];
   const plus=pal.map(h=>h<t?(h+1)%t:h);
   const right=s.H[1].map(h=>pal[h]).join('');
   const h=s.H[s.k-1].map(z=>plus[z]),l=h.slice(1).concat(h[0]).join('');
   if(!left.has(l))left.set(l,[]);
   left.get(l).push(nodes.length);
   nodes.push({i,pal,plus,right});
  }
 }
 const out=nodes.map(()=>[]);
 for(let [j,x] of nodes.entries())for(let k of left.get(x.right)||[]){
  const y=nodes[k],s=st[x.i],u=st[y.i];
  if(s.spon[0]>=0&&u.spon[u.k-1]>=0)continue;
  const m=y.plus.map(h=>x.pal.indexOf(h)),key=sig(x.i,y.i,m);
  if(!index.has(key)){
   const inv=colors.map(h=>rot(m.indexOf(rot(h,s.k,s.k-1)),u.k,u.k-1));
   index.set(key,start.length);
   rel.push(m);start.push(x.i);target.push(y.i);
   reverse.push(sig(u.turn[u.k-1],s.turn[1],inv));
  }
  out[j].push([k,index.get(key)]);
 }
 blocks.push({t,out});
}
const rev=reverse.map(k=>index.get(k));
for(let p of rev.keys())check(rev[rev[p]]===p,'raw reversal');

// Enumerate exact-length walks, with a least node as root.
function walks(alive,cb){
 for(let {t,out} of blocks){
  const adj=out.map(L=>L.filter(([v,p])=>alive[p]&&alive[rev[p]]));
  const walk=[];
  function rec(u,v,n){
   if(!n){if(u===v)cb(walk,t);return}
   for(let [z,p] of adj[v])if(z>=u){
    walk.push(p);rec(u,z,n-1);walk.pop();
   }
  }
  for(let u of out.keys())rec(u,u,t);
 }
}
let alive=start.map(()=>true);
console.log('states, raw pair keys:',st.length,start.length);
for(let step=0;step<4;step++){
 const next=alive.map(()=>false);
 walks(alive,w=>{for(let p of w)next[p]=true});
 alive=next;
 console.log('pruning',step+1,alive.filter(Boolean).length);
}

// Pair code: traverse both perimeters in the same direction on the common edge.
function code(p){
 function view(s,flip,pal){
  let h=Array.from({length:s.k},(_,i)=>i);
  if(flip)h.reverse();
  const F=flip?[s.rows[0],...s.rows.slice(1).reverse()]:s.rows;
  return [pal[5],...h.map(i=>pal[i]),9,...F.flatMap(row=>[8,...row.map(i=>pal[i])])];
 }
 const A=view(st[start[p]],false,colors),B=view(st[target[p]],true,rel[p]);
 const map={};let z=0;
 return A.concat(7,B).map(x=>x>=7?x:(map[x]??=z++)).join('');
}
const idx=new Map(),keys=[],identity=[],canonical=[],back=[];
for(let p of start.keys())if(alive[p]){
 const name=code(p);
 if(!idx.has(name)){
  idx.set(name,keys.length);keys.push(name);identity.push(orbit(st[start[p]]));
 }
 canonical[p]=idx.get(name);
 check(identity[canonical[p]]===orbit(st[start[p]]),'ambiguous face');
}
for(let p of start.keys())if(alive[p]){
 const j=canonical[p],k=canonical[rev[p]];
 check(k!==undefined&&(back[j]==null||back[j]===k),'ambiguous reversal');
 back[j]=k;
}

// Geometric filters used only in the final fan inequality.
function feasible(w,t){
 const sectors=w.map(i=>st[start[i]]),L=sectors.map(s=>s.g[0][1]);
 if(t===4&&L.some((a,i)=>a&&L[(i+2)%4]))return false;
 let wide=0,strict=false;
 for(let i=0;i<t;i++){
  const s=sectors[i],p=sectors[(i+t-1)%t],n=sectors[(i+1)%t];
  if(s.spon[0]>=0&&s.spon[s.k-1]>=0){
   wide++;
   if(s.key==='44444'&&s.pt.join('')==='23401')strict=true;
  }else if(p.spon[0]>=0&&n.spon[n.k-1]>=0&&
           s.g[0].some((a,j)=>a&&s.g[1][j]&&s.g[s.k-1][j]))wide++;
 }
 return wide<3||(wide===3&&!strict);
}
const rows=[],seen=new Set();
walks(alive,(w,t)=>{
 if(!feasible(w,t))return;
 const a=w.map(i=>canonical[i]);
 const name=a.map((x,j)=>a.slice(j).concat(a.slice(0,j)).join(',')).sort()[0];
 if(seen.has(name))return;
 seen.add(name);
 const d=w.reduce((z,p)=>z+60-120/st[start[p]].k-120/t,0);
 rows.push([a,d]);
});
console.log('canonical pair keys, fan rows:',keys.length,rows.length);
check(keys.length===3167&&rows.length===11818,'enumeration mismatch');

// Signed integers in base 36. Certificate order is vertex constant, pair slots, then first-occurrence
// transitions of each of the four listed face orbits, in row order.
let ordered=["33334~1","33344~01","33434~41","34344~301"],y=`
8el8a 0 0 4jyfgq 0 0 -81a581 -4lu13t -7tksci 1v2bca 0 0 5ka5yf 50258x -1lt83y
396hfl 0 -5a0d8r -3vmqtd 0 62af0e -20bcao 5515am -3jlir4 -5e0sfl -5c8pf1 0 0 -1i9wa4 c5ded
0 1h6olh 7pcvj 0 2z3rk 55sn8j 2f327t 0 0 -8ls6b 1pqx69 1tadt4 0 gonul 1ken0i
1bvdp1 -s2p2q -ebp8e eqsnc 12ijpy 2s1wdf 35xe40 18yrin bfblc 21bki4 -7hduv 4p3ukz -xy28o 0 -lm784
1pbfib 2dfa7a 0 0 0 0 -8zony0 -2lyw26 -yeipz -7qv7bq 6v21s -3jjt3r 1dagk5 -7p19vz -2s5noj
8ga6ur 0 27ldjf -i8f42 -bymebt -5b5vdu -8nfm4z 0 -aeyelo 18tniq -8uns7x -2aoglv -1c8b17 -2pefkt 8j9k5
-1lvh7m -181191 0 0 -1t3nak -43jk -3de9ob 1685n2 -3234xf qf9h3 5pbtw6 3iha96 -71k4xd -fu78i t9md9
at2g2 -71k4xd -2cz7mt -222jz6 -88572 0 389twm aexwb 0 2egzrj c8vc2 1acll7 647sl5 19e7kl wfl9u
2uywfe 0 h22lr sl6cp 24be9t 0 1xv300 -2nffi 0 23vmex 2gc8mv 18i0tk 3o5v92 i6fij 3n559c
65arf 1zd4jf 0 0 o5lwu 3voae7 314ww5 0 0 0 0 0 -axp86z 550iaf 1tsd9j
-1cllw8 -2be385 -dq0bss -33a0k8 -4wk44s -10q3o 4iivqg 1garkx 0 -1n59le -2b46o2 wd2dx -5ap8o 1cci00 -9xz7wb
-39nmt6 -dtlypo -1y9agb -byak6z -wgzs3 -3vosvx 0 xxbxb c8sq1 0 5u4i7s gtt4n 6ecixa -1dn56x 0
jlvwp -rqv54 1jskmd -5e0sfl 3wdw78 -5zmznp 5e0sfl -6byuo8 2tljo1 -16pqer nh6ut 18qafu 1d3efp 7ulnp 28195u
1xwcmo 1rwrmg 2i6636 5djqab 512his 1od33r 32oi0f q2odr mius0 261rmh 1wv38v 2892n3 1xj031 2lxj9c 1eut5f
3rpkzz 1yoe9p 13xax4 3enmgn 4oyzot 3dpg4x 2o5x3y 37l847 2xmlig 0 2m40i3 3a5je1 0 1thpd1 1uf9oh
4y8b3s 4de269 0 0 0 0 0 0 0 667x0 -1pmjwj 4aj5n1 3sklu0 1nih5 c9e325
7933rv 3630u7 -17p28y 1cek51 5e0sfl 209gbd -2z2ccp d06ngr -45elja aklocb -mt7ql 4i1mfv -1w6nhw uyi12 1n05gs
16zyee 2xwxnx 25jyeg 2hnfcp 12f8hu 4vzdwz isrz2 1ldkb8 3s7kbn 1bh3ry 250vgd -hamcq 1ztbmg zw8qg -9dg7v
vbo6b foalg jojj8 q14f8 jllia 1c64bz 17e3hr 1j72fp 2ybva9 zes4p 1tdy4d -becz4 -f3oo5 xmueh 285s84
0 0 0 282u76 0 1bwyv9 12b3o7 3wk2tf 44qcsj 1m6i6e 1rwgrw 2h3ysg sdkre 0 0
0 2ir0bk 27f82f 1v7wzt -f01mq -1kizr4 q173r 0 0 y1rhy 2fzycy 0 1pvhsx 3f907s rdbcy
2k5v72 y4kxq 37222l 0 2zxuuj -31iip1 0 0 0 0 0 0 0 0 0
0 4ov6u5 -2sb3lt 30dy5a -2al82m -281a5b 337r3w -3iyh3b 0 -dv52n j7gat -5e0sfl -5e0sfl -99nj8y nh6qj
4cj6r rvj7 -dbwxq z3be7 1l4tbv 1wcr34 -6hl7a -12bitv 854c8e -1j34us 6waopo 24fipo 46w94w 0 4lm83t
391z2 wstnh -2ol9dl 17qv5z -2bgwuk 1adtwg pg3lb -ica4w y0exh sjn63 b7pki 2jtpjr 6dqsq9 91igb 0
iilu7 8cs4 htwwj dtsyn 1k0vkp 5pk03 1r8ciq 3npc26 mnvrw 20bajx a8tob 45njbp 34haxy 1axpv6 1s9ngr
n2enl -x7shj -11pu88 -6oy54 0 2eo7os 2306f7 0 0 0 0 0 0 0 0
0 0 -7le8h 4yo45c 97k4k7 -2b25so 9xryr -4twa76 -4d4o68 3v50wi -1p7302 -brv0si -3a73fp esrqrw -1knnu9
6ampr0 0 0 0 0 0 0 0 0 0 0 -5ihvt7 ad5kk 3wu3u4 1pwwfq
2cws8t -20hvgj 339ntr 24saff -1iidwo -2suljc -of2to -10s2wn -3fwzq9 -4nsfrc -4kmga6 3wu3u4 -194bn0 1m5n89 -1p0lut
-1ibnpp -2k1hxx -1xg6pj 0 0 0 0 0 0 0 0 0 0 0 -1b7hwc
4eeaou 36bczc -1pg6l6 -4fme9 -2ckpsp -3iwyzb 4z9f2t 1koozz -1mbpk8 -1gfd9c 2o6yku bswy6y 5l2b9 -1dac7j 239rvp
2xa5uc tnubb 10csgf -cp83e 26esmv 0 0 -h624u -fx3g7 0 0 1vg45n 237yfr 13r0g8 0
18rnfu xsxmh 11t6k9 afkxe 7z3a4 163yvn 1tk3lk 1sohle 3ggiba cumwz 1pcnpp 0 55vnlz 380l1q 4rv3v4
0 57s7bb 0 0 0 88572 2izttm zx4zk 0 0 0 0 0 1ga66b sqfx7
0 2o06l 0 emj3b -4hki4 -8l04z -12p5lj -dx1ih 3ef84n 1z8kr0 -aqzp4 0 0 0 -1l9nvn
2nm9ju 0 csklo ukcxo 18l1t2 7spdoq 647sl5 0 1y20h2 2b1yyj 1hyfvf 1tdjd8 smfxc 5nfs86 0
1io04h -49ei5 55sn8j 39i9dd -30egz 2nacsf 3eljoc 0 35vnu1 0 3s5b7z 0 2pkevb 0 2av6tx
-463iis 2ys06p bcr49 0 0 4w4ewd 9j054 -i9c3y 1sauqx 0 0 0 1ccp4c 1kqheu k6kvj
1cf780 3mfiu7 20e8kv 35t8mj 0 3d9upz -27upa3 -2irw2y -1lwmk 0 0 14g2ga ng5yx 7l7a7 36kcrp
45pj5e 0 7alqp 22ee1q 0 0 28yr7q -o61pg 0 0 zq0ao 1v67ys 1hamn5 1jlosi 1ejg8h
1f21ku 0 t6p73 1du2zn 1m7ba6 x0vsh z0xfs -c479a 1wegoj sbtov 1cxjsq 2jlw2i 5l5mdk f9yrk 58d1rw
-3kfsf t2x82 1kqheu 2p8bp4 1jods8 25c65u 3z2g2s 11ixs5 3krm2n 1htte 2oss8m 2knlsk 220p6e 5j9o2 -6gkb9
0 93vsw 11pu88 2i4m16 2n33r3 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 -2h7dsx -2utvex -27kgez 5uwi08 efqej -69d3h7 -3q8e3f -a4zuak
f3v1a -89ofrv -1v689w -72ogt -t7f5c onc90 -1mvjci uestr -38ojde 7jam1k 0 83imr2 -17vgsj 1snam1 -1m8vri
xf8oo -4eas4x -2ns2ej -4zwzd1 c9om1 -5c8udk -3ndn6x -ym5dk -j65fb 2ojbc6 1ak25c d2xue 25bch1 34pagv 2ybm1n
578agm 0 26yp77 qtifk gjwqu7 0 pr1c4 1ngh8q q4hq3 nmzpd 23tsf7 2k3jrr 23nb7s 2oriig h4991
1zoze1 sotff wc0fn 40k72q 1nneb4 20k8ac 1cdu73 0 -10xcw1 2clypu 0 1a9wjr 28h7d 2clo9k 2vktif
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 -3dy1i 0 cx11zc 2cmckf ahg2uw -8e1e6 -2dohsr 0 1q6bvs 136ilz 1r1fch -1mkem -1v8p61
2gdlje 9xmvmq r9uuz 1rxn6t 34qpun -17g8pz -s51b8 d1qe9w -11elpk -20mxx2 -1n5xec rxkem 4pcaj 3q7no -69diu
-7wwzf 5wpjn xoe0p 0 c4o7s om6g3 26qerm 1eexn5 1fzddl 2kabf0 ilzu dyn6o 1sztj0 -47vdx6 231z2n
-4b2c96 24nika 0 2woett 5kvfe 2oai53 3p4ofm 15wcrk 1quutj pzp93 301nbm -85r4v 3doapy 0 4tpc1j
5j6fh2 4mtkia -vl88g -rk6i2 196ndf -6iq77 0 5hhg0x 0 0 3l9lb9 g5yyj bxx02 3cq3aq 15qpgv
58mm04 -1rpn9i 5dsyme 0 -4fvg6a -1tsirj 1jbo8g 13ncyg wfidq 43ot6z 2248d4 21vcob 3rna1r 0 3wpvfm
1vi8wn 1b2gqc 7mwzhr 0 9yfez 43tcvi 2uta4o 2nzhqg 283xoo 1dexmi 23dyw0 0 l4190 1vq9wf 38o7ib
2rbspr 4428jw 58t3c5 2su9to 2iinvt 161i9z 2s6rt7 -1sbu5w yfl7u 2f4dn7 1exydz 4gp5qp 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 -2bs3ds 2ia8ae -6em4fl lkx7y 0 ov1eg 1c71ux -1rwwdt -3e11d 0 9yky3c -2bdd6h -17vfan
-2wzkel 1qq6sx 3qed6b 1fh89k x5ec6 1xhffj 3d7x44 5e0sfl 3owoyn 3cx8s idhgr 1pameg 1elxeg 1fud29 43dr5n
5c0ds w2gcw 3k5q1f 1xkmpc 4xtra1 -23ds4w kskgg 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 49pjdx t2mxn 1ogtj8 -4u9prk 88yl4 m99gk -3nejro 104rrv
-zq0ao d9zo77 3ma4ii 2wrzg4 4eevoh 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 -r45l8 -5odp6n -3hrnzo -21j6a4
-3bss8 -wnax8 -fpq0k 9ecxdu l0h46 -whrwr 1cq703 265adr 1qfq9i 382mhv nndqb -k04xs 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 1sxycp 2638tz -jhgog -seozu -225ecw zrkhi 262jnx 268mfh d5qaf 3nvinu 15ropr 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 -2iq1vd -3ppcys -41dzjs bywae0 -360dyf -raffj 4sswbn
-ltecl -1o9qeu 0 -1olqvt 0 -1e7pz6 1hmw8d 0 8zn4z czw2r 15y0bq nqsxk 0 aqf6q 12duu6
24t6u5 21mpk9 1dgeiv 0 0 -48w4l 6axxn 0 3k09rz 2hrwdt 1658mt -13exzr ar6kp 1c8pwa 17yjn
44opl3 2c3wxh 1b9f5r -7mxs5 -1j77py -3pc40y jur28 -imv8y 7inou 2ap0b4 2kf8rk 9ejck6 as1kv6 1jcyhg 0
2f8llm 0 1u3vc9 0 -7p9q2 0 1bti2n bzigvp a6xo83 4wni6t 15nrhq 35yxa8 0 3mn8ne 0
4fsx5u 5w33c5 2jmwi8 1x9e7j m5twt 2wjpnv 356i9o 1jkm39 3h79zk 7g3cer 2nct41 30zwvs 20khuz 3ditk0 55g8uk
3f95x5 3hqvl3 3n2tep 2pi6i3 4bdikd -xq2gw -8rkcs 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 ozl39 -2gmn8n -2qcvu 25turk s57yl w74fc -21afh7 5ba1zy 2ebdc2 epgfs 14xuv2 0
10fm4s -ul4u4 -1f7jn 77f5a 150jjh 0 hpw3e -nb1lm 11gfee 9ugzy 2f3c6a 0 -bj78o p8gni 0
ryj8w 0 1lz5q8 1c0vmd x67qf 0 -p535i 1n46n3 0 1qnk4h -18qr3x l9u2z 47hism 11f5za aimz
1qlh36 18bj9 4xawk -169ipu 1v4dtz -1k1vzr 1gb05r espg7 3pdz3a 13zvbv 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 b3uka 10y8q4 2lh5p6 -5risk6 2jpqjy s6zg2 yvxl6 -u5ksq -e62yn wuqiu -jnjtf -1hmdq8
-qb6ub -z12om -954pi -13jycn -2krji z3xgl c9ih -1y2897 18x8u7 1pb9mx 0 -28c29j 220dlo 0 0
-z5820 76idv8 134i8j yprxw x1gbb 0 0 -148zqw 34ax8h 28tv3k 0 ip6tx i3uvd 0 0
-enav -1g43wq -xwwoq -zcny2 0 -abq5w ui9ff -gmc4o g1hlu 0 -wyik -1hz3t6 -3ngesv -drrho lyiyj
15unqo -tjgac 1xuyu7 3egujv 2gsv41 1pqkw7 0 x0sbl 3r7akh -8fin5 oijyv 2hw11a 3thk9c 12qddz -cw1r4
1lzst y5vu8 161u0v ttic1 2xs9dh 30ptdp 3hi5ig 4nbulw waspf -e44ds 1swgcq -nuo7u nkwyg 1wdc59 328yln
3brk7s 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 -klout 1i8l1 cmhpc 1vpyrj -kh9tq -1hugu5 -163h1t
-208wje 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 2v2ja8 1ua92q 1m8vri 2n7aqm -23mbj2 -2p8ir6 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 -4e5o50 -10jalp 0 0
0 0 12ttp7 0 19irub 0 -3j8pi 18jd3u 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 -4eas4x -4zwzd1 -5c8udk -1y1xhh
vr8hc a9d5c 1vayf 1zrfg2 2drl68 ogfpy 19lnvb -v6cdk 4gfya 1th3ba -p64fz naym1 28wd89 hcsmf 26oyzo
2h7cco 14g4q3 94qsf -2so30g 938fz b5erm 0 1p1u8s 2ravem sa151 -wepm6 22rzp8 1fac9v xc6gt 28s0lt
38vxrs e9ka1 5vghvz 231i2o 4ldw 0 1x50eb 8gni2 -953t9 -e2b6z h9f58 25oncg 1536l3 2tcilx 1ufpj8
1w5dtj 31qiof 1gsg7b 2dgo3w 24ndyn 2hrvqe 0 e8zp5 1l3lbi 1wkn5g 4xqiu ug25f 4mt34g 3wuzgp 24t6vr
50mt21 1srjg4 cwx0g 3hxu3t -cn77o 1g4ix0 29oalf 4dk0sq 48nen9 1dkqrl -9hkvd 15tzs3 -4ax3o yjbb4 2n0mex
-xx1se u39ez lpipd -c9d43 1ich4x 13m1pv -llbkl 23nb7s 3wk1bq pmdyk 67x00 0 37o7t4 1y9bls vf370
-2gh9gq -1uqc8z 3txhn -2nsa2v -qn9ok 0 1gf7vk 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
39onb7 1k9nx7 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 -1au1v9 0 wo4e 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 -5sa0q 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
1tb3t0 -dq0q0 -gqebg 1nfry6 8fujs -folp2 -1dmkhz es8ux sugon -2hvo87 xda6i 2aqwfy 25kxsj cfinc -23x8vu
-vd0oi 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 mx1dl 8l9zz -c4sj9 2xdcw -bj7yl 0 -fsbqr
0 0 1sigqz 0 -ztze9 ui6xc i43sb 1h3n92 5s0ex 1um426 28yd16 -no39c 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 -apq9l 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 -bnaf7 -1aesj3 0 0 0 0 0 0
0 1mij49 0 1i2h84 -yqdtq 1gg5j -slfhd 0 -26h4qi 0 0 0 f4f4d 0 0
0 -2gzy0f -mjuu1 -du1yb -l1vxl xyqe0 ds7q5 -3mu5hl 0 0 0 3fwcn 0 -2g2c95 -2x4ug3
-gox13 -118jck 0 -ex71b 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 -ryc4 -x5gpk -tdlk6 -p08o4 cgo3h 15j8j7 jw0qx yff0l hg17 -1lvri
-dkmo0 23d78u m0lme 8j8i9 i6o4r 0 0 0 12yfxo 0 -1s7imi 2mx4yi -r6iu 16fcl1 7sxm4
0 9sljl -2d4gxi -11mh05 0 0 0 -ripfq -190uor -13s70t -15o7s6 0 -uwsjf -1rlal0 0
6arvp -4ksvvl -rba9w 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 -cscjp -j5a3v -12yfxo 0 0 0 -1f0crr 0 0
16p2uq nz9gn 0 -gt7i6 -34yc4n -57w0nw 0 0 0 0 0 -hnt00 m3ob2 -aa0ls u24bi
0 0 0 0 0 0 0 0 0 0 0 k3pmp 17hao3 38old 1vedr2
-34ved iz3bh tdfwm 1uawaa dip75 1gj7w7 -t665t 2lhu9v 6f24l qnvja 6k5wl 0 0 0 22jodh
1oqntc 0 -jzykc 8581g 1gzvdw d7196 -ijzfs ia0d2 p3n28 0 0 0 0 -7ejlt -fs9a9
eqtf6 -12mh4f -uo877 -1izh37 -nuli1 2vmno 1el0w1 1j5stz -ku57b 0 0 2znnv -yc2da 27twc3 0
0 0 0 0 m2c8f -3ek50 0 19nu2 o6uj4 0 3779s9 -21wb91 aydd9 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 -k3lsa -juc19
-ogrox a0pk4 0 0 0 0 0 0 0 0 0 0 0 0 0
-16wcpg jl4qy -nl9x6 ulr0i aa0ls wyv69 -1wxngw -cjda7 81fjg n1v07 6tgya -o5nme 0 0 0
-1q9n2c -1dcn23 0 0 0 0 0 0 0 0 13t96x 0 8r880 -a0ka8 -3pt62t
-2eb65g 0 0 -3gsda 1irwft 0 0 0 0 -bc76i 0 -b8orf 1rnf1w 0 1y6f3h
0 -7n6hw 0 -6fiwx -1910ek -19s1u2 -ylr35 -2d9z2g rroh2 -9syl0 0 0 0 0 0
8dpog uj2pf 34qlt -h24cr feqy9 p5226 0 z81tk 2mtz0o -14rw7q 0 0 0 0 1cfets
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 -16fcl1 0 0 0 0 0 0 0 0 1euspv -8vehd 0
0 0 0 0 0 0 0 1aevjd -jw0qx 0 0 0 0 7432 0
0 0 23kku6 0 0 -13j049 -uvpcz -153ize -1u28kf 7vnq4 srqg9 0 0 0 0
0 0 0 0 tg3o8 zvsr9 2ia7bi nnzgv 0 2fn9f2 0 0 0 0 0
0 0 0 0 -bkynu -vbc7j nn35r 1sptz1 2b90cv 4ewbkm -1mdjql 0 0 0 sg9f8
-aq1ts -1oe93e 1p6d2i zq0ao 0 0 0 0 0 0 qwzn8 em36x -w1n6z -1lbfp6 -digt5
-besgd 0 0 -2ia7bi 0 0 0 0 0 0 0 6cgd5 -142aj6 -dsbn3 -lj45b
-5ohha 0 11z50q -xg12m 0 0 0 0 -q49jp 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 9sljl -2d4gxi -11mh05 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 -24w3hb -n93jr -3lnfj c1qfj -3gjni -1is8b3 0 0 0 0 0 0
0 0 0 0 0 0 0 -12ev9t 3ti9c -1a1tsm k1iu0 -15pez 36qsoy -2xba25 0
0 0 0 0 0 0 0 0 0 0 1y6f3h -1137na -1tvvaz 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 16gb4h q5mcb 11tnlw 24pvu4 3o057i -kewin 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 1bwp7i 1c8uhx 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 jah81 11tnlw 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 11cp0e 7aa3u -2o27qf 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 11tnlw -36le49 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 2hivyf -c15lo 3 3 t16ug -3bo17j myug6 u559c 3 ougmy 3 3
3 y2gp -c95tm 3 3 3 3 -ougms 31ldki 3 c95ts cjq3s 3 3 e3lzg
3 3 3 bc0wd -sofgm -zsw1v -sofgm 3 3 -k0zwi 3 3 3 3 3
-muk84 3 -5rc60 3 -ti5ua 1kozug -i5mt2 1kozug -b8w0q 3 5w97jq o0cri o0cri 3 o0cri
o0cri 3 3 7n9xn 3 3 3 3 3 3 3 3 3 3 3
31dq3p 1w7uiq 3 3 -7ike1e -d78a8 -9dhasy 8w33r muk8a 3 muk8a muk8a 5ikie 5ikie 3
3 3 3 28mvl6 3ox6ei 2ra99 1fobxd 4sg5tn 3 1no8u1 c95ts ycc7h 3 -2go5q -ukohc
-86mxj k7sgr 3 gn8j 373425 visl6 y2gp 3 3 1no8u1 3 -9hvkg 6oab9 -2ajf9d 3
3 1catc0 -7ike1e -9oapfe 1hn78r 1s11ci -7ike1e -u4sr8 -49sth 3 56s32a 3 5ikie 2ra99 23m8vw
3 b3dak wd4pg 13mw4z -7yfxe -vcs49 543g0a -9oapfe nwe6c 4m1za4 9hvkm byxjp 3 lyqlo -2ra93
3 ocgap 2ra99 -touzs 3 3 3 3 -15sj5 49stn -hryyh 1dai5i kms8c 49stn bnl89e
kdb6n 3 iec1n 3 sx6yy -cwtpi -droe0 -fvufn 3 3 -kms86 5ikie 3 u4nsv 3
-5kss3 3 3 -e3lza 86mxp 3tejd9 afxftg -pm37y f0opi 4kqod e2m8w p0g35 -1a8dve 7c0xi f0opi
afy18 afy18 dyh4m 3 -hbzpt 3 -dyh4g -49sth 3 4ijhr4 53alo0 2ra99 fyijj axoof 3
opd2i 3 9hvkm byxjp 3 -e3lza no5l 3 113mgn 3 1oj3a0 3 1oj3a0 hwuc4 3
afy18 -6qlbb afy18 3 3 ougmy -281d3e 22mxj4 3 -xk8v k1cp5 22mxj4 23eg1v yq07b -59mqnt
1buitm 3 164f99 3 3 3 8c31f droe6 3 3 -sx6ys 3 -10i7hp 3 o8xke
3 ushze 3 v2q9h 3 ewxs3 16691q 3 1k13gw afy18 5csnn8 3 3 tgl10 -ngcoz
3 y2gp 5noif dxg3hl gtsomz 1uh1i1 3 -fyijd i064q 3 -b76va 3 -b76va 3 -d78a8
3 3 -fyijd 3 3 -no5f 3 3 3 gq3yt -no5f -afy12 3 3 9pk49
1k13gw 3 3 3 -afy12 euicqn -2ra93 3 3 -r0o88 1rvon2 -em6fb -u5596 3 3
3 -9fkk9 3 -5dr0nr 31okc -a5jpz 3 -1zct0e 3 1xin4b 3 3 1catc0 3 3
c95ts 3 dw6z3 3 dw6z3 22ooww 2ra99 2ra99 b76vg 3 3 3 3 3 3
3 d78ae 3 fyijj 11vitr 3 afy18 -8c319 a9jy6 8quj1 kv5yj a6u77 3 gntpc c9e3j
1f7gpr 3 no5l 1q3h2m we0uh oef5r 3 3 3 1wo0mo 3 8fbcm -5flco -1li6y 3
-gfwgv 4v592 -droe0 3 3 3 3 -x5f0p -d78a8 3 3 3 8c31f at50i 4swx46
yaf5w g05ju 1o2p6h -2gv7sr gntpc iec1n -1buitg b0570 -tg6rw cygzl 3 g05ju iec1n -3secc7 3
o6shg 2rqo3 l53x7 -3secc7 3 -l2g0p 8v8gt -3pcpo a9jy6 -8uwdp 3 3 3 3 no5l
3 -500cr 3gjo7j c95ts 1xoa46 -2ra93 9rtfeq -d78a8 sfp9m 3 3 -5iki8 3 -2hivy9 3
3 -1k13gq sx6yy a6u77 3 3 3 3 3 3 -b76va 3 7ons2 -6ztu3 oef5r
-x5f0p b76vg 3 3 3 3 1ybso -i3znf 3 fbx97 13d504 1avge0 3 3 voh84
-1k13gq -246n0l vdem3 -9hf5m -5igld6 3 3 3 3 -1acnb0 -d78a8 3 3 -fyijd droe6
3 g8qd9 106b07 4v592 -fyijd -i3znf k7sgr 3 3 190pbz 2tsteh 3 -esff0 -16ovcv -98mbu1
3 -2ie7b5 -bb6r8r 3 7phktm 67vj1e 673xm2 -yq075 -13fwy2 i0osg fjirz oef5r oef5r -p5nft -2cahi
-kg3p d78ae -5flco 3 -5flco 3 3 3 -1edzyn emg1x -1edzyn 8c31f 3 3 3
23m6u5 3 3 3 3 -afy12 3 2fpkox 190pbz 3 -x82rm 3 -ho5j8 3 -13d4zy
-1vyw8l -3uzt83 -3cjcxd 3orbqc -11ryo5 56qil7 -57sv7u -oyh8 3 32xij -a45cl -u5596 3 -odt33 3
-2hivy9 3 3 3 -35j8po -35j8po 511i38 3 3 -35j8po -9hius -6q8ln 3 -19mwhl -8ds3hx
3 3 3 3 3 -1226y8 3 3 -2hivy9 3 -foxax -2hivy9 -2p65vt 8jc5jv 3
3 5nqss 3 -1gpsh 3 56n3le 3 3 3 3 3 3 1nt62c 3 3
3 3 3 -u5596 -u5596 -u5596 1t0dan -6zgou -q82hg 3 21kdez 3 2hurvf -2ra93 1k13gw
3 16tv6l 1h9t7q 3 -fyijd 3 39iqq5 -fyijd 4re0ry 3 3 -1d09hw -e3lza 3 3
3 3 3 3 3 3 3 u4nsv hvhz6 6ztw1x 39a5se 3 3 3 3
-5iki8 3 2byer -8v8gn 3 -hapq3 -vkdgl 1fyyb2 2hwf1t 3 4vdwys 14u6p8 183jrt -1exno7 3
3ah4h 3 3 3 -1ccv2q -1qmit8 -238th3 2a9549 3 4nqn18 x6wro 10g9u9 -1mkxlr 3 4gkra4
3 -7h0fn 3 2qpk41 3ft6vf 3 3 5q7un 3 3 3 9hvkm 3 3 3
1sw6gk a5jq5 3 3 3 3 5764e1 -8nup9 3 3f723s 44aov7 vvo1o 16ovd1 3 3
vvo1o 3 3 3 3 3lwumo 3 3 -1qgich 3 3 3 -9ikh3 -vhb2o 2hemm5
36i9dj -86mxj 3p2fck -113mgh 3 1x3d2c 2m6ztq 3 3 c3e50 -2a3q8o 3 3 3 3
-xix8i -1jhnu3 13re41 1sv0vf 3 a53ba 49stn 3 3 giync 3 -918tz giync 3 3
2n93h8 -9hvkg 3 3 -hvhz0 3 113mgn 1pjnz7 3 113mgn melii 3 -4wn3qb 1ccfow 3
nwe6c 3 41y02 a5jq5 droe6 1msdq1 -euicqh 3 3 -aeb0 3bqd1 3 -hgoro -cwtz4 3
3 3m4o4 3 -afxfta 1msdq1 -euicqh 3 ycc7h 15a1b7 melii 3 3 -4wn3qb 3 -d78a8
3 3 nwe6c 3 -a5jpz -afxfta -8w6m3 2ac9i1 19zrvm 40hipx 3 3 zn7k2 -pa2d s40bp
3 -6ixz2 -6ixz2 3 3 3 3 -1qfj31 3 3 3 3 3 -y2gj c95ts
3 3 -gntp6 3 -f1fl7 -z2fhs 3 -tb3bp 3 o0cri -ougms -rlqvy 3 3 3
3 3 c95ts c95ts 3 -y2gj 9hvkm fk0utr -y2gj -no5f o0cri qd02w 3 6qlbh 2ra99
3 3 3 3 -gs10l -abg6g 3 3 -y2gj -afy12 3 3 3 4nr46d 3
71oj 1204te t8tix h7qvm -sofgm 3 3 1oxln 3bqd1 nwe6c 3 -afy12 3 tp9z5 3
-tqcxr -pygy1 -1fe8i -15q69 3 -g5sqi -1lrpaq -ycc7b 514rw 8t0rm 3 -10v2e8 3 -e9nqf -1292rl
nk3gk -1h2n1u -1btb2v -1wn1bw -1mj1yo -1hvnh5 -2awp2f -11zt1f -ax2i 3 -731x3 3 3 1oq90n -nms90
-286232 3 3 3rvzt 3 qetu 3 -e9nqf 3 3 3 3 3 3 3
-e9nqf 3 3 3 164r8g 3 19wn86 3 2xjjow 3 aeb6 -16691k e3u97 3 3
3 3 3 3 3 3 -ei5z7 3 3 3 -13mw4t -1wsl94 k00bx 2ra99 3
-13mw4t -2gpfo8 jpm0t 3 3 -e3lza -k5ydk 3 -afy12 -fjirt -tn4r6 -zph5g -jtmpq c95ts 3
3 -gntp6 3 1rk03 -omhgn -t16ua -iv5ak -d5cek -1f7gpl 3 3 3 -13rees -1no8tv 3
-y2gj -no5f 3 3 3 -e3lza 3 3 3 3 3 -d78a8 -106b01 cw943 -2sq860
-hu9s6 3 -3dcxgn -e3ev6 g778a t7x99 wzt8z -28mo14 3 -touzs -2t9dbr 3 3 pj2z1 -pygy1
poksr -1kozua 3 -1exno7 3 2ra99 3 1k8lhk -q5p9p 1o0hha 3 3 eih6y 3 -113mgh
-279vi4 -9hvkg 3 -3rnpw 39zbaj 1k13gw 3 -1hqpp6 ml2xd 3 3 melii 3 -9hvkg 2et8cy
-67eg2 2i8r0h -2ra93 -pqcyw is1o6 -jjb9q -3ngu1 3 cwtza 3 3 3 giync 113mgn a8a5
2ra99 3 3 3 -1wsl94 -2gpfo8 -1hvnh5 -t16ua 3 -86mxj -86mxj -hg4qt 3 -8na5z -13pfim
-6iqdz -o6sha -o6sha -1ud1ix o8xke -o6sha yduog 10g4cr no5l 9lxod 3 -86mxj -fso5g 3 4w5t5z
3 1c738e -euicqh 3 -afxfta 3 20k8w3 -3tejd3 3 pm384 3 3 3 3 3
3 -d78a8 -2ra93 3 3iv0cy 32e1z7 -2ra93 3 26wqwf -8yop8 1z9gyw 3 3 -86mxj 3
3 3 3 3 -1cfncr 3 -113mgh -1085sm -1e5co6 yhl5u 3 -9m5tk -2ra93 3 hvhz6
-c95tm -1cfncr 3 -1904p9 -2wlpy -q5p9p 3 3 -6ixz2 3 -kknt8 -ycc7b -86mxj -ka9i5 -ycc7b
-7w8mg -1qqwuv -24il8y -k7ezz 26l9rz 2pjn59 umswg 31cxqc -bc0w7 1d29ob 1m5h0o 1ca9xu 3 3 vgny
3 -pppe3 -zkwgx 3 1pq0jk -smr8s 3 1x8br7 3 -omhgn 2c8co2 -wo7rn -10te6e -26zn82 c95ts
covhl -xix8i -1jhnu3 3 -lyqli 3 -lyqli -5he7n7 3 -d78a8 -z5yvt 3 -cmlp2 -kknt8 49stn
rhgn0 ycc7h yegmf 3 3 49stn -9hvkg -3tejd3 7k9y1 -67eg2 pm384 -ougms mdsh5 -5he7n7 -4wn3qb
3 -aj59z 3 -7h0fn 3 -31x772 -12d2d -2ra93 1zcf7b -3wmq6 -1lt1pi -141v5 7caui 3 -2z0phu
1u4mv ukohi -bc0w7 3 -7wi8p -6ixz2 -1l99lt -11bpmo -11bpmo -1wmf1k -2il5n5 -1wduzb -1wduzb -9ikh3 -vhb2o
-h5uen -134l08 -1kozua 3 -1kozua 3 2mi83w 3 3 -4qhzj 291z9f 3 3 -11ljif 3
3 2bdlcd 3 gjuyw b584r h09ol 12goc 3 gjuyw 3 3 b584r h09ol sk2qx 1b9uvn
h09ol 14f2qi 14f2qi gjuyw toy63 16bs3g gi8ip 3 1oq8sw toy63 toy63 3 toy63 3 3
3 3 1iol0v 1eidp 3 3 3l3ipr 1fc4w2 3 y22s5 u5u06 2g4j1w 186lsg 3 1ezpjm
3 2aek94 3 2l8hqt 80ov2 3 3 1s8jk7 1esxvq 3 3 3 3 9g44q uafkl
-jzlvk ilx90 3 h8vvt 3 2vrnw5 3 3 3 3 b8dmd2 9kejij 2167k 1nzqf2 -gjcny
1vw9em ru7ph znbaa znbaa 2jqh91 186lsg 3 a9ln0v 5wrd18 zc6dl -2l8hqn 3 -14mwiu 3 3
1q6uo 7mhzd -em16c 15xyyr 3 5btq8 3 -i677v cybpi jwjpt -25ly38 1e807k xgh0l 2m7e3v tbr4q
3fm789 3 1hzypm 1enw2j 1fokcc 3 -1j76xf 95t4d 3 1dn8er -9g44k wj7wl dxsc6 bg7ez 7y7ry
bg7ez 3 10mede dhdmg 33oarc 2dfe60 1d3xpc 1i350q 49dami pfvys 1g3hkl 3 3 3 3
3 cpvti 7nv9bz -j38mc ed8e6 3 3 y2he4 3 12apbg y2he4 3 -1ino13 3 40q1up
7t3kw -f1ux3 3 1tkfw3 170hjb 3 3 3 -dfff9 -hydcc 3 -f1ux3 3 3 3
5r0b1 -a1ix3 f1ux9 -z4hcl -t2p48 -t2p48 3 24df4 3 1hbsdt z7mjo 75ou6 3 5zvkte 3
hebyn 3 l3vlq 3 1s2rf2 -1s2rew 1bib9v 3 3 1f30b8 1dm9eu 3 f1ux9 f1ux9 3faz0
-1ukzdx 3 3 3o9f0v 3 3 3 13qnv7 3 3 -b6l47 -d422b 3 3 3
3 3 1jcyla 3 3 3 30pb1 3 3 1nzqf2 -738ja 1atwek 1atwek 2dl224 -kzv7y
15bbeb 4i8hl 10cwp l3zst 1ta3f8 -likji bxwh0 -2fbx3 vtmeq 3hw27u p3dug 3 1afegq -314e9r wi03b
-rbcl6 ba6je 1yv8im 3 3 3klpij 45jml 3 -sk2qr 24sn8g dptih 1b6aiz b2jrk a1ix9 11ljdi
-12twee 17nkxe 3 64lmk -1hy69o -5q045 p1nog 1ncope 3 ydl3p fkpr7 -xgh0f 3 1th9ia 3
3 -ed8e0 3 3 12r5nn 186lsg -32fa29 hokmt hokmt 3 1l03x6 7okkq 3 3 3
3 99fsc 3 13zfp4 -vqs65 -ap52z 3 -7t3kq -i80b6 qfzeu -rjz5o 1p4ksq 1lddfp g1926 -1czjat
-6ocb -j1urk 3 -13giou 3 3 -1421p2 3 pbwwl aewqj m9ld8 -g7p26 -kwjh6 1f7skx -bxwgu
3 3 3 -3g15y 3 -2syiyz 3 27rvbr z8e21 1b6aiz 3 3 -3g15y 3 -2syiyz
-ivi7e j0t9x aeqcr tfq0d 3tw0up 2z60xy 3 3 3 3 -de8ul -aewqd 3 3 3
3 3 3 -5btq2 hokmt 3 3 3 3 -3g15y 3 -2syiyz 3 3 -ejf8a
632ze -aabto -omwxd 1bapyj -nucms g7p2c toy63 3 upzwu 3 15aoth 3 3 -ohvoy 3
-gepm -3g15y 3 -2syiyz -1lh1by -jkpun -s6srt -95t47 2rahq5 1wkhte 21f0a9 wlksv -bxwgu 3 3
3 -3g15y 3 -2syiyz -17h95v -17h95v -fxa04 -17akth -1gqoy5 -2bgouw -1kwol8 -1kwol8 -tcpfh -1kq08u -1u64dh
-2ow4a8 3 3 3 -toy5x 111qu 3 -jognb 6h53r 3 -jhsax hi31x -1oq8sq -6b2b mu3ak
-dlove -1nseh 3 2tyef4 b3e2f 3 -2ef3qm kzv84 xjlqe -7t3kq -hi59r qfzeu -d97rg biz8s 1ar8yx
g1926 d6rnc kzv84 3 veryl 37i3bx kzv84 dlovk d6rnc 184vz2 856g17 3 -186lsa 6tvd3 3enps
-nz6f0 2ibg27 -cpvtc 6dct4 1220x3 397k3o geps 68n8g 3 6jn6qx 3 48xtbz 397k3o 8soq9 269gbc
1obj2u ez9z9 -4p6yd kql76 -l3vlk 266a08 38smvg geps 3 3 5v1jx 3 1kzv8a 3 3
geps d6rnc d6rnc 3 3 5j5um 3 -gepm wi03b 3 3 -mjpbl -1f5tqi 3 3
e26y4 -dmshb 3 3 2167k 3 3 2167k -2bdlc7 3faz0 3 3 3 3 -n50qv
-u89a8 3 -738ja -znba4 184k1k 3mxjlu 3 -1gw75u 3 184k1k lagr3 o4y5x 115y2f 3 -9m4dk
7w5hg n3hfg kql76 7n42c 3 1tdylq 7t3kw -ru7pb 3 ahtfc 1opyso 3s9gr h8vvt 7t3kw 1f95x9
geps 3 3 51wc2 3 3 -3qmr9d -3hzmz 2hkx9 jt5ep 3 9g44q 3 qfzeu -3rp7xm
3 -znba4 2dqpii 2hkx9 1f95x9 3vpop 3 3z1t4u -qfpbp 3 3 wyet0 -g1920 gi8ip -m3alv
-17h95v -1kwol8 3 2beqa6 97lyh 3 2m2jcq 7e6cn 3 7t3kw qpvcc 3 3 1n41sh 1ftt9z
7e6cn 3 7t3kw wg2n1 3 3 3 3 3 3 -qw41f -2u95b 184k1k -gepm -ex85
biz8s -lkab9 3 7rvs3u -3g15y 3 -2syiyz -upzwo 3 -258c6z 3 p803u -4uena 1a4cgn 62arj
1g91as 2av4ew 35l4bn -advis -9c62o 160p5z 3 3 3 -bgfcj -ex85 l45op -2mi83q -291z99 3
2ah4lx g1926 1i9vff -xgh0f dptih 3 -aewqd -j0znj 3 3 -xgh0f -n1k9z 3 -24bh9n 4p5u
-xgh0f 2b2j8g de8ur ed8e6 9y7oq 1pwgyu -1u64q6 3 -cmtxa -93tbv 6dct4 abogq 10xsu3 kql76 2p0r7h
3 bxwh0 -3g15y -2syiyz 3 -aewqd y92zn 3 -14h8fk 3 -1znta 3 -1hoqdk -nwacr -l3vlk
2pmgg 3 1lkv0x 73wld qfzeu -291z99 2g6y51 aeqcr 3maj5j 9xg2f 17h2wz -4we3u -6bpr9 3 3
3 qfzeu 26qu0e d97rm ex065 -1kwol8 -1kwol8 -tcpfh -1kq08u 239fnn -m2qdu 3 -3g15y -2syiyz 3
-aewqd y92zn 3hzn5 3takt -18nzpx 3 -msvkk 3 -aewqd y92zn bg7ez kqw66 jzlvq 1n86ll rm0p5
qyu8s 170hjb 170hjb -w8y49 3 3 3 -1ndqr2 -2eszk7 170hjb k6e8u n0vno fegu9 52z3z 3
-lv45a -j2pe3 3 3 buoms -thfqs 3 -15lvu7 -hokmn -wlksp -6t3r3 -1ltkwg glrfn -9kviw 9g44q
1fejis 8zfu6 -291z99 -291z99 -1fnk63 -291z99 -291z99 -1vnqel -1yn2is -15ok6d -1znta zt0r0 -1x4qtc 3 -nucms
toy63 upzwu 3 3 3 3 3 3 3 upzwu -14f2qc -buzzi -6ylpt -14f2qc -u05zv
3 -14f2qc 4p5u 3 -1h4c67 -1084ne -gp7i0 -1iacat -160p5t 3 -p233p q2ckj 3 -64lme -1vbycr
3 -ru7pb -14r0rn -291z99 -16fme1 zzbf -2z7y4i -26qenw -corxt -p7f3d -6tqdz -73wvx -2cynuo -2aek8y -3yeanx
3 1tnxjz -9j459 1pv4n -busga -fkpr1 -2vrnvz o4pen -33oar6 upzwu u9l75 l6vrj 3 3 222m6
700s 3 -dgmez 1xgy7 3 3 -yslq -1efqty 9g44q -upzwo 3 -c6y0u -1ghwif bvp4b 3
-1ystgb -66tr2 3 -1qd3sg 3 -5emu2 -204lar -2z1lya 3 3 ldgco 111qu 3 -gg6a8 -4i9tb
3 2ctzgy 3 -2io757 -1zl0k1 -2mbjrc -3qhnsr -24bm1i 3 3 -8bhtc 111qu -toy5x -3fm783 -33oar6
-iyntm 3 -f69wm -4498xf 3 3 -14lfy 114kip -19ps38 27jo7b -21vep3 -1bglwq -jvdi2 3 -2907n2
3 3 3 -291z99 -1lddfj -g1920 -g1920 -115y29 -qfzeo 3 -19iosu -1uik0w x79yx 1bcwl2 -sk2qr
-1044tv -2mi83q -9hdck 3 3 -9g44k -wa7f2 -95t47 8rdgh -sk2qr d9ki6 d9ki6 -iciso -17h95v -1a7ji6
-1kwol8 kql76 jzlvq -19iosu -19iosu -ugtvo -2mi83q -7thbk -ex05z -29dxiu -19iosu w7n56 -e0nld -8cqqi -ilx8u
3 3 -1okprk -17h95v -1kwol8 nucmy -7thjn -cjqi7 -1a7ji6 3 azuqb 3 9g44q 7e6cn 3
-to9d2 3 3 -bj7tp 8soq9 -1kwol8 198gw7 medlq 3 3 7e6cn -2mi83q 7t3kw kzv84 -knkic
3 x9lru 1bq6zt -wi035 -2ojeb7 -1bjv0b yx9lj 3 3 -1kwol8 -6tqdz -23415o -2ztugn -18kyga -1hra8n
1l2ij -12q9x5 -aknba -239fnh -t2p48 -2mi83q 3 -mu3ae -cmitx -do8a1 3 3 -2mi83q 3 -mu3ae
-jzlvk 8zfu6 wptb1 3 3 -1fokc6 usk9o 1x3kjl 2p975g -6oyle -znba4 3 -v1nnx 3 -hc7yr
-291z99 -291z99 -xnoq6 3 -14erdf mpomu -3hslb 3 xd04 1hfojl fqgs6 3 5emu8 3 secom
-24bh9n 3 -g7p26 -2aek8y 5emu8 -1fokc6 -amm7v -1fokc6 2n6w4o 3 -1cv8l4 -1q3aov 3 -ru7pb -1bjvgi
3 rl8es -2cizt 3 -xf5oe jzlvq mwzig 1u6tfh 13coj4 3 -1znta -27c6kl 359ov 3 3
xaq81 10hv9h 3 -1fokc6 usk9o 21bxp -ex85 -ijlk3 -15g0jc -7x5ac -11uttk -29dii6 13m3o 3 -txoj5
3 2z60xy 17vmbe -qu4w9 -2p69 -qwe4d -lbj2h -1j5j5g 3 -29s4y6 3 3 -gepm 3 -12lj4h
1wkhte -1933l1 -1eoeox 3 3 5ia50 -ofee8 -17h95v figp0 3 -toy5x 3 wc813 -1ssrc8 -2aw1u0
-12y8kd -12y8kd 3 5mk3p -1fv6e9 3 3 -wyz0v -gepm -j6yek -3g15y -1cxsfr 3 3 -2syiyz
3 -10fs5v 3 -m59io -gg6a8 3 -1j1pet -gepm -40qgy -26g3iq -hg5wa -upzwo 3 -3opgom -3763d
-24bh9n -2mi83q -3sb7om 19lmzx 3hbjl2 -2mi83q 2gd9sh -17h95v -3g15y -1kwol8 -1ndz3b 1zj106 -2syiyz ef206 3
3 6uanu -1kwol8 -p5wez -1eqr4e -41haf -xjlq8 754o7 3 3 ugs41 1x58ia 3 -dmwz8 3
3 ugs41 3 1uezlz 3 -204wni ugs41 ugs41 1izcyj 1teonw 3 1xtz0q 1xtz0q 3 204wno
2axn2 1jt9kd 204wno 3 3 -uodwm 1xtz0q 3 3 3 3 3 2zg7dk 7d5ot 9br5s
-sj1nj -dofld -dofld -dofld -dofld 3 -dofld 21fdm6 21fdm6 3 1vrl7s -5nseb -3p6xc 3 8iftp
3 cbtrr 5nseh 3 -3nyr8 -czpwy 3 3nyre -1izcyd -9br5m 7angq -f9ndi -9br5m -9br5m 3
3 17l60x 3 -9br5m 47zdvk 1ofnp5 1s3mgg 21fdm6 3 3 1s3mgg avipc 8gdsa 3 rt57e
-mm3a 3 ns37a 3 3 3nyre -5nseb 3 3 6o1dd -1ylgw 3 -754o1 -754o1 26mhp
edpie 36qs6n 6t3hx -754o1 3nyre 1c15ev 3 -9br5m 3 ezjk6 5nseh 3 -ftjgu 3 3
3 -9br5m 3 4xmsxf 3 6o1dd 6o1dd -5nseb -5nseb -5nseb 8iftp 1ylh2 3 3 3
3 -9br5m -9br5m 3 50ygl7 -5nseb -cbtrl -cbtrl 754o7 -754o1 eql4a 3 5mk8d 754o7 3
xv7dc -754o1 -56j72 3 3 3 -754o1 -754o1 -754o1 20vkjj -754o1 -754o1 3 3 9sejy
mlyku fgtwr 3 6hsbb 5qvx7 754o7 m3qt0 7d5ot czpx4 56j78 pc5ut 5iuwk 3 3 cw0la
176b96 m4o89 5nseh 9br5s myo53 3 33nvdv 2v5fk8 2v5fk8 3 9br5s 321tsb u60r2 nhzds nhzds
1ylh2 -3nyr8 e6883 3 3 3nyre 6o1dd 3 -9br5m -1mnbpp 8mmuc 3 -6juck 3 ku9ld
3 3 -1izcyd 9br5s 9br5s 3mm0uu 9br5s 3 3 3 -9br5m 3 6jucq 3 -3nyr8
-9br5m 3 3 -6o1d7 3 3 3 -6o1d7 -6o1d7 3 3 3 gt31t -21fdm0 3
3 3 3 -9br5m 3 -9br5m 9br5s 9br5s 3 9br5s 3 5cosmz 3 2widtk 3
3 gcuvx -754o1 1m9rp 754o7 78u00 5qvx7 3 imal6 1m9rp 2wui76 tbc6 tbc6 7lgg7 97q7t
3 -5iuwe 3 7d5ot ijszo -1ikfq 3pbw doflj 3 -754o1 754o7 56j78 gd6i2 1f24ij doflj
3 -5iuwe smgjh 3 sj1np -anh55l 6yvm4 -754o1 26mhp -5i17mb -754o1 -1qye8b 3 3 3
4fsqy5 -ktk9g 3 5cmxk6 3 -1dbkk0 3 3 -754o1 3 -1gwfsl 4mqxsh ftjh0 -33zmv4 3
-3xa55q 1q1dtn myo53 5aw2ye 3 3 -754o1 3 3 3 3 3 3 3 3
-ggvtq wafat -9br5m 7lsv 3 wafat 3 3 3 -21k49w -754o1 3 dmwze -754o1 -754o1
3 3 3 3 -1ylgw myo53 3 7gvt47 -1q4hmh 3 3 -mlyko 3 3 -754o1
3 -csx2e 3 26mhp 3 -24z3on -24z3on 3 26mhp -24z3on 1lx3fn 3 3 3 3
-15axcy 3 -1dbkk0 -3xa55q -17doc4 -1izcyd -1rhss0 3 3 3 ns37a mv99b 3 3 ns37a
w70f1 3 jaztt sj1np mv99b 3 w70f1 w70f1 3 doflj 3 c5v5q 3 w70f1 -fzsix
3 3 473mk6 3 3 -23hv5l 3 c5v5q -754o1 3 3 3 56j78 3 3
3 -7c2gy jaztt -41bu68 a39m3 5iuwk 3 3 2ly5bg 64xj28 4zut8l 3 -2cbhzj -3mx8qe -1zgs50
1ylh2 3 -75jvv 111hhb -9br5m sj1np 3 3 1dbkk6 -6hp04 -3kv8i 3k9fl 3 3 3
3 77t3h9 3o5ypu -2c0ik 4gifb3 3bfphf -6ggso onvf 3 3 3 1ikfw 16r5xf 3 3
3 5kjyog 3 1ylh2 3 vzias 5nseh 3 3 3 981tz -eum23 3 f9ndo 3
3xodsu 3 3 3 3 nib66 3 q52y0 2ar6km 3 -2z8lkm 3 3 3 3
-33rxp 3 3 2jg6fl 3 2dp54f 3 3 -26mhj 3 3 doflj 3 3 1izcyj
3 -9br5m 3 3 3 -4my5j 2jk9z8 5jbc64 1gidpz aiapn 3 3 1ikfw d3lbx 3
3 3 3 3 1ikfw -3nyr8 3 3k9fl 3 3 5nseh 7d5ot 3 1izcyj 3
3 2w0axc 3 2q99m6 22gx6c 3 -a8wlt 3 -ezjk0 3 3 gubxh -c7mqy -c7mqy 3
5nseh 3 3 3 3 3 3 3 3 3 -1xtz0k -1xtz0k 3 3 3
3 1ylh2 3 3 3 3 3 3 3 5nseh 3 5nseh -17p9pe -6o1d7 6z6eo
3 1izcyj 3 3 22x5v -1m9f8j 3 3 981tz 3 9br5s lo7x8 -l50y6 -2f2alb 21hvi7
5qvx7 -qmy3 9br5s -1h5q7s -14h4w2 3 -2ajehw 3 3 3 -1xreuo -25s21q -7215b -1ofnoz -25s21q
-a31d2 -1mvkxd 3 5nseh ujczk 3 3 5nseh -5wi05 3 1xtz0q 14x8ex gd6i2 b6nay 2desvw
981tz eum29 3 -15avki 3 -2z8lkm 3 3 16nj6v 3 -a8wlt -fzsix 3 -33rxp -198z7v
14u4t5 3 3 3 3 3 3 3h5wv 3p6xi doflj -3nyr8 3 3 -3nyr8 3
8d5k4 2z1cd0 e0pgg -8refn -2iane0 -yxjy7 -1m9rj -myewr -3nyr8 5nseh 3kv8o 1m9rp -ugs3v -7tz9c 3
5nseh aubll 9br5s -l50y6 9br5s -dmwz8 -8gds4 3 3 -h7s7u e6883 6jucq 3 3 4xkl4
3 2gwfxq 17a47r 1pi047 3 1e54de cw0la 9acbw -2huymy -24torz -9ggia 3 3 wy8q1 3
-nbnfr -nbnfr -1m9rj -22gx66 3 3 -q9gig -4g4men 3 -1zg8s6 -10z4d4 -940vu 3 10px58 -wjdnh
1f1iz1 eum29 -cbtrl 3 3 3 3 3 -c5kpi 3nyre -5nseb -5nseb apzws fwj3x 754o7
5nseh 3 -3kv8i 3 -1ylgw -3kv8i -56j72 3 -g21wa 9br5s eiacx 5qvx7 4facx 3 3
3 9br5s job5s -l50y6 3 199ynq 5qvx7 8iftp 3 -44ek7 3 3 3 9br5s 3
3 3 3 -56j72 3 3 -1nhnaq 1dlx7p 3 3 -945cu -945cu -3kv8i -zy7hv -m4soq
-1uezlt 3 3 457yo 26mhp 3 -4xkcl kcq2 3h5wv -8unut 3 1izcyj 3 -1sb1gz -2u3zv
3 3 56j78 2bz2kd 3 -3q50hm 3h5wv pgjoi 3h5wv -22gx66 3 3 3 3 -3k9ff
-5iuwe -754o1 -26mhj -26mhj -26mhj 8sjzu 3 1izcyj -twlr 33s81 3 3 k26z -3kv8i 981tz
sj1np b6nay 3 3 -3nyr8 3 -3nyr8 5nseh -9br5m gd6i2 -2z8lkm -2q4g7p 3 3 2ad19w
3 3 4zco5 3 3 7d5ot 3 -1ylgw 5t5ak 7d5ot aubll plyw4 kg6ks 3 56j78
-fzsix 3 3 3 3 -1jkda3 1rl3in -945cu -r9d1e 3 kpncg -199ynk 3 -19255z 3
-3bgo5 3 3 3 -1xxlpa 3 -1sb1gz 3 3 3 5xw7z -56j72 gfytz f9ndo 35ll5j
1blz5j 3 3 3 -fvli9 -mm3a 1bqlsk -2c0ik -hu6z8 -h0rx2 -c7mqy 3 3 3r12aq -2qfhg
3 -4my5j 3 -22gx66 3 -22gx66 3 2iwmem 1sbk8y -mm3a -2c0ik -fzsix -108yu -fzsix 3
3 3 9br5s 3 -r6ftr -1hi63 -3nyr8 3 3 3 3 7d5ot 106no -eyoml -fzsix
3 3 9br5s -myo4x -l50y6 -tbc0 3 -1y0qqg -5nseb -5nseb -2op7w 3 -e687x 9ooz -4uh28
3 -29ipe9 -ftjgu 3 qmbxb 4my5p -9br5m 3 3 -9br5m 3 -9br5m -6hsb5 -5nseb 9br5s
-5nseb 2uwbgk 2njkk8 3 754o7 -imal0 3 3 3 -945cu 24b9ax 1wyiek 1avu4k -2k8md2 -3a01m9
-c7mqy -75jvv 3 -1uezlt 40c2c 2axn2 -kiegh -kiegh 3k9fl -kiegh 3 3 -rt578 3 2axn2
2axn2 -hu6z8 -c7mqy -233p5u -2sv4f1 -nfcrk -hssja hxqfo -skug hxqfo 22no6j -skug hxqfo cigz6 -3bs0g
debh8 -96si4 ff1n5 i713i a2n0b 154v09 ff1n5 ff1n5 3 ff1n5 c39mn 100hhb heg8z bwvhz bwvhz
-56nqc bwvhz -cg5oi uw55 liaqk hc4yg a2n0b uzufs g755u -bwvht -f8nic -hc4ya 3 -f8nic ff1n5
3 3 3 y41l9 6wead 3 be6o0 uoi44 q0qou ff1n5 r7nay moyoc fdqb5 3 ff1n5
3bs0m 3 3 a1hel 3 3 -ebrpy 66tyu 78ais qmkoi 3 3 y9k9j -cmjt6 3
3 8t17y -nvngd t0shb 3rpvj 3rpvj -4i0fv 3 3 3 gpl49 lcktx 3 3 3
vgnwd 3 -762c6 3 -wr6gn dbiuv 3 h9dof 3 avfk1 1kwjjk 11at5x 3 3 3
7yn6v 3 3 3 -79hy2 3 -3fjh2 4hsdq 3fjh8 3rgp 129dfd 3 -3bs0g 3 3
3 3 3 3 -7ata3 -6o3pl -kh45t -bq68f a1hel o5h73 67ie6 -6o3pl -762c6 y9k9j -6o3pl
-kh45t -8qxxb 6p92r 49ffp a3bc6 -762c6 1is1x1 -12voqw -c9ysk 3 65gim -8t17s gvz8x 3 r02bd
-bwvht -jfnlv -l9ewf 20q61 -el5gf -tulxe y2o13 7yn6v nxh9d 3 79hy8 -ml3z9 3 3 -gvz8r
3sn53 7yn6v -b4ana 5f9gk 3 aro3f xyysm -emgsg 3 3bs0m 3 5cemx 3 3 5f9gk
-cigz0 -a2upc 3bs0m skum f8551 skum db1tq xygf5 3 1kns0f -3gut3 3 -3bs0g 3 eshsy
3 eshsy xjrbc 3kewdm 3 3 3 3 -ml3z9 3 3 3 3bs0m eshsy 3
h42eb -bwgny 2jwt3 gpl49 -2shtr -1bby 3 -3bs0g 3 eshsy 3 eshsy -5f9ge 3 -1kpxqs
3 777z5 -23hfw 2ckkhd -ff1mz 3 3bs0m 5ci6j ib5om -un6rx t48rv 3 3 3 3
-bvy89 -du61u 3 -ff1mz 3 -ff1mz ngn40 c4t8h 3 -e3zse 6te8s -k44en 3 akpga -5f9ge
-5f9ge -5f9ge -4vz9q 183riz zsq30 3 1rb8hu cg5oo bnku5 fx0ht db1tq -i713c 3 ava3j 3p7ra
tulxk 3 3 ml3zf bf2np 3 1yenf 79hy8 -ml3z9 3 3 3 db1tq -4vz9q 3
l3o06 3 3 du620 3 -n1ynz 3 3 5cemx 3 3 75pdu skum 3 3
3 3 3 3 3 3 3bs0m 3 3fjh8 -klfu3 db1tq 3 3 3 db1tq
3 -dbiup gk1b2 pl44k 3 13z2qn 6tum6 3 -db1tk 3 3 f9gh2 3 3 -23g90w
3 -l3o00 1bc4 3 8t17y f0jm1 3 3 18kjzb 3 vfso9 3 2gym9a 3 3
-iozy0 3 67ie6 3 67ie6 jye6a -is3en -79hy2 i713i r02bd -a8dwk 3 3 3 7hzdd
ikaww ml3zf kjvg0 1c3qbg 1dzxng 3jdx2t -a8dwk 3 8hxdk 3 3 -j2xu2 3 -f8nic as36g
2yvyk qyt96 3 3 m5urc 3 3 90m7j gq3hq 3 ff1n5 ddt3r 3 3 23hg2
5f9gk 79hy8 2swd8 3 3 -cc0lo 762cc f8551 f8551 3 3 1vvj0f 13nywy hd551 -mjsn8
-154v03 -79hy2 -i713c -3gut3 hlhv0 f8nii whwkp 3 mojlb -tulxe 6t3ou -79hy2 3 3 f8551
f8551 -ml3z9 -1luyhr -8qxxb 3 -3i653 5dy4k 3 3 ztul du620 l3o06 zsiyf -s484n 3
-lah6g 3bs0m -n88uu -1py494 -16vtc3 1kx7lo -37vxp bgz0k 3 -dxlnr -fdqaz 3 3 edym6 2wmwr
j2xu8 -3bs0g 3 3 3 -5cemr 3 3 -m7g8j -o82uu -xja42 -ufl8x 5cemx 3bs0m -1yen9
3 5cemx 3bs0m 3 3 -jxzfc -i713c -5v0hl 14rgtl d7xck 3 -db1tk 3 3 -3gut3
-m5ur6 -iozy0 -iqba1 3 3 -762c6 -rr1wf smgm6 3 3 3bs0m 6tum6 -5dy4e 3 3
5f9gk -762c6 -if02v j7os5 ja6s ja6s jhmj5 -3tmaz9 m1zr4 f8551 -49xsz rh97l 3 -4glkx -bwvht
-3vfyh 3 5cemx 3 3 5cemx 3 -xygez -5f9ge 3 za3u 3 bhqlm 3 3
-o82uu -1zmz3 -bvgbp -9jvqc ffrxp fwnb9 -hxqfi -hxqfi -cigz0 3 skum -ff1mz 3 iqba7 3
c2py0 -bilgi 3 3 3bs0m m1zr4 -8ifqv -54dhh -4jmp1 5f9gk -db1tk 3 3 3 db1tq
ml3zf 3 ml3zf 1c683v m1zr4 3 3 -3gut3 -f9ggw -3bs0g 3 -3gut3 -f9ggw 3 -1o8bjx
-kl12n -3ejah gpl49 -8qxxb 6lcfq -kl12n n88v0 qk0vj ukfi2 3 15956l 1x39pz 3 -3ejah gpl49
-8qxxb 3 3 3 3 3 3 3 jhmj5 -3tmaz9 ja6s ja6s 3 3 -f9ggw
-bslnq -1ic5fg 3fjh8 3 3 22xry3 -debh2 3 3 -1q577a -5f9ge 3 3 3bs0m -ja6m
-jhmiz 20q61 -s40nk 3bs0m -9ivtt -673tb 3 -s40nk 3 3bs0m -1b1ui 20q61 3 3bs0m -bwgny
3 3 3 3 3 3 -iqba1 -128e81 -6h77h 3 3 3 3 -ja6m -o82uu
-o82uu -kwauc -13g7zs -db1tk 3 -3387e 3 -2bxehl 3 3fjh8 -1a13zg s484t 3 3 3
3 db1tq 1x3be 24pua3 lthko 3 bxogj 3 3f68v 6lcfq 6lcfq 3 2avlbz 3 -klfu3
1viw06 3 -klfu3 -1kpxqs elyf5 165tal -c39mh 20q61 -ja6m 3 3 -gpl43 -gpl43 1hfzc 3
-iqba1 -1l97xh kneli -db1tk 1ai8xs -ja6m 2pt0li y9k9j -tc4xc 1buc42 -iqba1 -1hfz6 -23g90w 3 5v0hr
u33co -e3zse 3 s484t 1sh3mc 3 -ukfhw 3 8tp7i 3 e53dq -1b1ui -3hgfp0 -14mpj6 -ff1mz
41iki -3fing -aqi imh3l 6gi4d -21ym2p qjo2q -k1t64
`.trim().split(/\s+/).map(w=>parseInt(w,36));
const bound=1100000000,scale=10000000;
check(y.every(v=>Number.isSafeInteger(v)&&Math.abs(v)<=bound)&&y[0]>0,'invalid weight');
for(let p=0;p<keys.length;p++)check(back[back[p]]===p,'not involutive');
const edge=b=>b===back[b]?0:(b<back[b]?1:-1)*y[1+Math.min(b,back[b])];
let offset=1+keys.length,weights=new Map();
let pair=(a,b)=>a*keys.length+b;
for(let h of ordered){
 let arcs=new Map(),start=offset;
 for(let [w,d] of rows)for(let j=0;j<w.length;j++){
  let b=w[j],a=back[w[(j+w.length-1)%w.length]];
  check(identity[a]===identity[b],'orbit mismatch');
  if(identity[b]!==h)continue;
  let p=pair(a,b);
  if(weights.has(p))continue;
  weights.set(p,y[offset++]);
  if(!arcs.has(a))arcs.set(a,[]);
  arcs.get(a).push(b);
 }
 let minimum=Infinity,count=0,k=h.indexOf('~');
 function rec(u,v,left,sum){
  if(left===0){if(u===v){count++;minimum=Math.min(minimum,sum)}return}
  for(let b of arcs.get(v)||[]){
   if(b<u)continue;
   rec(u,b,left-1,sum+weights.get(pair(v,b)));
  }
 }
 for(let a of arcs.keys())rec(a,a,k,0);
 check(minimum>=0,'negative perimeter');
 console.log(h,'transitions, rooted-at-min walks, minimum sum:',offset-start,count,minimum);
}
check(offset===y.length,'table size');
let min=Infinity;
for(let [w,d] of rows){
 let slack=-scale*d-y[0];
 for(let j=0;j<w.length;j++){
  let b=w[j],a=back[w[(j+w.length-1)%w.length]];
  slack-=edge(b)+(weights.get(pair(a,b))??0);
 }
 check(Number.isSafeInteger(slack)&&slack>=0,'negative fan slack');
 min=Math.min(min,slack);
}
console.log('PASS. Vertex constant, least slack:',y[0],min);
