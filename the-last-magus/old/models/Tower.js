function buildTower({box,cone,stone,ink,glow,gold,PI}){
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
function tower(x,y,z){
box(x,(y-14)/2,z,4,y+14,4,stone);box(x,y,z,4.6,.6,4.6,ink)
masonry(box,x,y-.35,z,4,4,Math.min(y+13,12));
for(let j=-1;j<=1;j++){box(x+j*1.35,y-2,z+2.01,.44,1.9,.04,glow);box(x+2.01,y-2,z+j*1.35,.04,1.9,.44,glow)}
for(const sign of [-1,1])for(let j=-1;j<=1;j++){
 const u=j*1.35;
 for(let k=0;k<7;k++){const a=k*Math.PI/6;box(x+u+.37*Math.cos(a),y-1.05+.37*Math.sin(a),z+sign*2.08,.16,.17,.19,gold);box(x+sign*2.08,y-1.05+.37*Math.sin(a),z+u+.37*Math.cos(a),.19,.17,.16,gold)}
 }
 cone(x,y+1.6,z,3.8,3,0x843745,undefined,4).rotation.y=PI/4;cone(x,y+3.4,z,.18,2,gold)}

return tower
}
