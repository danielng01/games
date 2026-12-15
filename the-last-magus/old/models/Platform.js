function buildPlatform({stages,sliders,route,shrines,box,cone,stone,gold,ink,glow}){
function masonry(box,x,y,z,w,d,H){
 const colors=[0x80666a,0x92767a,0x745d62,0xa08583,0x897174];
 const rows=Math.min(32,Math.max(1,Math.floor(H/.62)));
 for(let r=0;r<rows;r++){
 const yy=y-(r+.5)*H/rows, hh=H/rows-.035;
 for(const sign of [-1,1])for(const axis of [0,1]){
 const span=axis?d:w,n=Math.max(1,Math.ceil(span/1.35)),step=span/n;
 for(let j=0;j<n;j++){
 const u=-span/2+(j+.5)*step, c=colors[(r*7+j*3+axis+(sign+1))%5];
 if(axis)box(x+sign*w/2,yy,z+u,.095,hh,step-.045,c);
 else box(x+u,yy,z+sign*d/2,step-.045,hh,.095,c);
 }
 }
 }
}
for(let i=0;i<stages.length;i++){
 if(!stages[i])continue
 const [x,s,w,d,h]=stages[i]
 if(sliders.includes(i))continue
 const high=i>=16&&i<23||i>=29&&i<35
 const depth=high?1.54:h+12
 box(x,h-.16,-s,w,.32,d,0xc39887)
 box(x,h-.36,-s,w+.24,.12,d+.24,gold)
 box(x,h-.5-depth*.5,-s,w-.44,depth,d-.44,stone)
 box(x,h-.49,-s,w+.3,.17,d+.3,ink)
 masonry(box,x,h-.55,-s,w-.44,d-.44,Math.min(depth,8));
 if(high){
  box(x,h-2,-s,w-.15,.18,d-.15,gold)
  for(const k of [-1,1])for(const j of [-1,1])box(x+k*(w/2-.65),h-2.52,-s+j*(d/2-.65),.37,1,.37,ink)
 }
 if(i<route.length&&i%2===0||shrines.includes(i)){
  for(const k of [-1,1])for(const j of [-1,1]){
   const X=x+k*(w/2-.38),Z=-s+j*(d/2-.38)
   box(X,h+.5,Z,.44,1,.44,ink);box(X,h+1.02,Z,.57,.13,.57,gold)
   cone(X,h+1.38,Z,.223,.68,glow)
  }
 }
}

return undefined
}
