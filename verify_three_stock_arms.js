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

// Trivalent extension: a certified 64-by-64 path in the new southwest stock face.
// Start at cell (0,0), retain ONLY its upper triangular half X<Y; append 126 steps.
let seq='YY'+'XY'.repeat(20)+'X'.repeat(43)+'Y'.repeat(41),i=0,j=0,pairs=0,patchChecks=0;
for(let t=0;t<=seq.length;t++){if(t){if(seq[t-1]==='X')i++;else j++;}if(i<0||j<0||i>=64||j>=64)throw Error('path out of face');
 let m=0;if(!t)m=32;else {if(i>=j&&i+j<64)m|=16;if(j>=i&&i+j<64)m|=32;if(i>=j&&i+j>=63)m|=1;if(j>=i&&i+j>=63)m|=2;}
 let X=-i-1,Y=-j-1;for(let k=0;k<256;k++){if(A[k]===64||!(A[k]&m))continue;let a=(k%16)*4,b=(k>>4)*4,lo=Math.max(0,a-X-1,X-a-4)**2+Math.max(0,b-Y-1,Y-b-4)**2,hi=Math.max(a+4-X,X+1-a)**2+Math.max(b+4-Y,Y+1-b)**2;
 if(lo<4096&&hi>4096)throw Error('core cell clash '+[i,j,k]);pairs++;}
 for(let w=0;w<4;w++){let [cx,cy,hs]=data[w];cx*=4;cy*=4;let e=bounds[w];
 if(!(m&hs))continue;let lo=Math.max(0,X-cx,cx-X-1)**2+Math.max(0,Y-cy,cy-Y-1)**2,hi=Math.max(cx-X,X+1-cx)**2+Math.max(cy-Y,Y+1-cy)**2;
 if(lo*1000000<(1000+e)**2*4096&&hi*1000000>(1000-e)**2*4096)throw Error('central chart clash '+[i,j,w]);patchChecks++;}
 for(let [cx,cy]of[[0,64],[64,0]]){let lo=Math.max(0,i-cx,cx-i-1)**2+Math.max(0,j-cy,cy-j-1)**2;if(lo*128*128<=4096)throw Error('cut source overlap');}
}if(i!==63||j!==63||seq.length!==126)throw Error('path endpoints');console.log('PASS 127 source-to-tail cells; '+pairs+' common-menu pairs; '+patchChecks+' chart bounds; neither amputated middle source disk touched');
