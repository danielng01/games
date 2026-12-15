function buildBridge({planks,box}){
for(const [x,s,w,d,h] of planks){
 const n=d>3?23:1
 for(let j=0;j<n;j++){
 const z=-s+d*((j+.5)/n-.5),q=d/n;
 box(x,h-.082,z,w,.16,q*.978,[0x79462d,0x89563a,0x70442e][j%3]);
 for(const k of [-1,1])box(x+k*(w/2-.14),h-.009,z,.065,.018,.065,0x403634);
 for(let k=0;k<4;k++)box(x+(k-1.5)*w/4,h-.005,z,w*.19,.008,.018,0x62402d);
 }
 for(const k of [-1,1])box(x+k*(w/2-.19),h-.23,-s,.18,.18,d,0x513624);
}

return undefined
}
