function cinematicCity(T,scene,cam,layout){
 let seed=812;const r=()=>((seed=seed*16807%2147483647)/2147483647), batches=new Map(), dummy=new T.Object3D();
 const ultra=new URLSearchParams(location.search).get("quality")==="ultra";
 const cube=ultra?highPolyBlock(T,4,.065,.008):new T.BoxGeometry(1,1,1), roof=new T.CylinderGeometry(0,1,1,4,1), stone=ultra?highPolyBlock(T,5,.12,.025):new T.BoxGeometry(1,1,1);
 function put(g,c,x,y,z,w,h,d,rx=0,ry=0,rz=0){const key=g.uuid+c; if(!batches.has(key))batches.set(key,{g,c,a:[]});dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.rotation.set(rx,ry,rz);dummy.updateMatrix();batches.get(key).a.push(dummy.matrix.clone());}
 const occupied=[...layout.route,...layout.extras,...layout.planks];
 for(let x=-58;x<=64;x+=8)for(let z=-83;z<=22;z+=9){
 if(occupied.some(a=>Math.abs(x-a[0])<a[2]/2+5&&Math.abs(z+a[1])<a[3]/2+5))continue;
 const w=4.5+r()*2,d=5+r()*2,h=5+r()*12,y=-9+h,c=[0x99978c,0xaaa18d,0x817e73][Math.floor(r()*3)];
 put(cube,c,x,y-h/2,z,w,h,d);put(cube,0x514c43,x,y-.2,z,w+.4,.3,d+.4);
 const rh=1.8+r()*1.5; for(let side of [-1,1]){const angle=Math.atan2(rh,w/2);put(cube,0x494e4d,x+side*w/4,y+rh/2,z,Math.hypot(w/2,rh)+.35,.17,d+.6,0,0,-side*angle);for(let j=0;j<Math.ceil(d/.33);j++)for(let k=0;k<6;k++){let f=(k+.5)/6;put(cube,[0x555b58,0x626561,0x454b4a][Math.floor(r()*3)],x+side*f*w/2,y+rh*(1-f)+.08,z-d/2+j*.33,.48,.075,.36,0,0,-side*angle);}}
 for(let j=0;j<Math.floor(h/.48);j++)for(let k=0;k<Math.ceil(w/.8);k++){let xx=x-w/2+(k+.5)*w/Math.ceil(w/.8);for(let s of [-1,1])put(stone,c,xx,y-(j+.5)*.48,z+s*d/2,.86,.48,.22);}
 for(let f=1;f<h-1;f+=2.6)for(let s of [-1,1])for(let u of [-1,1]){put(cube,0x353b3a,x+u*w*.23,y-f,z+s*(d/2+.03),.65,1.05,.08);put(cube,0xbbb2a0,x+u*w*.23,y-f-.58,z+s*(d/2+.12),.9,.13,.25);}
 // Side masonry, dressed corner quoins and arched window surrounds.
 for(let j=0;j<Math.floor(h/.55);j++)for(let k=0;k<Math.ceil(d/.95);k++)for(const side of [-1,1]){
  put(stone,c,x+side*w/2,y-(j+.5)*.55,z-d/2+(k+.5)*d/Math.ceil(d/.95),.19,.51,.89);
 }
 for(let f=1.5;f<h-1;f+=2.6)for(const side of [-1,1])for(const u of [-1,1]){
  const xx=x+u*w*.23, yy=y-f, zz=z+side*(d/2+.18);
  for(let k=0;k<11;k++){const a=k*Math.PI/10;put(cube,0xb4aa96,xx+.43*Math.cos(a),yy+.34+.43*Math.sin(a),zz,.16,.24,.25,0,0,a-Math.PI/2);}
  for(const q of [-1,1])put(cube,0xb4aa96,xx+q*.43,yy-.12,zz,.14,.94,.25);
  put(cube,0x6a6154,xx,yy-.12,zz,.045,.95,.09);
 }
 for(const a of [-1,1])for(const b of [-1,1])for(let j=0;j<h/.65;j++)put(cube,0xa49b88,x+a*w/2,y-j*.65-.32,z+b*d/2,.45,.59,.45);
 put(cube,0x77766b,x+w*.28,y+rh*.6,z+d*.25,.55,2,.55);
 }
 for(const {g,c,a} of batches.values()){const m=new T.InstancedMesh(g,new T.MeshStandardMaterial({color:c,roughness:.92}),a.length);a.forEach((v,i)=>m.setMatrixAt(i,v));m.receiveShadow=ultra;scene.add(m);}
 const cv=document.createElement('canvas');cv.width=cv.height=128;const ctx=cv.getContext('2d'),gr=ctx.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(255,255,255,.65)');gr.addColorStop(.4,'rgba(255,255,255,.22)');gr.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=gr;ctx.fillRect(0,0,128,128);const tex=new T.CanvasTexture(cv);
 const clouds=Array.from({length:ultra?48:18},()=>{const o=new T.Sprite(new T.SpriteMaterial({map:tex,color:0xcbd1ce,transparent:true,opacity:.13,depthWrite:false}));scene.add(o);return {o,x:(r()-.5)*140,y:r()*24,z:-r()*100,s:9+r()*20};});
 const n=ultra?1800:450,positions=new Float32Array(n*3),base=Array.from({length:n},()=>[r()*60,r()*30,r()*60]);const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(positions,3));const dust=new T.Points(geo,new T.PointsMaterial({map:tex,color:0xffe6bb,size:.075,transparent:true,opacity:.55,depthWrite:false}));dust.frustumCulled=false;scene.add(dust);
 return t=>{for(const a of clouds){a.o.position.set(a.x+Math.sin(t*.07+a.z)*7,a.y+Math.sin(t*.11+a.x)*1.5,a.z);a.o.scale.set(a.s,a.s*.48,1);}for(let i=0;i<n;i++){const b=base[i];positions[i*3]=cam.position.x+((b[0]+t*.7)%60)-30;positions[i*3+1]=cam.position.y+((b[1]+t*.09)%30)-15;positions[i*3+2]=cam.position.z+((b[2]+t*.23)%60)-30;}geo.attributes.position.needsUpdate=true;};
}
