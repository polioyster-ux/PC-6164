// Exhaustive small cases. All arithmetic is exact on this range.
const assert = require('node:assert/strict');
let total=0, separated=0;
for(let n=1;n<=15;n++){
  let count=0;
  for(let mask=1;mask<2**n;mask++){
    const h=Array(n+1).fill(0);
    for(let i=n-1;i>=0;i--) h[i]=h[i+1]+((mask>>i)&1);
    // Compare every top occupied cell with every bottom vacant cell.
    // L/D < s < U/E
    let L=0,D=1,U=1,E=1;
    for(let i=0;i<n;i++) if(i+h[i]<n)
      for(let k=0;k<n;k++) if(h[k]){
        const a=h[k]-1-h[i], b=i-k;
        if(b>0 && a*D>L*b){L=a;D=b;}
        if(b<0 && -a*E<U*(-b)){U=-a;E=-b;}
        if(b===0) assert(a<0);
      }
    const gap=L*E<U*D;
    // Independently edit the height list, then enumerate ordered triples.
    const moves=[];
    for(let i=0;i<n;i++) for(const sign of [-1,1]){
      const t=h.slice(); t[i]+=sign;
      if(t.every((x,k)=>k===n || (x>=0 && k+x<=n && [0,1].includes(x-t[k+1]))))
        moves.push({i,j:Math.min(t[i],h[i]),sign});
    }
    let witness=false;
    for(const a of moves) for(const b of moves) if(a.i<b.i && a.j>b.j && a.sign!==b.sign)
      for(const c of moves) if(b.i<c.i && b.j>c.j && c.sign===a.sign){
        const delta=(c.i-b.i)*a.j+(b.i-a.i)*c.j-(c.i-a.i)*b.j;
        if(a.sign*delta<=0) witness=true;
      }
    assert.equal(gap,!witness,JSON.stringify(h));
    total++; if(gap) {count++;separated++;}
  }
  console.log(n,count);
}
console.log({total,separated});
