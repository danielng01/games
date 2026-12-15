// Decorative geometry only: no changes to collision or level coordinates.
function realisticDetails({T,scene,stages,sliders,wallMat,darkMat}){
 const groups=[[],[],[]], o=new T.Object3D();let seed=12345;
 const r=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;
 function add(g,x,y,z,w,h,d,ry=0){o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.set(0,ry,0);o.updateMatrix();groups[g].push(o.matrix.clone())}
 for(const [i,a] of stages.entries()){
  if(!a||sliders.includes(i))continue;
  const [x,s,w,d,h]=a;
  // Layered dressed stone cornices and individually cut edge blocks.
  for(const sign of [-1,1]){
   for(let j=0;j<Math.floor(w/.65);j++){
    const X=x-w/2+.34+j*.65;
    add(0,X,h-.25,-s+sign*(d/2+.015),.62,.19,.12);
    add(1,X,h-.43,-s+sign*(d/2+.045),.61,.065,.16);
   }
   for(let j=0;j<Math.floor(d/.65);j++){
    const Z=-s-d/2+.34+j*.65;
    add(0,x+sign*(w/2+.015),h-.25,Z,.12,.19,.62);
    add(1,x+sign*(w/2+.045),h-.43,Z,.16,.065,.61);
   }
   for(let j=0;j<Math.floor(d/.9);j++){
    const Z=-s-d/2+.45+j*.9;
    for(let k=0;k<3;k++){
     const v=.025+r()*.065;
     add(2,x+sign*(w/2-.15-r()*.35),h+.008,Z+(r()-.5)*.4,v,.015+r()*.025,v*.7,r()*6.28);
    }
   }
  }
 }
 const geo=[highPolyBlock(T,6,.10,.018),highPolyBlock(T,4,.08,.008),new T.IcosahedronGeometry(1,6)];
 const mats=[wallMat,darkMat,new T.MeshStandardMaterial({color:0x817361,roughness:.96})];
 groups.forEach((list,i)=>{if(!list.length)return;const mesh=new T.InstancedMesh(geo[i],mats[i],list.length);list.forEach((m,j)=>mesh.setMatrixAt(j,m));mesh.castShadow=mesh.receiveShadow=true;scene.add(mesh)});
}
