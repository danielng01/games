function buildSlider({sliders,route,group,box,ink,ice,stone,movingDecks}){
for(const id of sliders){
 const [x,s,w,d,h]=route[id],root=group();root.position.set(x,h,-s)
 const slab=box(0,-.22,0,w,.44,d,ink,root)
 box(0,-.5,0,w+.12,.14,d+.12,ice,root)
 box(0,-.76,0,w-.5,.4,d-.5,stone,root)
 for(const k of [-1,1]){
  box(k*(w/2-.12),.009,0,.09,.015,d,ice,root)
  box(0,.009,k*(d/2-.12),w,.015,.09,ice,root)
 }
 movingDecks.push({id,root,slab})
}

return undefined
}
