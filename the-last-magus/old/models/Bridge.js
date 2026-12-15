function buildBridge({planks,box}){
for(const [x,s,w,d,h] of planks){
 const n=d>3?23:1
 for(let j=0;j<n;j++)box(x,h-.082,-s+d*((j+.5)/n-.5),w,.16,d/n*.978,0x79462d)
}

return undefined
}
