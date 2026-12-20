// Node or a plain JS host. All comparisons in the verifier are exact integers.
const H=["200c0c0c0c2008080808080808080808",
"20040404040c0c200808080808080808",
"200404020404040c0c10081002020208",
"2004020404040404040c101010020202",
"20040404040404040410101010100202",
"20020204040404010110101010020202",
"04020403040401010101101003100202",
"04020301010101010101010101030202",
"04040301010101010101010101031002",
"04040101010101010101010101010302",
"04040101010101010101010101010310",
"04010101010101010101010101010110",
"04010101010101010101010101010110",
"04010101010101010101010101010110",
"04010101010101010101010101010110",
"40010101010101010101010101010140"];
const n=16, bounds=[1,1,89,89]; // radii in thousandths
const data=[[0,0,52,[[2,1,0],[4,1,0]]],[16,0,28,[[2,-1,0],[4,-1,0]]],[0,16,15,[[0,1,0],[1,-1,0],[2,0,-1],[3,0,1]]],[16,16,51,[[0,-1,0],[1,1,0],[4,0,-1],[5,0,1]]]];
const A=H.flatMap(s=>s.match(/../g).map(t=>parseInt(t,16)));

// Geometric comparisons at physical scale 128; rectangle [lo,hi] form.
const boxes=[[96,104,48,56],[96,104,56,64],[104,111,56,63]],ax=(x,X,y,Y)=>Math.max(0,x-Y,y-X),rd=(r,s)=>[ax(r[0],r[1],s[0],s[1])**2+ax(r[2],r[3],s[2],s[3])**2,Math.max(r[1]-s[0],s[1]-r[0])**2+Math.max(r[3]-s[2],s[3]-r[2])**2],point=(x,y)=>[x,x,y,y];
const far=(B,C)=>{let [l,h]=rd(B,C);return l>=16384||h<=16384;},safeNode=(B,x,y,b)=>{let [l,h]=rd(B,point(x,y));return l*1e6>=(1000+b)**2*16384||h*1e6<=(1000-b)**2*16384;};let seen=[0,0,0,0];for(let B of boxes){
for(let k=0;k<256;k++)if(A[k]&16){let x=(k%16)*8,y=(k>>4)*8;if(!far(B,[x,x+8,y,y+8]))throw Error('old u');seen[0]++;}
for(let C of boxes)if(!far(B,C))throw Error('two repairs');
for(let [x,y,b]of[[0,0,1],[128,0,1],[128,128,89],[256,128,8],[128,256,8],[256,256,8],[-128,128,8],[0,256,8],[-128,256,8]])if(!safeNode(B,x,y,b))throw Error('pin chart');
for(let arm=0;arm<2;arm++)for(let j=0;j<16;j++)for(let i=0;i<16;i++){
 if(!(i===0||j>=8)||(!i&&!j))continue;
 // On the right the unswapped bodies contain no u; on the left canonical far EP hue r maps to u.
 if(!arm||!(i>=j&&i+j>=15))continue;let x=-8*i-8,y=128+8*j;if(!far(B,[x,x+8,y,y+8]))throw Error('upper u');seen[1]++;}
let seq='YY'+'XY'.repeat(20)+'X'.repeat(43)+'Y'.repeat(41),i=0,j=0;for(let t=0;t<=126;t++){if(t){if(seq[t-1]==='X')i++;else j++;}if(t&&i>=j&&i+j<64){let x=-2*i-2,y=-2*j-2;if(!far(B,[x,x+2,y,y+2]))throw Error('lower u');seen[2]++;}}
}
let z=point(176,-48),excluded=new Set([108,124,125]);for(let k=0;k<256;k++){if(!(A[k]&1)||excluded.has(k))continue;let x=(k%16)*8,y=(k>>4)*8,[l,h]=rd(z,[x,x+8,y,y+8]);if(!(l*256>(2048+1)**2||h*256<(2048-1)**2))throw Error('original p near new disk');seen[3]++;}
if(!(64*192<111**2 && (64+(111/8)**2)*128**2>(16*128+1)**2))throw Error('remaining diagonal p');console.log('PASS: repaired u rectangles and p disk; comparisons '+seen.join('/'));
const second=[[7,5],[13,2],[6,5],[15,1],[12,3],[0,5]];let ranges=[];for(let h=0;h<6;h++){let [i,j]=second[h],k=i+16*j;if(A[k]!==1<<h||excluded.has(k))throw Error('second not fixed');let ds=rd(point(4,-10),[i,i+1,j,j+1]);if(!(ds[0]<256&&ds[1]>256))throw Error('second pin');ranges.push(ds.join('..'));}console.log('second blocker (1/4,-5/8): '+ranges.join(', '));
