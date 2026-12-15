function towerDetails({scene,part,detail,gilt,shade,shingles,PI,sin,cos}){
for(const roof of scene.children.filter(o=>o.geometry?.type==='CylinderGeometry'&&o.geometry.parameters.height===3)){
 const {x,y,z}=roof.position
 for(const sign of [-1,1]){
  for(const a of [-1,1])part(detail,x+1.93*sign,y-8,z+1.93*a,.34,13,.34)
  for(let n=-1;n<=1;n++){
   for(let j of [-1,1]){
    part(shade,x+n*1.35+j*.25,y-3.6,z+sign*2.045,.078,2.1,.13)
    part(shade,x+sign*2.045,y-3.6,z+n*1.35+j*.25,.13,2.1,.078)
   }
   for(let k of [-1,1]){
    part(detail,x+n*1.35,y-3.6+k,z+sign*2.06,.77,.15,.23)
    part(detail,x+sign*2.06,y-3.6+k,z+n*1.35,.23,.15,.77)
   }
  }
 }
 for(const v of [-1.96,-4.89,-5.19,-9.6]){
  part(detail,x,y+v,z,4.49,.18,4.49)
  part(gilt,x,y+v-.14,z,4.38,.068,4.38)
 }
 for(let i=0;i<12;i++){
  const r=2.69*(1-i/12)
  part(shingles,x,y-1.51+i*.25,z,2*r+.13,.082,2*r+.13)
 }
 for(let i=0;i<4;i++){
  const a=PI*.25+i*PI*.5
  part(shade,x+1.91*sin(a),y,z+1.91*cos(a),.145,.145,4.9,.669,a)
 }
}
}
