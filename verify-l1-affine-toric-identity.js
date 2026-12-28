function gcd(a,b){while(b){let t=a%b;a=b;b=t}return Math.abs(a)}
function fracCmp(a,b){return a[0]*b[1]-b[0]*a[1]}
function intervals(A,B){let i=0,j=0,out=[];while(i<A&&j<B){let l1=[3*i,3*A],r1=[3*i+1,3*A],l2=[3*j+1,3*B],r2=[3*j+2,3*B],l=fracCmp(l1,l2)>=0?l1:l2,r=fracCmp(r1,r2)<=0?r1:r2;if(fracCmp(l,r)<0)out.push([l,r]);if(fracCmp(r1,r2)<=0)i++;else j++}return out}
function insideLower(l,r,C){if(C<0){[l,r]=[r,l]}let x=l[0]*C,y=r[0]*C,a=l[1],b=r[1],m=Math.floor(x/a);return x>=m*a&&3*y<=(3*m+1)*b}
function dirs(){let fail=[],cnt=0;for(let A=1;A<=56;A++)for(let B=1;B<=56;B++){if(A===B)continue;let L=intervals(A,B);if(!L.length)throw Error('empty nonidentical WT');for(let C=-113;C<=113;C++){if(C===0||gcd(gcd(A,B),C)!==1)continue;cnt++;if(L.every(([l,r])=>insideLower(l,r,C)))fail.push([A,B,C])}}return{cnt,fail}}

const r=dirs(), other=r.fail.filter(([A,B,C])=>C!==A), expected=[[1,4,2],[3,1,-2],[3,2,-1],[4,1,2]];
if(r.cnt!==584796||r.fail.length!==1930||JSON.stringify(other)!==JSON.stringify(expected))throw Error('wrong finite interval menu');
console.log(JSON.stringify({triples:r.cnt,avoidances:r.fail.length,identity:r.fail.length-other.length,other}));
