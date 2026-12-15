// Static, uncompressed GLB with embedded geometry and solid colours.
const assets={}
function parseProp(buffer,T){
 const v=new DataView(buffer),len=v.getUint32(12,true),offset=28+len
 const gltf=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,20,len)))
 function attr(id){
  const a=gltf.accessors[id],b=gltf.bufferViews[a.bufferView],n=a.type==='VEC4'?4:a.type==='VEC3'?3:1
  const C={5126:Float32Array,5125:Uint32Array,5123:Uint16Array,5121:Uint8Array}[a.componentType]
  if(!C||b.byteStride&&b.byteStride!==C.BYTES_PER_ELEMENT*n)throw Error('Unsupported accessor')
  return new T.BufferAttribute(new C(buffer,offset+(b.byteOffset||0)+(a.byteOffset||0),n*a.count),n,!!a.normalized)
 }
 const root=new T.Group()
 function add(id,base){
  const node=gltf.nodes[id],o=new T.Object3D()
  if(node.matrix)o.applyMatrix4(new T.Matrix4().fromArray(node.matrix))
  else{
   if(node.translation)o.position.fromArray(node.translation)
   if(node.rotation)o.quaternion.fromArray(node.rotation)
   if(node.scale)o.scale.fromArray(node.scale)
  }
  o.updateMatrix()
  const matrix=base.clone().multiply(o.matrix)
  if(node.mesh!=null)for(const p of gltf.meshes[node.mesh].primitives){
   const geo=new T.BufferGeometry().setAttribute('position',attr(p.attributes.POSITION))
   if(p.indices!=null)geo.setIndex(attr(p.indices))
   if(p.attributes.NORMAL!=null)geo.setAttribute('normal',attr(p.attributes.NORMAL))
   else geo.computeVertexNormals()
   if(p.attributes.COLOR_0!=null)geo.setAttribute("color",attr(p.attributes.COLOR_0))
   geo.applyMatrix4(matrix)
   const c=gltf.materials?.[p.material]?.pbrMetallicRoughness?.baseColorFactor||[1,1,1]
   const mat=gltf.materials?.[p.material]||{},pb=mat.pbrMetallicRoughness||{}
   root.add(new T.Mesh(geo,new T.MeshStandardMaterial({color:new T.Color().fromArray(c),vertexColors:!!geo.attributes.color,metalness:pb.metallicFactor??0,roughness:pb.roughnessFactor??1,side:mat.doubleSided?T.DoubleSide:T.FrontSide,emissive:new T.Color().fromArray(mat.emissiveFactor||[0,0,0])})))
  }
  for(const child of node.children||[])add(child,matrix)
 }
 for(const id of gltf.scenes[gltf.scene||0].nodes)add(id,new T.Matrix4())
 if(!root.children.length)throw Error('Empty model')
 return root
}
async function loadProps(){
 await Promise.all(['Seal','Rotor','Relic','Sword','Scabbard'].map(async name=>{
  try{assets[name]=parseProp(await (await fetch('../models/'+name+'.glb')).arrayBuffer(),THREE)}
  catch(e){console.warn(name,e)}
 }))
}
function installProps(name,groups){
 if(!assets[name])return
 for(const g of groups){
  const model=assets[name].clone()
  model.children.forEach((m,i)=>{
   const old=g.children[i]?.material
   if(old?.isMeshBasicMaterial){
    const c=m.material.color.clone()
    m.material=new THREE.MeshBasicMaterial({color:c.multiplyScalar(Math.max(1,...old.color.toArray()))})
   }
  })
  g.clear();g.add(...model.children.slice())
 }
}
