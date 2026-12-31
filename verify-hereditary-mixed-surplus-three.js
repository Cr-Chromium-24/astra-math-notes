for (const [cols,rows] of [
  [['001','010','100','011','102','220'],['000111','011001','102010']],
  [['0001','0010','0100','0220','1000','1211','1122'],['0000111','0111000','1012012']]
]) {
  const A=cols.map(s=>[...s].map(Number)), d=A[0].length;
  const V=Array.from({length:3**d},(_,x)=>Array.from({length:d},(_,i)=>Math.floor(x/3**(d-1-i))%3));
  const P=V.filter(q=>q.find(a=>a)!==undefined && q.find(a=>a)===1);
  const dot=(x,y)=>x.reduce((a,v,i)=>a+v*y[i],0)%3;
  const ev=V.map(z=>A.map(a=>dot(z,a)));
  if(new Set(ev.map(a=>a.join(''))).size!==3**d || ev.some(a=>rows.some(rr=>dot([...rr].map(Number),a))))throw Error('kernel mismatch');
  const U=A.map((_,j)=>P.filter(q=>V.every((z,k)=>!ev[k].every((a,h)=>(a===0)===(j===h)) || dot(q,z)===0)).map(q=>q.join('')));
  if(U.some(line=>line.length!==4)||new Set(U.map(line=>line.join(','))).size!==A.length)throw Error('planes');
  if(d===4 && U.slice(0,4).some(line=>!line.includes('0122')||line.some(x=>x[0]!=='0')))throw Error('pencil');
  console.log(d,U.map(line=>line.join('/')).join(' '));
}
