"use strict";
// Replays the scalar inequalities in the far included-center proof.
let prelim=0, degree=0, residual=[];
for(let x=0;x<=21;x++)for(let y=0;y<=13;y++)for(let f=0;6*f<=x;f++)for(let g=0;6*g<=y;g++){
 if(x-f>18 || 3*y-2*g>36)continue;
 for(let m=Math.ceil((x-6*f)/6);m<=x-6*f;m++)for(let n=Math.ceil((y-6*g)/6);n<=y-6*g;n++){
  prelim++;let c=2*Math.min(f+m,g+n);
  if(c-2*x-2*m+36<f || c-3*y-2*n+36<g)continue;
  degree++;
  if(2*x+y-m-n+c>=54)residual.push([x,y,f,g,m,n,c]);
 }
}
if(prelim!==27160||degree!==12686||JSON.stringify(residual)!=="[[19,12,3,1,1,3,8]]")throw Error("unexpected scalar classification");
console.log("PASS",prelim,degree,residual);
// The sole tuple is impossible because cross-degree-2 saturation on eight sites
// would require a union of complete alternating six-cycles; see analytic proof.
