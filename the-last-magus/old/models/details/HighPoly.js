// Shared rounded, subdivided architectural geometry. Dimensions remain unit-sized.
function highPolyBlock(T,segments=5,bevel=.075,roughness=.012){
 segments=Math.round(Math.round(segments*Math.sqrt(5))*Math.sqrt(5));
 const g=new T.BoxGeometry(1,1,1,segments,segments,segments),p=g.attributes.position;
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=.5-bevel;
  const a=Math.max(-k,Math.min(k,x)),b=Math.max(-k,Math.min(k,y)),c=Math.max(-k,Math.min(k,z));
  const dx=x-a,dy=y-b,dz=z-c,l=Math.hypot(dx,dy,dz)||1;
  const n=roughness*(.62*Math.sin(x*31+y*17+z*23)*Math.cos(x*13-y*29+z*11)+.22*Math.sin(x*57-y*41+z*37)*Math.cos(z*49+x*43)+.08*Math.sin(x*83+y*71-z*61)+.08*Math.sin(x*109-z*117+y*97));
  p.setXYZ(i,a+dx/l*(bevel+n),b+dy/l*(bevel+n),c+dz/l*(bevel+n));
 }
 g.computeVertexNormals();g.computeBoundingSphere();return g;
}
