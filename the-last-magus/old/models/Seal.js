function buildSeal({shrines,route,group,ring,mesh,T,glow,box,sin,cos,PI,gold}){
let seals=shrines.map(id=>{
 const [x,s,w,d,h]=route[id],g=group();g.position.set(x,h+1.42,-s)
 ring(0,0,0,.84,glow,g);mesh(new T.OctahedronGeometry(.44),glow,0,0,0,g)
 for(let i=0;i<8;i++)box(sin(i*PI/4)*.85,cos(i*PI/4)*.85,0,.15,.15,.15,gold,g);return g})

return seals
}
