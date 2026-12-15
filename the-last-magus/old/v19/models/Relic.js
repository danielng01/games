function buildRelic({hidden,extras,group,mesh,T,ice,ring,gold,PI}){
const treasures=hidden.map(j=>{
 const [x,s,,,h]=extras[j],g=group()
 g.position.set(x,h+1.3,-s)
 const c=mesh(new T.OctahedronGeometry(.4),ice,0,0,0,g);c.scale.y=1.6;c.material.color.multiplyScalar(2)
 ring(0,0,0,.76,gold,g).rotation.y=PI/3;ring(0,0,0,.76,gold,g).rotation.y=-PI/3
 return g
})

return treasures
}
