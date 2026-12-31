for (const rows of [
  ['1'],['0111','1012'],['000111','011001','102010'],
  ['0000111','0111000','1012012']]) {
  const n=rows[0].length;
  for(let j=0;j<n;j++){
    const out=[];
    for(let m=0;m<2**(n-1);m++){
      let p=0;
      const x=Array.from({length:n},(_,i)=>i===j?0:1+(m>>p++&1));
      if((x.find(t=>t)||1)!==1) continue; // choose one overall sign
      if(rows.every(row=>x.reduce((a,t,i)=>a+t*Number(row[i]),0)%3===0))
        out.push(x.join(''));
    }
    console.log(rows,j+1,out);
  }
}
