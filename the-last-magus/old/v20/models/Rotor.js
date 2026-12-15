function buildRotor({blades,route,group,box,gold,cone,ink,mesh,T}){
const rotors=blades.map(i=>{
 const [x,s,,,h]=route[i],root=group();root.position.set(x,h+.37,-s)
 const rod=box(0,0,0,7.5,.15,.19,'#ff6428',root);rod.material.color.multiplyScalar(3.2)
 box(0,-.08,0,7.55,.09,.21,gold,root)
 cone(0,-.15,0,.43,.48,ink,root,12,.31)
 for(const j of [-1,1]){let gem=mesh(new T.OctahedronGeometry(.27),'#ffc050',j*3.67,0,0,root);gem.material.color.multiplyScalar(2)}
 return root
})

return rotors
}
