function buildActor({T,medium,fine,group,gold,mesh,metal,PI,oval,cone,ice,silk,sin,cos,tau,rand,torsoData,setSphere}){
function actor(enemy){
 setSphere(enemy?medium:fine);let body=group(),limbs=[],coat=enemy?0x341e32:0x2d2322,skin=enemy?0x463744:0xb97850,leather=0x39211b,hair=0x211718,trim=enemy?0xb94a32:gold
 function shell(root,profile,c,ratio=.72){
 let g=new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),64)
 let o=mesh(g,c,0,0,0,root);o.scale.z=ratio;o.material.flatShading=false;o.castShadow=o.receiveShadow=true
 if(c===gold||c===metal){o.material.metalness=.63;o.material.roughness=.35}
 return o}
 if(enemy)shell(body,[[.37,.64],[.38,.67],[.29,.94],[.246,1.05],[.3,1.22],[.36,1.34],[.32,1.42],[.12,1.5]],coat)
 if(!enemy){
 let torso=group(body);torso.scale.set(1.22,.91,1.21);torso.rotation.y=PI
 function buf(a){return Uint8Array.from(atob(a),c=>c.charCodeAt(0)).buffer}
 for(let [name,v,i] of torsoData){
 let geo=new T.BufferGeometry();geo.setAttribute("position",new T.BufferAttribute(new Float32Array(buf(v)),3));geo.setIndex(new T.BufferAttribute(new Uint32Array(buf(i)),1));geo.computeVertexNormals()
 let obj=mesh(geo,name.startsWith("strap")?leather:name.startsWith("clasp")?gold:skin,0,0,0,torso);obj.material.flatShading=false;obj.castShadow=obj.receiveShadow=true}
 shell(body,[[.33,.68],[.34,.71],[.26,.98]],0x251919)
}
shell(body,[[.31,.91],[.297,.97],[.27,1.05]],leather,.8)
 for(let y of [.65,.92,1.04])shell(body,[[y===.65?.388:.32-(y-.92)*.38,y],[y===.65?.386:.32-(y-.92)*.38,y+.021]],trim,.81)
 oval(body,trim,0,.98,-.239,.084,.081,.027)
 oval(body,skin,0,1.51,0,.106,.134,.112)
 let head=group(body);head.position.y=1.714
 oval(head,skin,0,0,-.02,.16,.216,.175)
 oval(head,hair,0,.067,.039,.191,.196,.194)
 oval(head,hair,0,-.117,-.061,.144,.139,.142)
 oval(head,skin,0,-.026,-.197,.028,.058,.035)
 for(let sign of [-1,1]){
 oval(head,skin,sign*.154,-.01,0,.032,.06,.035)
 oval(head,enemy?'#ff9866':0xe1caaa,sign*.068,.007,-.179,.036,.012,.014)
 oval(head,hair,sign*.065,.006,-.193,.012,.013,.008)
 oval(head,hair,sign*.07,.04,-.178,.061,.014,.016).rotation.z=sign*.15
 oval(head,hair,sign*.039,-.075,-.199,.058,.019,.016).rotation.z=-sign*.24}
 for(let i=0;i<32;i++){let a=-1.87+i*.121;oval(head,hair,sin(a)*.151,-.04+rand()*.035,cos(a)*.147,.038,.175+rand()*.046,.049).rotation.x=-.14}
 shell(head,[[.187,.088],[.188,.119],[.174,.132]],trim,1.03)
 oval(head,ice,0,.108,-.192,.025,.039,.015)
 if(enemy)shell(head,[[.204,.07],[.19,.18],[.13,.25],[.015,.34]],metal,1)
 let cape=group(body);cape.position.set(0,1.43,.175)
 let cloth=new T.PlaneGeometry(1,1,52,60),verts=cloth.attributes.position
 for(let i=0;i<verts.count;i++){let u=verts.getX(i),v=.5-verts.getY(i);verts.setXYZ(i,u*(.68+.52*v),-v*(1.34-.31*u*u),.085+.052*cos(38*u+v)+.032*sin(21*u)+.07*v-.62*u*u)}
 cloth.computeVertexNormals()
 let drape=new T.Mesh(cloth,new T.MeshStandardMaterial({map:silk,side:T.DoubleSide,color:enemy?0x655988:0xffffff}));cape.add(drape);drape.castShadow=drape.receiveShadow=true
 for(let i=0;i<55;i++){let a=i*tau/55;oval(body,i%3?0x312a27:0x463934,.359*sin(a),1.43+rand()*.048,.226*cos(a),.068,.07+rand()*.064,.077).rotation.z=.65*sin(a)}
 for(let i=0;i<4;i++){
 let arm=i>1,g=group(body),side=i%2?1:-1;limbs.push(g);g.position.set(side*(arm?.343:.149),arm?1.352:.84,0);g.rotation.z=arm?side*.12:0
 oval(g,arm?coat:0x292227,0,-.19,0,arm?.105:.128,.259,.126)
 let joint=group(g);joint.position.y=arm?-.326:-.407;g.userData.joint=joint
 oval(joint,leather,0,-.155,0,.091,.213,.096)
 for(let j of [0,.054,.25])shell(joint,[[.102,-j],[.102,-j-.026]],trim,1)
 if(arm){
 oval(g,metal,0,0,0,.145,.12,.17);oval(g,trim,0,-.054,0,.148,.023,.174)
 oval(joint,skin,0,-.345,-.01,.077,.103,.08)
 }else{oval(joint,leather,0,-.358,-.049,.101,.078,.164);oval(joint,metal,0,0,-.085,.095,.105,.052)}
 }
 let hand=limbs[3].userData.joint
 oval(hand,leather,0,-.35,0,.034,.036,.244);oval(hand,gold,0,-.35,-.17,.169,.028,.035)
 let blade=cone(0,-.35,-.71,.057,1.1,enemy?'#ff8650':ice,hand,6,.003);blade.rotation.x=-PI/2
 let base=verts.array.slice()
 if(!enemy){
 for(let j=0;j<27;j++){let a=j*.152-1.98
 let x=sin(a)*.151,z=cos(a)*.158
 let curve=new T.CatmullRomCurve3([new T.Vector3(x*.25,.221,z*.3),new T.Vector3(x,.119,z),new T.Vector3(x*1.14,-.095,z*1.2),new T.Vector3(x*1.34,-.32-rand()*.09,z*1.45+.055)])
 let lock=mesh(new T.TubeGeometry(curve,16,.027,7),j%3?0x211b19:0x302525,0,0,0,head);lock.material.flatShading=false}
 }
 body.scale.set(.84,1,.91)
 return {body,limbs,cape,verts,base,cloth}}

return actor
}
