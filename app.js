const products=[
['WOLF','THORN','Яркий цитрус и сладкие ягоды. Для тех, кто оживает с заходом солнца.','#29b7d7','Сначала чувствуешь сочный апельсин. Следом появляется сладость, похожая на фруктовый мармелад. Самый игривый аромат в этой тройке.'],
['BEAR','GLOVE','Хруст зелёного яблока и прохлада леса.','#ffa32d','Свежая яблочная кислинка сочетается с мягкой пряностью. По настроению напоминает прогулку в прохладном лесу.'],
['CAP','TAIN','Морской бриз и тёплые древесные ноты.','#748bff','Прохладное морское начало постепенно уступает место сухому древесному аромату. Самый сдержанный из трёх.']]
const buttons=[...document.querySelectorAll('nav button')]
const photo=document.querySelector('#photo')
const sources=["https://oldspice.com/shop-at-retailers/old-spice-deodorant-for-men-24-7-freshness-wolfthorn-3-oz/","https://oldspice.com/shop-at-retailers/old-spice-deodorant-for-men-freshness-bearglove-3-oz/","https://oldspice.com/shop-at-retailers/old-spice-aluminum-free-deodorant-for-men-captain-3-oz/"]
let index=0,start=null
function selectItem(n){
 index=(n+3)%3
 const [a,b,d,,note]=products[index]
 document.getElementById('title').innerHTML=a+'<br>'+b
 description.textContent=d
 notes.textContent=note
 nameField.textContent=buttons[index].textContent
 count.textContent='0'+(index+1)+' / 03'
 buttons.forEach((el,i)=>el.classList.toggle('active',index===i))
 original.src=nameField.textContent.toLowerCase()+'.jpg'
 original.alt='Old Spice '+nameField.textContent
 if(!photo.hidden) reset()
 photo.setAttribute('aria-label','Old Spice '+nameField.textContent+'. Для вращения используйте стрелки, для сброса Home.')
 document.querySelector('#source').href=sources[index]
}
buttons.forEach((el,i)=>el.onclick=()=>selectItem(i))
function makeStick(i,map){
 const group=new THREE.Group()
 const plastic=(color,roughness=.32)=>new THREE.MeshStandardMaterial({color,roughness})
 const red=plastic(i===2?0xae2026:0xd4131c), dark=plastic(0x750615)
 function add(geo,mat){
   const part=new THREE.Mesh(geo,mat)
   group.add(part)
   return part
 }
 // Horizontal elliptical cross sections, from base to top.
 function shell(rows,mat,limit=Math.PI){
   const p=[],uv=[],indices=[],steps=96
   rows.forEach(([y,r,t],j)=>{
    for(let k=0;k<=steps;k++){
      const a=(2*k/steps-1)*limit, x=Math.sin(a)
      p.push(x*r,y,.54*Math.cos(a)*r)
      uv.push(.5+x*.203,1-(t||0))
      const b=j*(steps+1)+k
      if(j&&k)indices.push(b-steps-2,b-steps-1,b,b-steps-2,b,b-1)
    }
   })
   const geo=new THREE.BufferGeometry()
   geo.setAttribute('position',new THREE.Float32BufferAttribute(p,3))
   geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2))
   geo.setIndex(indices)
   geo.computeVertexNormals()
   return add(geo,mat)
 }
 shell([[-2.26,0],[-2.26,.83],[-2.24,.91],[-2.18,.96],[-1.89,1],[1.56,1],[1.59,.98],[1.59,0]],red)
 shell([[1.58,.99],[1.61,.99]],dark)
 shell([[1.60,0],[1.60,1],[1.63,1.015],[1.93,1.015],[1.97,1.005],[1.97,0]],red)
 shell([[1.966,0],[1.966,1.012],[2.22,1.012],[2.27,.98],[2.32,.89],[2.36,.74],[2.39,.52],[2.4,0]],plastic(0xe5e4e0,.24))
 shell([[1.95,1.018],[1.978,1.018]],plastic(0xc2bdbc))
 shell([[-1.59,1.009,.82],[1.27,1.009,.245]],new THREE.MeshStandardMaterial({map,roughness:.47}),1.435)
 const knob=add(new THREE.CylinderGeometry(.235,.235,.34,64),red)
 knob.position.set(0,-1.94,.38)
 for(let n=0;n<32;n++){
   const a=n*Math.PI/16
   const rib=add(new THREE.BoxGeometry(.017,.31,.018),red)
   rib.position.set(.235*Math.sin(a),-1.94,.38+.235*Math.cos(a))
   rib.rotation.y=a
 }
 return group
}
const original=document.querySelector('#original'), flat=document.querySelector('#flat'), volume=document.querySelector('#volume')
let reset=()=>{},stopSpin=()=>{}
function mode(use3D){
 use3D=use3D&&!volume.disabled
 original.hidden=use3D
 photo.hidden=!use3D
 document.querySelector('.hint').hidden=!use3D
 flat.setAttribute('aria-pressed',String(!use3D))
 volume.setAttribute('aria-pressed',String(use3D))
 if(use3D)reset();else stopSpin()
}
flat.onclick=()=>mode(false)
volume.onclick=()=>mode(true)
try{
const scene=new THREE.Scene(), camera=new THREE.PerspectiveCamera(30,1,.1,80)
const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true})
scene.add(new THREE.HemisphereLight(0xfffafa,0xffe2dd,1.65))
for(const [x,y,z,p] of [[-4,6,5,2],[4,3,-3,3],[3,0,5,.6]]){
 const light=new THREE.DirectionalLight(0xffffff,p)
 light.position.set(x,y,z);scene.add(light)
}
const previews=[]
const models=buttons.map((b,i)=>{
 const tex=new THREE.TextureLoader().load(b.textContent.toLowerCase()+'.jpg',refresh)
 tex.colorSpace=THREE.SRGBColorSpace
 tex.anisotropy=4
 const m=makeStick(i,tex);scene.add(m);return m
})
function paint(el,i,yaw,pitch){
 const w=el.clientWidth,h=el.clientHeight
 if(!w||!h)return
 const scale=Math.min(2,devicePixelRatio)
 const W=Math.round(w*scale),H=Math.round(h*scale)
 if(el.width!==W||el.height!==H){el.width=W;el.height=H}
 if(renderer.domElement.width!==W||renderer.domElement.height!==H)renderer.setSize(W,H,false)
 camera.aspect=w/h
 camera.position.z=Math.max(10.6,5/camera.aspect)
 camera.updateProjectionMatrix()
 models.forEach((m,j)=>m.visible=j===i)
 models[i].rotation.set(pitch,yaw,0,'XYZ')
 renderer.render(scene,camera)
 const ctx=el.getContext('2d')
 ctx.clearRect(0,0,W,H);ctx.drawImage(renderer.domElement,0,0)
}
let yaw=0,pitch=0,frame
function show(){paint(photo,index,yaw,pitch)}
function refresh(){previews.forEach((el,i)=>paint(el,i,-.32,.14));show()}
stopSpin=()=>cancelAnimationFrame(frame)
reset=function(){
 cancelAnimationFrame(frame)
 yaw=-.38;pitch=.14;show()
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const begin=performance.now()
 function spin(t){
   yaw=-.38+.35*Math.sin((t-begin)/1500)
   show();frame=requestAnimationFrame(spin)
 }
 frame=requestAnimationFrame(spin)
}
photo.onpointerdown=e=>{
 cancelAnimationFrame(frame)
 start=[e.clientX,e.clientY,yaw,pitch];photo.setPointerCapture(e.pointerId)
}
photo.onpointermove=e=>{
 if(!start)return
 yaw=start[2]+(e.clientX-start[0])*.016
 pitch=start[3]+(e.clientY-start[1])*.012
 show()
}
photo.onlostpointercapture=photo.onpointerup=photo.onpointercancel=()=>start=null
photo.ondblclick=reset
photo.onkeydown=e=>{
 if(e.key==='Home')return reset()
 if(!e.key.startsWith('Arrow'))return
 cancelAnimationFrame(frame);e.preventDefault()
 yaw+=.2*((e.key==='ArrowRight')-(e.key==='ArrowLeft'))
 pitch+=.2*((e.key==='ArrowDown')-(e.key==='ArrowUp'));show()
}
window.addEventListener('resize',refresh)
 }catch(error){volume.disabled=true;volume.title='Для 3D нужен WebGL';console.warn(error)}
selectItem(0)
products.forEach((product,i)=>{
 const card=document.createElement('section')
 const name=buttons[i].textContent
 card.innerHTML='<a class="shot" href="#top"><img class="pack" src="'+name.toLowerCase()+'.jpg" alt="Old Spice '+name+'"></a><h3>'+name+'</h3><p>'+product[4]+'</p><a href="#top">Рассмотреть в 3D ↗</a>'
 if(volume.disabled)card.lastElementChild.textContent='Рассмотреть фото ↗'
 card.querySelectorAll('a').forEach(a=>a.onclick=()=>{selectItem(i);mode(!a.classList.contains("shot"))})
 document.querySelector('.cards').append(card)
})