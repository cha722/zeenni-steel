import {WebGLRenderer,Scene,PerspectiveCamera,Mesh,MeshStandardMaterial,ExtrudeGeometry,PMREMGenerator,DirectionalLight,ACESFilmicToneMapping,Group,MathUtils} from 'three';
import {SVGLoader} from 'three/addons/loaders/SVGLoader.js';import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
// The emblem's three pieces as steel. One pose per value: [rotX, rotY, rotZ, length, x, y, scale, apart]
const K=[[0,0,0,.35,0,0,1,0],[.3,-.62,0,1.1,-.05,0,.96,0],[.36,-.86,0,8,-.35,-.1,.9,0],[.42,-.72,.05,1.5,-.15,0,.74,1],[.25,-.5,0,2,-.1,0,.92,.16],[.1,-.25,0,.7,0,0,1,0],[0,0,0,.35,0,0,1.05,0]];
const DIR=[[-.5,1.15,.9],[0,0,0],[.5,-1.15,-.9]];
export default function(canvas,paths){
  const r=new WebGLRenderer({canvas,antialias:true,alpha:true});r.toneMapping=ACESFilmicToneMapping;r.toneMappingExposure=1.15;
  const s=new Scene(),cam=new PerspectiveCamera(32,1,.1,100);
  s.environment=new PMREMGenerator(r).fromScene(new RoomEnvironment(),.03).texture;
  const key=new DirectionalLight('#fff',2.6);key.position.set(-4,5,6);s.add(key);
  const face=new MeshStandardMaterial({color:'#f4f6f7',metalness:.55,roughness:.38}),side=new MeshStandardMaterial({color:'#aab2b8',metalness:.92,roughness:.34}),grp=new Group();s.add(grp);
  const ms=paths.map(d=>{
    const shape=SVGLoader.createShapes(new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${d}"/></svg>`).paths[0]);
    const g=new ExtrudeGeometry(shape,{depth:1,bevelEnabled:false,curveSegments:48});g.translate(-180,-180,-1);g.scale(.0078,-.0078,1);
    // the y flip reverses winding: restore it so faces point outward
    const p=g.attributes.position.array,n=g.attributes.position.count;for(let i=0;i<n;i+=3)for(let a=0;a<3;a++){const q=p[(i+1)*3+a];p[(i+1)*3+a]=p[(i+2)*3+a];p[(i+2)*3+a]=q}g.computeVertexNormals();
    const m=new Mesh(g,[face,side]);grp.add(m);return m});
  let goal=K[0].slice(),now=K[0].slice(),on=false,raf=0,t0=0,mob=false,mx=0,my=0;
  const draw=()=>{grp.position.set((mob?0:cam.aspect*1.05)+now[4],(mob?cam.position.z*.043:.1)+now[5],0);grp.rotation.set(now[0]+my*.07,now[1]+mx*.1,now[2]);grp.scale.setScalar(now[6]);ms.forEach((m,i)=>{m.scale.z=now[3];m.position.set(...DIR[i].map(v=>v*now[7]))});r.render(s,cam)};
  const size=()=>{const w=canvas.clientWidth,h=canvas.clientHeight;r.setPixelRatio(Math.min(devicePixelRatio,1.75));r.setSize(w,h,false);cam.aspect=w/h;mob=w<800||cam.aspect<1.05;cam.position.z=mob?Math.max(11.5,8.6/cam.aspect):8.4;cam.updateProjectionMatrix();draw()};
  const loop=t=>{if(!on)return;const dt=Math.min(.05,(t-t0)/1000||0);t0=t;for(let i=0;i<8;i++)now[i]=MathUtils.damp(now[i],goal[i],6,dt);draw();raf=requestAnimationFrame(loop)};
  addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1}},{passive:true});
  new ResizeObserver(size).observe(canvas);size();
  return{set(v,snap){const f=v*6,i=Math.min(5,Math.floor(f)),e=MathUtils.smoothstep(f-i,.1,.9);goal=K[i].map((a,k)=>a+(K[i+1][k]-a)*e);if(snap){now=goal.slice();draw()}},run(v){if(v===on)return;on=v;if(v){t0=performance.now();raf=requestAnimationFrame(loop)}else cancelAnimationFrame(raf)}};
}
