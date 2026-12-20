import * as T from 'three'

const {sin,cos,PI,random}=Math
const tau=PI*2
const clamp=n=>Math.max(0,Math.min(1,n))
const smooth=n=>clamp(n)**2*(3-2*clamp(n))
const mix=(a,b,t)=>a+(b-a)*t

// A single index follows a particle through all four parametric surfaces.
function surfaces(count){
 const shapes=Array.from({length:4},()=>new Float32Array(count*3))
 const colors=new Float32Array(count*3), sizes=new Float32Array(count)
 const palette=['#a19cff','#7955ed','#ff618e','#ff9451','#ffdf9b','#fff6dc'].map(hex=>new T.Color(hex))
 for(let i=0;i<count;i++){
  const u=(i%360)/360, v=(i/360|0)/Math.ceil(count/360)
  const a=u*tau, b=v*tau, haze=random()<.16?random()**3:.012
  const r=.39+.14*cos(3*a+b)+haze*(random()-.5)
  const radius=1+.29*cos(3*a)+r*cos(b+2*a)
  shapes[0].set([radius*cos(a),radius*sin(a),.62*sin(3*a)+r*sin(b+2*a)],i*3)
  shapes[1].set([(u-.5)*3.5,.55*sin(1.3*a+2*v)+.25*cos(2*a+v)+v-.5+haze*.26,(v-.5)*2],i*3)
  const angle=a*1.65+PI*(i/360%2|0)+v*.85
  shapes[2].set([(.52+v*.32)*cos(angle)+haze*.15,3.1*(u-.5),(.52+v*.32)*sin(angle)],i*3)
  const lat=Math.acos(1-2*v), globe=1.28+haze*.23+.044*sin(a*7+lat*8)
  shapes[3].set([globe*sin(lat)*cos(a),globe*cos(lat),globe*sin(lat)*sin(a)],i*3)
  const p=4.99*clamp(.46+.34*sin(a+.65)+.16*sin(b+a)+random()*.08)
  const color=palette[Math.floor(p)].clone().lerp(palette[Math.floor(p)+1],p%1)
  color.toArray(colors,i*3)
  sizes[i]=random()<.022?2.3:.36+random()*.65
 }
 return {shapes,colors,sizes}
}

