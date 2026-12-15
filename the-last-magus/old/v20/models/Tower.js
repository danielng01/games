function buildTower({box,cone,stone,ink,glow,gold,PI}){
function tower(x,y,z){
box(x,(y-14)/2,z,4,y+14,4,stone);box(x,y,z,4.6,.6,4.6,ink)
for(let j=-1;j<=1;j++){box(x+j*1.35,y-2,z+2.01,.44,1.9,.04,glow);box(x+2.01,y-2,z+j*1.35,.04,1.9,.44,glow)}
cone(x,y+1.6,z,3.8,3,0x843745,undefined,4).rotation.y=PI/4;cone(x,y+3.4,z,.18,2,gold)}

return tower
}
