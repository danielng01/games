function platformDetails(i,[x,s,w,d,h],sliders,part,detail,gilt,shade){
 if(sliders.includes(i))return
 const H=(i>=16&&i<23||i>=29&&i<35)?1:h+7
 for(const sign of [-1,1]){
  for(let j=0;j<=4;j++){
   part(detail,x-(w-.45)/2+(w-.45)*j/4,h-.6-H/2,-s+sign*(d/2-.14),.31,H,.25)
   part(detail,x+sign*(w/2-.14),h-.6-H/2,-s-(d-.45)/2+(d-.45)*j/4,.25,H,.31)
  }
  for(let j=0;j<3;j++)for(let yy=3;yy<H-1;yy+=5){
   const b=h-yy,dx=(j-1)*2.1,dz=(j-1)*2.1
   part(shade,x+dx,b,-s+sign*(d/2-.2),.73,2.1,.12)
   part(shade,x+sign*(w/2-.2),b,-s+dz,.12,2.1,.73)
   part(gilt,x+dx,b+.86,-s+sign*(d/2-.11),.82,.095,.15)
   part(gilt,x+sign*(w/2-.11),b+.86,-s+dz,.15,.095,.82)
  }
  for(let j=0;j<2;j++){
   const r=.18+.115*j
   part(gilt,x+sign*(w/2-r),h+.009,-s,.05,.014,d-2*r)
   part(gilt,x,h+.009,-s+sign*(d/2-r),w-2*r,.014,.05)
  }
 }
 for(const a of [-.61,-.95])part(detail,x,h+a,-s,w+.15,.17,d+.15)
 for(let yy=4.8;yy<H;yy+=5)part(detail,x,h-yy,-s,w+.06,.24,d+.06)
}
