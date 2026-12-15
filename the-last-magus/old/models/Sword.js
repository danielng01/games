function buildSword({T,V,PI,mesh,belt,sabre}){
if(typeof assets!=="undefined"&&assets.Sword&&assets.Scabbard){
 for(const [root,name] of [[sabre,"Sword"],[belt,"Scabbard"]]){const model=assets[name].clone();model.traverse(o=>{if(o.isMesh)o.castShadow=true});root.add(model)}
 return
}
function ornament(root,g,c,z,metal=.56){
 const o=mesh(g,c,0,0,z,root)
 o.material.metalness=metal;o.material.roughness=.32;o.castShadow=true
 o.material.emissive.set(c).multiplyScalar(.095)
 return o
}
function band(root,z,r,d,c){
 const o=ornament(root,new T.CylinderGeometry(r,r,d,12),c,z)
 o.rotation.x=PI/2;return o
}
belt.scale.setScalar(.5);sabre.scale.setScalar(.5)
const brass=0xb48a49,patina=0x59432e
// Mirrored profiles with darker central facets and a brushed silver bevel.
function profile(root,rows,colors,metal){
 const points=[],tints=[]
 for(let i=1;i<rows.length;i++){
  function point(row,k){
   const [z,w,h]=row
   const x=[-1,-.74,-.32,0,.32,.74,1,.74,.32,0,-.32,-.74]
   const y=[0,.68,1,.74,1,.68,0,-.68,-1,-.74,-1,-.68]
   return [x[k%12]*w,y[k%12]*h,z]
  }
  for(let k=0;k<12;k++){
   const a=point(rows[i-1],k),b=point(rows[i-1],k+1),c=point(rows[i],k),d=point(rows[i],k+1)
   points.push(...a,...b,...c,...b,...d,...c)
   const color=new T.Color(colors[[0,1,2,2,1,0][k%6]])
   for(let j=0;j<6;j++)tints.push(color.r,color.g,color.b)
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(points,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(tints,3));geo.computeVertexNormals()
 const o=ornament(root,geo,0xffffff,0,metal)
 o.material.vertexColors=true;o.material.emissive.set(0x000000);o.material.side=T.DoubleSide
 o.material.roughness=.29
 return o
}
profile(belt,[[-.119,.043,.027],[-.17,.044,.026],[-.71,.034,.023],[-.966,.024,.016],[-1.057,0,0]],[0x865330,0x46251c,0x281e1b],.09)
for(const [z,r,d] of [[-.125,.046,.026],[-.165,.046,.009],[-.345,.043,.017],[-.825,.035,.01],[-.953,.029,.026]]){
 band(belt,z,r,d,brass).scale.z=.67
}
profile(belt,[[-.958,.03,.021],[-1.024,.019,.016],[-1.071,0,0]],[0xe2bb77,brass,patina],.55)
for(const sign of [-1,1]){
 const stud=ornament(belt,new T.SphereGeometry(.012,10,8),brass,-.345)
 stud.position.x=sign*.021;stud.position.y=.019
}
band(sabre,.006,.026,.211,0x382117)
for(let i=0;i<15;i++)band(sabre,-.088+i*.013,.027,.0036,0x603824).rotation.y=.075
for(const z of [-.096,.103])band(sabre,z,.031,.018,brass)
const cap=ornament(sabre,new T.SphereGeometry(.045,24,16),brass,.143)
cap.scale.set(1,.58,.98)
for(const sign of [-1,1]){
 const disc=ornament(sabre,new T.CylinderGeometry(.026,.026,.008,24),patina,.143)
 disc.position.y=sign*.023
 const pin=ornament(sabre,new T.OctahedronGeometry(.014),brass,.143)
 pin.position.y=sign*.027
 const path=new T.CatmullRomCurve3([new V(0,0,-.113),new V(sign*.067,0,-.111),new V(sign*.128,0,-.122),new V(sign*.151,0,-.136)])
 ornament(sabre,new T.TubeGeometry(path,15,.013,10),brass,0)
 const knob=ornament(sabre,new T.SphereGeometry(.017,12,8),patina,-.136)
 knob.position.x=sign*.151
}
const boss=ornament(sabre,new T.OctahedronGeometry(.045),brass,-.114)
boss.scale.set(1.15,.78,.85)
const steel=profile(sabre,[[-.126,.034,.009],[-.205,.034,.009],[-.748,.025,.007],[-.965,.026,.007],[-1.005,.019,.005],[-1.02,.009,.003],[-1.025,0,0]],[0xf7fbff,0xaab8c2,0x616d79],.46)
steel.material.onBeforeCompile=shader=>{
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
 vec3 reflection=reflect(-normalize(vViewPosition),normal);
 float shine=pow(max(0.,1.-abs(reflection.y-.29)),14.);
 outgoingLight+=diffuseColor.rgb*(.18+.65*shine);
 #include <opaque_fragment>`)
}

}

function buildGuardSword({hand,leather,gold,oval,cone,enemy,ice,PI}){
 oval(hand,leather,0,-.35,0,.034,.036,.244);oval(hand,gold,0,-.35,-.17,.169,.028,.035)
 let blade=cone(0,-.35,-.71,.057,1.1,enemy?'#ff8650':ice,hand,6,.003);blade.rotation.x=-PI/2
}
