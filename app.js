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
 angle=0;draw(photo,index,angle)
 photo.setAttribute('aria-label','Old Spice '+nameField.textContent+'. Для вращения используйте стрелки, для сброса Home.')
 document.querySelector('#source').href=sources[index]
}
buttons.forEach((el,i)=>el.onclick=()=>selectItem(i))
// Orthographic projection of an elliptical stick. Solve the visible surface
// for each screen column and map its local x to the official front image.
const faces=buttons.map(button=>{
 const image=new Image()
 image.src=button.textContent.toLowerCase()+'.jpg'
 image.onload=()=>{draw(photo,index,angle); previews.forEach((el,i)=>draw(el,i,0))}
 return image
})
const previews=[]
let angle=0
function draw(el,i,a){
 const image=faces[i]
 if(!image.naturalWidth)return
 const ctx=el.getContext('2d'),s=Math.sin(a),c=Math.cos(a),depth=.54
 const r=Math.hypot(c,depth*s),w=205*r,k=image.naturalWidth/500
 ctx.clearRect(0,0,500,1000)
 for(let x=Math.ceil(-w);x<w;x++){
   const u=x/w,v=Math.sqrt(Math.max(0,1-u*u))
   const X=(c*u-depth*s*v)/r,Z=(depth*s*u+c*v)/r
   const nx=X*c+Z*s/depth,nz=Z*c/depth-X*s
   const normal=nx/Math.hypot(nx,nz)
   const top=32+66*(1-v),end=963-34*(1-v)
   const left=x+250
   ctx.fillStyle=i===2?'#af2425':'#da1519'
   ctx.fillRect(left,top,1,end-top)
   ctx.fillStyle=i===2?'#d9dad9':'#eeeeed'
   ctx.fillRect(left,top,1,180-top)
   ctx.fillStyle='#730a15'
   ctx.fillRect(left,180,1,4)
   if(Z>0){
     const sx=(250+X*99)*k
     const y=18+30*(1-Math.sqrt(Math.max(0,1-X*X)))
     ctx.globalAlpha=Math.min(1,Z*5)
     ctx.drawImage(image,sx-0.5,y*k,1,(480-y)*k,left,top,1,end-top)
     ctx.globalAlpha=1
   }
   ctx.fillStyle='rgba(38,0,10,'+Math.min(.65,.48*(1-v)+.15*Math.max(0,normal))+')'
   ctx.fillRect(left,top,1,end-top)
   ctx.fillStyle='rgba(255,255,255,'+(.19*Math.exp(-80*(normal+.57)**2)+.10*Math.exp(-120*(normal-.87)**2))+')'
   ctx.fillRect(left,top,1,end-top)
 }
}
photo.onpointerdown=e=>{
 start=e.clientX;photo.setPointerCapture(e.pointerId)
}
photo.onpointermove=e=>{
 if(start===null)return
 angle+=(e.clientX-start)*Math.PI*2/photo.clientWidth
 start=e.clientX;draw(photo,index,angle)
}
photo.onlostpointercapture=photo.onpointercancel=photo.onpointerup=()=>start=null
photo.onkeydown=e=>{
 if(['ArrowLeft','ArrowRight','Home'].includes(e.key)){
   e.preventDefault()
   angle=e.key==='Home'?0:angle+(e.key==='ArrowLeft'?-1:1)*Math.PI/12
   draw(photo,index,angle)
 }
}
photo.ondblclick=()=>{angle=0;draw(photo,index,angle)}
selectItem(0)
products.forEach((product,i)=>{
 const card=document.createElement('section')
 const name=buttons[i].textContent
 card.innerHTML='<a href="#top"><canvas width="500" height="1000" aria-label="Old Spice '+name+'"></canvas></a><h3>'+name+'</h3><p>'+product[4]+'</p><a href="#top">Рассмотреть в 3D ↗</a>'
 previews.push(card.querySelector('canvas'))
 card.querySelectorAll('a').forEach(a=>a.onclick=()=>selectItem(i))
 document.querySelector('.cards').append(card)
})