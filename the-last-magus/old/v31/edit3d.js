function editMap({T,cam,canvas,scene,view,layout,orbit,scale,focus,liveObject,syncLive}){
 const host=parent.editor3D
 if(!host)return
 let rows=[...layout.route,...layout.extras,...layout.planks]
 const ray=new T.Raycaster(),cube=new T.BoxGeometry(),plane=new T.Plane()
 let targets=rows.map(([x,s,w,d,h],i)=>{
  const o=new T.Mesh(cube)
  o.position.set(x,h-.16,-s);o.scale.set(w,.32,d);o.updateMatrixWorld();o.name=i
  return o
 })
 const outline=new T.LineSegments(new T.EdgesGeometry(cube),new T.LineBasicMaterial({color:0xffdc74,depthTest:false,transparent:true}))
 const tint=new T.Mesh(cube,new T.MeshBasicMaterial({color:0x42ebdf,opacity:.32,transparent:true,depthWrite:false,depthTest:false}))
 scene.add(outline,tint);outline.renderOrder=502;tint.renderOrder=501
 function updateTarget(i,a){const o=targets[i];o.position.set(a[0],a[4]-.16,-a[1]);o.scale.set(a[2],.32,a[3]);o.updateMatrixWorld(true)}
 window.syncEditorLevel=L=>{rows=[...L.route,...L.extras,...L.planks];syncLive(L);targets=rows.map((a,i)=>{const o=new T.Mesh(cube);o.name=i;return o});rows.forEach((a,i)=>updateTarget(i,a));mark(rows[host.index()])}
 function mark([x,s,w,d,h]){
  for(const o of [outline,tint]){
   o.scale.set(w,.36,d);o.position.set(x,h-.16,-s)
  }
  view()
 }
 window.focusStage=a=>{focus(a);mark(a)}
 function point(e){
  ray.setFromCamera(new T.Vector2(2*e.clientX/innerWidth-1,1-2*e.clientY/innerHeight),cam)
  return ray.ray.intersectPlane(plane,new T.Vector3())
 }
 let drag
 canvas.oncontextmenu=e=>e.preventDefault()
 canvas.onpointerdown=e=>{
  canvas.setPointerCapture(e.pointerId);point(e)
  const hit=e.button===0&&ray.intersectObjects(targets,false)[0]
  if(!hit){drag={orbit:true};return}
  const i=hit.object.name,a=rows[i]
  host.pick(i);mark(a)
  plane.set(new T.Vector3(0,1,0),-a[4])
  drag={i,a,start:point(e),x:e.clientX,y:e.clientY,mode:e.shiftKey?'y':e.altKey?'size':host.tool()}
 }
 canvas.onpointermove=e=>{
  if(!drag)return
  if(drag.orbit)return orbit(e)
  let {i,a,start,x,y,mode}=drag,b=a.slice(),step=host.step()
  if(Math.hypot(e.clientX-x,e.clientY-y)<3&&!drag.next)return
  const snap=(j,v)=>b[j]=Math.min(300,Math.max(j===4?-5:j>=2?1:-300,+(a[j]+Math.round(v/step)*step).toFixed(3)))
  if(mode!=='size'&&(i===0||i===34))return
  if(mode==='y')snap(4,(y-e.clientY)*scale()/innerHeight)
  else{
   let p=point(e);if(!p||!start)return
   if(mode==='size'){snap(2,2*(p.x-start.x));snap(3,-2*(p.z-start.z))}
   else{snap(0,p.x-start.x);snap(1,start.z-p.z)}
  }
  drag.next=b;liveObject(i,b);updateTarget(i,b);mark(b);host.values(b)
 }
 canvas.onpointerup=()=>{
  const d=drag;drag=null
  if(d?.next&&d.next.some((v,j)=>v!==d.a[j]))host.apply(d.i,d.next)
 }
 canvas.onpointercancel=()=>{if(drag?.next){liveObject(drag.i,drag.a);updateTarget(drag.i,drag.a)}drag=null;mark(rows[host.index()]);host.pick(host.index())}
 canvas.onwheel=e=>{e.preventDefault();scale(e.deltaY)}
 window.onkeydown=e=>host.key(e)
 mark(rows[host.index()])
}
