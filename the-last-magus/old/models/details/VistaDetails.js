function buildVista({T,PI,sin,cos,scene,bannerMap,wallMat,cube,torchCount,fireMap,flames}){
 const blocks=[],trim=[],flags=[]
 function piece(list,x,y,z,w,h,d,angle=0){
  const o=new T.Object3D()
  o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.x=angle;o.updateMatrix();list.push(o.matrix)
 }
 // Elevated arcades with moving silk standards flank the playable roofs.
 for(const sign of [-1,1])for(const [mid,s,h] of [[0,0,0],[0,26,.6],[44,26,14.4],[-33,26,30.4],[0,26,43.3],[0,59,3.3]]){
  if(sign===-1&&mid===44||sign===1&&mid===-33)continue
  const x=mid+sign*(h>40?9:7.45)
  for(let j=0;j<3;j++){
   const z=3.4-s-j*3.4
   for(let i=0;i<17;i++){
    const a=PI*((i+.5)/17-.5)
    piece(blocks,x,h+4.1+1.69*cos(a),z+1.69*sin(a),.77,i===8?.72:.49,.307,a)
   }
   for(let i=0;i<6;i++)piece(blocks,x,h+6.17,z+(i-2.5)*.566,.89,.34,.556)
   piece(trim,x,h+6.4,z,1.04,.12,3.4)
  }
  for(let j=0;j<4;j++){
   const z=5.1-s-j*3.4
   piece(blocks,x,(h-7)*.5,z,.74,h+15,.74)
   for(let y of [.23,.52,3.72,4.14,6.6])piece(trim,x,h+y,z,.96,.15,.96)
   piece(blocks,x,h+4.15,z,1.08,.32,1.04)
   piece(blocks,x,h+5.25,z,.65,1.94,.56)
   piece(blocks,x,h+6.79,z,.81,.68,.78)
   piece(trim,x,h+7.15,z,.86,.09,.83)
   if(j===1||j===3){
    piece(trim,x-sign*.62,h+5.86,z,.09,.09,1.65)
    const cloth=new T.PlaneGeometry(1.35,3.85,18,30)
    const banner=new T.Mesh(cloth,new T.MeshStandardMaterial({map:bannerMap,side:T.DoubleSide,roughness:.88}))
    banner.position.set(x-sign*.67,h+3.92,z);banner.rotation.y=sign*PI/2
    banner.castShadow=banner.receiveShadow=true;scene.add(banner)
    flags.push([cloth,cloth.attributes.position.array.slice(),z])
   }
  }
 }



























 for(const [list,mat] of [[blocks,wallMat],[trim,new T.MeshStandardMaterial({color:0xb68b51,metalness:.38,roughness:.43})]]){
  const batch=new T.InstancedMesh(cube,mat,list.length)
  list.forEach((m,i)=>batch.setMatrixAt(i,m));batch.castShadow=batch.receiveShadow=true;scene.add(batch)
 }
 const pts=new T.BufferGeometry(),v=new T.BufferAttribute(new Float32Array(torchCount*11*3),3)
 pts.setAttribute('position',v)
 const embers=new T.Points(pts,new T.PointsMaterial({color:0xffac42,size:.09,map:fireMap,transparent:true,blending:T.AdditiveBlending,depthWrite:false}))
 embers.frustumCulled=false;scene.add(embers)
 return time=>{
  for(const [geo,rest,z] of flags){
   const pos=geo.attributes.position
   for(let i=0;i<pos.count;i++){
    const u=rest[i*3],f=.5-rest[i*3+1]/3.85,a=time*2.7+z-f*5+u*3
    pos.setXYZ(i,u+.12*f*sin(a),rest[i*3+1]+f*f*(.68*Math.abs(u)+.065*sin(a)),.046*sin(u*17)+f*(.29+.17*sin(a)+.056*sin(2.7*a)))
   }
   pos.needsUpdate=true;geo.computeVertexNormals()
  }
  for(let i=0;i<v.count;i++){
   const o=flames[Math.floor(i/11)].position,f=(time*(.47+.15*sin(i))+i*.618)%1
   v.setXYZ(i,o.x+.09*cos(i*27)+f*(.26+.18*sin(time*4+i)),o.y+f*(1.1+.44*cos(i)),o.z+.15*sin(i+f*6))
  }
  v.needsUpdate=true
 }
}
