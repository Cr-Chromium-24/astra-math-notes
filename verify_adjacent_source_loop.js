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

// Source/target palettes of the standard transition attached northeast; southwest/north
// names refer only to the turned face, not to a coloring of the missing wedges.
const f=h=>[0,1,4,5,2,3][h], flip=m=>m===64?64:[0,1,2,3,4,5].reduce((a,h)=>a|((m>>h&1)<<f(h)),0);
const right=[[32,16,7,[]],[16,32,56,[]],[32,32,29,[]]];
for(let arms of [2])for(let flipRight of [0,1])for(let flipLeft of [0,1]){
 let cSwap=m=>(m&~12)|((m&4)<<1)|((m&8)>>1);
 let ds=data.concat(right.map(([x,y,m])=>[x,y,flipRight?cSwap(m):m,[]]));
 ds=ds.concat(right.map(([x,y,m])=>[16-x,y,flip(flipLeft?cSwap(m):m),[]]));
 let signs=0, tested=0,exceptions=0;
 for(let k=0;k<256;k++){if(A[k]===64)continue;let i=k%16,j=k>>4,L=[63];for(let w=0;w<ds.length;w++){
 let [x,y,p,C]=ds[w],b=w<4?bounds[w]:8,lo=Math.max(0,i-x,x-i-1)**2+Math.max(0,j-y,y-j-1)**2,hi=Math.max(x-i,i+1-x)**2+Math.max(y-j,j+1-y)**2;
 if(lo*1000000>=(1000+b)**2*256||hi*1000000<=(1000-b)**2*256)continue;
 let X=2*i+1-2*x,Y=2*j+1-2*y,inside=63^p,outside=inside;
 for(let [h,dx,dy]of C){let dot=X*dx+Y*dy,per=Math.abs(X*dy-Y*dx);if(1000*(dot-per)>2000+32*b)inside|=1<<h;if(1000*(-dot-per)>2000+32*b)outside|=1<<h;}
 L=L.flatMap(m=>[...(lo<256?[m&inside]:[]),...(hi>256?[m&outside]:[])]);
 }if(!L.length||L.some(m=>!(m&A[k])))throw Error('disks '+[arms,k]);signs+=L.length;}
 for(let arm=0;arm<arms;arm++)for(let j=0;j<n;j++)for(let i=0;i<n;i++){
 if(!(i===0||j>=8))continue;if(i===0&&j===0)continue; // common target sector cap
 let m=0;if(i>=j&&i+j<16)m|=2;if(j>=i&&i+j<16)m|=32;if(i>=j&&i+j>=15)m|=4;if(j>=i&&i+j>=15)m|=8;if(arm?flipLeft:flipRight)m=cSwap(m);if(arm)m=flip(m);let X=arm?-i-1:16+i,Y=16+j;
 for(let k=0;k<256;k++){let I=k%16,J=k>>4,h=A[k]&m;if(A[k]===64||h===0)continue;tested++;
 let dx=Math.abs(I-X),dy=Math.abs(J-Y);if((dx+1)**2+(dy+1)**2<=256||Math.max(0,dx-1)**2+Math.max(0,dy-1)**2>=256)continue;
 if(!(arm===1&&i===0&&j===1&&h===8&&A[k]===12&&((I===5&&J===1)||(I===7&&J===2)||(I===9&&J===3))))throw Error('cell clash '+[arm,i,j,I,J,h]);
 // s is the north hue of L; ensure it was forbidden on the inside of that circle.
 let lo=I**2+(15-J)**2,hi=(I+1)**2+(16-J)**2;if(!(lo*1000000<(1000+89)**2*256&&hi*1000000>(1000-89)**2*256 && 2*J+1-32<0))throw Error('left switch');exceptions++;}}
 if(exceptions!==(arms===1?0:3))throw Error('exceptions');
 console.log('far swaps '+flipRight+','+flipLeft+': PASS, '+signs+' central sign chambers, '+tested+' same-menu comparisons, '+exceptions+' directed exceptions');
}const names='pqrsuv';const perm=(...cs)=>c=>{let s=cs.find(x=>x.includes(c))||c;return s[(s.indexOf(c)+1)%s.length]};const sigma=perm('qur','vps'),th=perm('qr','vs'),f0=perm('ru','sv'),t=perm('rs'),M=x=>th(t(f0(x)));let images=[...names].map(M).join('');if(images!=='prusvq')throw Error('holonomy '+images);for(let x of names)if(M(M(M(M(x))))!==x)throw Error('four turns');console.log('quarter-turn label transport: (q r u v); fourth power identities');const pow=(s,k,x)=>{while(k-->0)x=s(x);return x};for(let i=1;i<20;i++)for(let x of names){const a=pow(sigma,i-1,x),b=M(f0(t(pow(sigma,20-i-1,th(x)))));if(a!==b)throw Error('phase clash '+i+x);}console.log('all 19 paired stock-frame identities satisfy the reversed palette equation');