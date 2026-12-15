function wallDetails({part,detail}){
for(let j=0;j<14;j++){
 const z=-12-j
 part(detail,-4.65,5.61,z,1.52,.25,.995)
 if(j%2===0)part(detail,-4.65,6,z,1.35,.63,.94)
}
}
