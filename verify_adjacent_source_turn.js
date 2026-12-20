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
let chambers=0,pairs=0,cut=0;
for(let k=0;k<256;k++){let i=k%16,j=k>>4,a=A[k];if(a===64){if(j!==15||(i!==0&&i!==15))throw Error('patch');continue;}
let L=[63];
for(let w=0;w<4;w++){
 let [x,y,p,C]=data[w],b=bounds[w],lo=Math.max(0,i-x,x-i-1)**2+Math.max(0,j-y,y-j-1)**2,hi=Math.max(x-i,i+1-x)**2+Math.max(y-j,j+1-y)**2;
 if(lo*1000000>=(1000+b)**2*256||hi*1000000<=(1000-b)**2*256)continue;
 let X=2*i+1-2*x,Y=2*j+1-2*y,inside=63^p,outside=inside;
 for(let [h,dx,dy] of C){let dot=X*dx+Y*dy,per=Math.abs(X*dy-Y*dx);if(1000*(dot-per)>2000+32*b)inside|=1<<h;if(1000*(-dot-per)>2000+32*b)outside|=1<<h;}
 L=L.flatMap(m=>[...(lo<256?[m&inside]:[]),...(hi>256?[m&outside]:[])]);
}
 if(!L.length||L.some(m=>!(m&a))) throw Error('missing hue in cell '+k);chambers+=L.length;if((a&(a-1))!==0)cut++;
 for(let k0=0;k0<k;k0++)if((A[k0]&a)!==0&&A[k0]!==64){let dx=Math.abs(i-k0%16),dy=Math.abs(j-(k0>>4));if((dx+1)**2+(dy+1)**2>256&&Math.max(0,dx-1)**2+Math.max(0,dy-1)**2<256)throw Error('cell pair '+[k0,k]);pairs++;}
}
console.log('PASS: 254 ordinary cells, 2 target caps; '+chambers+' sign chambers; '+cut+' multi-hue cells; '+pairs+' same-menu cell pairs');
