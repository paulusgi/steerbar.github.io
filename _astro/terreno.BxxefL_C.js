var e=[[4.6,.03,.019,1.1],[3.1,-.029,.049,4.2],[1.5,.081,.037,2.4],[.32,-.13,.21,.3]],t=(t,n)=>e.reduce((e,[r,i,a,o])=>e+r*Math.sin(t*i+n*a+o),0),n=e=>e.toFixed(5),r=([,e,t,r])=>`dot(p, vec2(${n(e)}, ${n(t)})) + ${n(r)}`,i=`
float hillAt(vec2 p) { return ${e.map(e=>`${n(e[0])} * sin(${r(e)})`).join(` + `)}; }
vec2 slopeAt(vec2 p) { return ${e.map(e=>`${n(e[0])} * cos(${r(e)}) * vec2(${n(e[1])}, ${n(e[2])})`).join(` + `)}; }
`;export{t as n,i as t};