'use strict';
const labs=[[0,1],[0,2],[1,0],[1,2],[2,0],[2,1]];
function same(a,b){return JSON.stringify(a)===JSON.stringify(b)}
function ok(x,msg){if(!x)throw Error(msg)}
function f(x){ok(Number.isInteger(x)&&x>=0&&x<6,'symbol');return labs[x][0]}
function g(x){ok(Number.isInteger(x)&&x>=0&&x<6,'symbol');return labs[x][1]}
function mod3(x){return (x+3)%3}
function stepScalar(state,q,w,t,s){
 const L=state.concat(q),R=state.length;
 for(let j=0;j<R;j++){
  if(R-j===w)ok(mod3(f(L[R])-f(L[j]))!==2,'scalar f');
  if(R-j===Math.abs(t))ok(g(L[R])!==g(L[j]),'scalar g');
  if(R-j===Math.abs(s)){let a=s>0?L[j]:L[R],b=s>0?L[R]:L[j];ok(g(a)!==(f(b)+1)%3,'scalar cross')}
 }
 return L.slice(1)
}
const scalar=[
 [1,4,2,[0,0,2,2],[3,3,5,0,2,4,1,1,0,0,2,2],[2,3,3,5,0,2,4,1,1,0,0,2,2]],
 [3,1,-2,[0,1,2],[1,0,4,1,0,1,2],[3,2,5,4,5,1,0,1,2]],
 [3,2,-1,[0,1,1],[2,0,1,4,0,1,1],[2,0,1,2,0,1,4,0,1,1]],
 [4,1,2,[0,1,2,0],[3,2,5,3,4,5,1,4,0,1,2,0],[2,3,2,0,3,4,5,1,4,0,1,2,0]]
];
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
const lengths=[];
for(let [w,t,s,seed,a,b] of scalar){
 ok(seed.length===Math.max(w,Math.abs(t),Math.abs(s)),'state range');
 for(let word of [a,b]){let state=seed;for(let q of word)state=stepScalar(state,q,w,t,s);ok(same(state,seed),'scalar close')}
 ok(gcd(a.length,b.length)===1,'scalar coprime');lengths.push([a.length,b.length])
}
function decode(x,d){ok(Number.isInteger(x)&&x>=0&&x<6**d,'column');let a=Array(d);for(let j=d-1;j>=0;j--){a[j]=x%6;x=(x-a[j])/6}return a}
function stepThree(state,q){
 let a=decode(state,3),b=decode(q,3);
 for(let j=0;j<3;j++){let j0=(j+2)%3;ok(mod3(f(b[j0])-f(a[j]))!==2,'3 f');ok(g(b[j])!==g(a[j]),'3 g');ok(g(b[j])!==(f(a[j0])+1)%3,'3 cross')}
 return q
}
let words3=[[128,173,1],[56,192,154,1]];
for(let word of words3){let state=1;for(let q of word)state=stepThree(state,q);ok(state===1,'3 close')}
ok(gcd(...words3.map(x=>x.length))===1,'3 coprime');
function stepTwo(state,q){
 let a=decode(state[0],2),b=decode(state[1],2),c=decode(q,2);
 for(let j=0;j<2;j++){ok(mod3(f(c[j])-f(b[j]))!==2,'2 f');ok(g(c[1-j])!==g(b[j]),'2 g');ok(g(a[j])!==(f(c[j])+1)%3,'2 cross')}
 return [state[1],q]
}
let words2=[[22,30,27,29,6,8,10,0,8],[20,32,3,15,29,6,8,10,0,8],[23,24,9,4,1,13,25,0,13]],seed2=[0,8];
const twist=seed2.map(x=>{let a=decode(x,2);return 6*a[1]+a[0]});
for(let i=0;i<3;i++){let state=seed2;for(let q of words2[i])state=stepTwo(state,q);ok(same(state,i===2?twist:seed2),'2 close/twist')}
ok(gcd(words2[0].length,words2[1].length)===1,'2 coprime');
console.log(JSON.stringify({scalar:lengths,order3:words3.map(x=>x.length),order2:words2.map(x=>x.length),twist,pass:true}));