export function mountScene(host,store,chapter){
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 const work=document.getElementById('work'),home=document.getElementById('home')
 const intro=home.querySelector('.intro'),photo=document.querySelector('.photo img')
 const system=document.querySelector('.system')
 const orbit=system.querySelector('.orbit')
 const badges=Array.from(orbit.querySelectorAll('button'))
 let spin=0, phase=0
 function moveOrbit(dt,still){
  const rect=system.getBoundingClientRect()
  if(rect.bottom<0||rect.top>innerHeight)return
  const locked=system.dataset.locked==='true'||(matchMedia('(hover:hover)').matches&&orbit.querySelector('button:hover'))||orbit.querySelector(':focus-visible')
  if(!still&&!locked){
   spin+=dt*.085
   const scroll=(height*.5-rect.top-rect.height*.5)/height
   phase+=(spin+scroll*1.45-phase)*Math.min(1,dt*7)
   schedule()
  }
  const tilt=-.52
  badges.forEach((badge,i)=>{
   const a=(still?0:phase)+tau*i/badges.length
   const x=46*cos(a),y=38*sin(a),depth=sin(a)
   badge.style.left=(50+x*cos(tilt)-y*sin(tilt))+'%'
   badge.style.top=(50+x*sin(tilt)+y*cos(tilt))+'%'
   badge.style.setProperty('--scale',1+depth*.16)
   badge.style.zIndex=depth<-.35?1:5
  })
 }
 orbit.addEventListener('pointerout',schedule)
 orbit.addEventListener('focusout',schedule)
 const changes=new MutationObserver(schedule)
 changes.observe(system,{attributes:true,attributeFilter:['data-locked']})
 const actions=home.querySelector('.actions'),bottom=home.querySelector('.bottom')
 const storyElement=work.querySelector('.story')
 const canvas=document.createElement('canvas')
 host.append(canvas)
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:false})
 const renderer=gl?new T.WebGLRenderer({canvas,context:gl,alpha:true}):null
 const ctx=gl?null:canvas.getContext('2d')
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(44,1,.1,60)
 const count=gl?(innerWidth<760?32400:68400):14400
 const {shapes,colors,sizes}=surfaces(count)
 const geometry=new T.BufferGeometry()
 const positions=shapes[0].slice()
 const attr=new T.BufferAttribute(positions,3).setUsage(T.DynamicDrawUsage)
 geometry.setAttribute('position',attr)
 geometry.setAttribute('tint',new T.BufferAttribute(colors,3))
 geometry.setAttribute('size',new T.BufferAttribute(sizes,1))
 const material=new T.ShaderMaterial({
  transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  uniforms:{pixel:{value:1}},
  vertexShader:`
   attribute float size;
   attribute vec3 tint;
   varying vec3 shade;
   uniform float pixel;
   void main(){
    vec4 pos=modelViewMatrix*vec4(position,1.);
    gl_Position=projectionMatrix*pos;
    gl_PointSize=max(1.,size*pixel*5.5/-pos.z);
    shade=tint*clamp(1.55+pos.z*.18,.16,1.2);
   }`,
  fragmentShader:`
   varying vec3 shade;
   void main(){
    float r=length(gl_PointCoord-.5);
    gl_FragColor=vec4(shade,(1.-smoothstep(.09,.5,r))*.87);
   }`
 })
 const cloud=new T.Points(geometry,material)
 cloud.frustumCulled=false
 scene.add(cloud)
 const stars=new T.BufferGeometry(),dust=[]
 for(let i=0;i<950;i++)dust.push(random()*14-7,random()*9-4,random()*5-4)
 stars.setAttribute('position',new T.Float32BufferAttribute(dust,3))
 const sparkle=new T.Points(stars,new T.PointsMaterial({color:0xffd8bc,size:.009,transparent:true,opacity:.47}))
 scene.add(sparkle)
 let width,height,ratio,mobile,frame,clock=0,last=0,dx=0,dy=0,mx=0,my=0
 let previousShape="",current=0,from=positions.slice(),transition=1
 const projection=new T.Matrix4(),point=new T.Vector3()
 
 const cssColors=ctx?Array.from(sizes,(_,i)=>new T.Color().fromArray(colors,i*3).getStyle()):null
 function fallback(){
  camera.updateMatrixWorld();cloud.updateMatrixWorld()
  projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).multiply(cloud.matrixWorld)
  ctx.clearRect(0,0,canvas.width,canvas.height)
  ctx.globalCompositeOperation='lighter'
  ctx.globalAlpha=.78
  for(let i=0;i<count;i++){
   point.fromArray(positions,i*3).applyMatrix4(projection)
   const size=sizes[i]*ratio*(mobile?1.5:2)
   ctx.fillStyle=cssColors[i]
   ctx.fillRect((point.x+1)*canvas.width/2,(1-point.y)*canvas.height/2,size,size)
  }
 }
 function resize(){
  width=innerWidth;height=innerHeight;mobile=width<=760 && !(width>=540 && height<=550 && width>height)
  ratio=Math.min(devicePixelRatio,mobile?1.4:1.75)
  camera.aspect=width/height;camera.updateProjectionMatrix()
  if(renderer){renderer.setPixelRatio(ratio);renderer.setSize(width,height,false)}
  else {canvas.width=width*ratio;canvas.height=height*ratio}
  material.uniforms.pixel.value=ratio*(mobile?2.15:2.85)
  schedule()
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(draw)}
 function draw(now){
  frame=0
  const dt=Math.min(.05,(now-last)/1000);last=now
  const {paused,model,chapter:active}=store.getState()
  const still=motion.matches||paused
  const y=scrollY, start=work.offsetTop, end=start+work.offsetHeight-height
  const fly=smooth(y/start),progress=2*clamp((y-start)/(end-start))
  const next=Math.round(progress)
  if(next!==active)chapter(next)
  const exit=smooth((y-end)/height)
  const footer=smooth((y+height-document.querySelector('footer').offsetTop)/height)
  const visible=exit<1||footer>0
  host.style.opacity=visible?1-exit+footer*.68:0
  intro.style.transform=still?'': 'translateY('+Math.min(start,y)*.26+'px)'
  intro.style.opacity=still?1:1-smooth(y/start*1.55)
  const band=document.querySelector(".band div")
  band.style.transform=still?"":"translateX("+(-35+clamp(band.getBoundingClientRect().top/height)*30)+"%)"
  const photoTop=photo.parentElement.getBoundingClientRect().top
  photo.style.transform=still?'':'translateY('+(clamp(photoTop/height)*10-5)+'%)'
  moveOrbit(dt,still)
  if(!visible)return
  if(!still)clock+=dt
  dx+=(mx-dx)*.07;dy+=(my-dy)*.07
  if(model!==current){from.set(positions);current=model;transition=0}
  transition=still?1:clamp(transition+dt*1.35)
  const a=shapes[model],b=shapes[1],c=shapes[2],d=shapes[3]
  const story=still?next:progress
  const t1=smooth(story),t2=smooth(story-1),blend=still?Math.round(fly):fly
  const morph=smooth(transition)
  const shapeKey=[model,morph,story,blend].join("/")
  if(shapeKey!==previousShape){
   previousShape=shapeKey
   for(let i=0;i<positions.length;i++){
   const initial=transition===1?a[i]:mix(from[i],a[i],morph)
   positions[i]=mix(initial,mix(mix(b[i],c[i],t1),d[i],t2),blend)
  }
   attr.needsUpdate=true
  }
  const travel=still?0:Math.sin(PI*fly)
  camera.position.z=5.5-2.55*travel-(still?0:.67*Math.sin(progress*PI)**2)
  const view=2*camera.position.z*Math.tan(22*PI/180)
  const horizontal=mobile?.5:mix(.733,.25,blend)+footer*.5
  // Fit the mobile sculpture between the real text and control bounds, even after rotation.
  const introEnd=mobile?intro.offsetTop+actions.offsetTop+actions.offsetHeight:0
  const heroSpace=mobile?bottom.offsetTop-introEnd:0
  const workSpace=mobile?Math.max(0,storyElement.offsetTop):0
  const vertical=mobile?mix((introEnd+heroSpace/2-y*.25)/height,workSpace*.5/height,blend)+footer*.58:.49
  cloud.position.set((horizontal-.5)*view*camera.aspect,(.5-vertical)*view,0)
  const size=mobile?Math.min(width*.86,mix(heroSpace,workSpace,blend)*.84):Math.min(width*.41,height*.66)
  cloud.scale.setScalar(size/height*4.445/3.35)
  cloud.rotation.set(.32+.23*sin(clock*.4)+(still?0:dy*.28),.34+.78*sin(clock*.16)+(still?0:fly*PI*2+progress*PI+dx*.45),-.32+.19*sin(clock*.25)+travel)
  sparkle.rotation.z=clock*.012
  sparkle.position.y=still?0:y/height*.44
  if(renderer)renderer.render(scene,camera)
  else fallback()
  if(!still)schedule()
 }
 function pointer(e){mx=e.clientX/width-.5;my=e.clientY/height-.5}
 const unsub=store.subscribe(schedule)
 window.addEventListener('scroll',schedule,{passive:true})
 window.addEventListener('resize',resize)
 window.addEventListener('pointermove',pointer)
 motion.addEventListener('change',schedule)
 resize()
 return ()=>{
  changes.disconnect()
  orbit.removeEventListener('pointerout',schedule)
  orbit.removeEventListener('focusout',schedule)
  unsub();cancelAnimationFrame(frame)
  window.removeEventListener('resize',resize);window.removeEventListener('scroll',schedule)
  window.removeEventListener('pointermove',pointer);motion.removeEventListener('change',schedule)
  geometry.dispose();material.dispose();stars.dispose();sparkle.material.dispose()
  renderer?.dispose();canvas.remove()
 }
}






