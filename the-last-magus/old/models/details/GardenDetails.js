function gardens({T,rand,preview,stages,sliders,tau,sin,cos,cube,scene}){
 const tmp=new T.Object3D(),leaf=[],rockPile=[],trees=[],wood=[]
 function add(list,c,x,y,z,w,h,d,a=0,b=0,r=0){
  tmp.position.set(x,y,z);tmp.rotation.set(a,b,r);tmp.scale.set(w,h,d);tmp.updateMatrix()
  list.push([tmp.matrix.clone(),new T.Color(c).multiplyScalar(.69+.56*rand())])
 }
 const greens=[0x49552b,0x76813a,0x9b903c,0x495c36,0xb47c31]
 for(const sign of [-1,1]){
  for(const [x,s,w,d,h] of (preview?[]:stages).filter((_,i)=>!sliders.includes(i))){
   for(let j=0;j<22;j++){
    const z=-s+(rand()-.5)*(d-.18),X=x+sign*(w/2-.06-rand()**3*.64)
    const v=.014+.052*rand()
    add(rockPile,0xa18c70,X,h+.009,z,v,v*.48,v*.66,rand(),rand()*4)
    if(j%3)continue
    for(let i=0;i<13;i++){
     const a=rand()*tau,l=rand()**2*.29+.048
     add(leaf,greens[i%5],X+.038*sin(a),h+l*.33,z+.042*cos(a),.018,l*.65,.009,rand()*.97,a,.1+rand()*.69)
    }
   }
   for(let j=0;j<16;j++){
    const a=rand()*tau,r=rand()**.47,x0=x+sign*(w/2-.24-r*1.53),z=-s+(rand()-.5)*d
    add(leaf,rand()<.5?0xc07829:0x9a582b,x0,h+.012,z,.036,.006,.079,.09,a)
   }
  }













  for(let j=0;j<36;j++){
   const x=sign*(9+rand()*9),z=10-j*2.35,h=3+rand()*7,y=-6-rand()*3
   add(wood,0x493729,x,y+h*.32,z,.17,h*.65,.17)
   for(let i=0;i<24;i++){
    const t=i/24,a=i*2.4,r=(1-t*.84)*h*.081
    add(trees,i%3?0x2c4537:0x4c6037,x+r*.6*cos(a),y+h*(.27+.73*t),z+r*.6*sin(a),r,h*.172,r,.08*sin(a),a,.13*cos(a))
   }
  }
 }
 for(const [list,geo] of [[leaf,new T.OctahedronGeometry(1)],[trees,new T.IcosahedronGeometry(1,1)],[rockPile,new T.DodecahedronGeometry(1)],[wood,cube]]){
  const mat=new T.MeshStandardMaterial({roughness:.92,flatShading:true})
  const m=new T.InstancedMesh(geo,mat,list.length)
  list.forEach(([a,c],i)=>{m.setMatrixAt(i,a);m.setColorAt(i,c)})
  m.castShadow=m.receiveShadow=true;scene.add(m)
 }
}
