
const products=[
['WOLF','THORN','Яркий цитрус и сладкие ягоды. Для тех, кто оживает с заходом солнца.','#29b7d7','Сначала чувствуешь сочный апельсин. Следом появляется сладость, похожая на фруктовый мармелад. Самый игривый аромат в этой тройке.'],
['BEAR','GLOVE','Хруст зелёного яблока и прохлада леса.','#ffa32d','Свежая яблочная кислинка сочетается с мягкой пряностью. По настроению напоминает прогулку в прохладном лесу.'],
['CAP','TAIN','Морской бриз и тёплые древесные ноты.','#748bff','Прохладное морское начало постепенно уступает место сухому древесному аромату. Самый сдержанный из трёх.']]
const canvas=document.querySelector('canvas'),c=canvas.getContext('2d'),tex=document.createElement('canvas'),t=tex.getContext('2d'),buttons=[...document.querySelectorAll('nav button')]
tex.width=2048;tex.height=900
let index=0,angle=-.23,start=null
// Рисуем этикетку на вспомогательном холсте.
function label(){
let [a,b,,color]=products[index]
t.fillStyle='#ce0717';t.fillRect(0,0,2048,900)
function rect(x,y,w,h,col){t.fillStyle=col;t.fillRect(x,y,w,h)}
function lettering(s,y,font,col='#fff5dc'){t.fillStyle=col;t.font=font;t.textAlign='center';t.fillText(s,1024,y,540)}
rect(0,206,2048,8,'#660412');rect(0,215,2048,3,'#ff6550')
rect(0,836,2048,5,'#82000e')
rect(710,258,628,512,'#ffc566')
let g=t.createLinearGradient(0,265,0,760);g.addColorStop(0,'#080e2a');g.addColorStop(.49,'#112045');g.addColorStop(.79,color);g.addColorStop(1,'#070f24')
rect(710,265,628,498,g)
lettering('⚓',328,'54px serif','#ffcf79')
lettering('Old Spice',431,'italic bold 125px "Brush Script MT","Segoe Script",serif')
lettering(a+b,490,'bold 55px Arial','#ffda8b')
t.save();t.translate(1024,630)
t.fillStyle='#fff0ba';t.beginPath();t.arc(37,-18,94,0,7);t.fill()
for(let i=0;i<2;i++){t.fillStyle=i?'#081329':'#235074';t.beginPath();t.moveTo(-314,132);for(let j=-314;j<=314;j+=2)t.lineTo(j,45+i*34+25*Math.sin(j*.034+i)+8*Math.cos(j*.13));t.lineTo(314,132);t.fill()}
t.fillStyle='#080d20'
t.fill(new Path2D([
'M-135 130 L-93 50 -116 57 -74 0 -106 5 -46 -47 -58 -97 -13 -72 11 -65 74 -119 92 -111 75 -76 53 -57 85 -70 62 -38 23 -18 45 36 24 26 83 130Z',
'M-129 130 Q-120 35 -75 -12 Q-115 -69 -60 -62 Q-6 -90 51 -51 Q102 -75 80 -15 L98 130Z',
'M-140 38 L137 38 92 89 -87 89Z M-7 38 V-121 H0 V38 M9 -110 L100 27 H9Z M-17 -86 V25 H-106Z'][index]))
if(index===1){rect(-49,-7,18,7,color);rect(29,-7,18,7,color)}
t.restore()
lettering('DEODORANT   •   50 ml',737,'bold 23px Arial')
for(let x of [0,2048]){rect(x-218,320,436,415,'#980317');for(let j=0;j<19;j++)rect(x-175,358+j*12,350-j%4*23,4,'#ffa39a');rect(x-120,610,240,92,'white');for(let j=-110;j<110;j+=5)rect(x+j,617,1+Math.abs(j%4),76,'black')}
for(let j=0;j<37;j++)rect(909+j*6,844,4,44,'#8e0012')
}
// Project the curved surface as narrow textured strips, back faces culled.
function draw(){
c.clearRect(0,0,1000,1100);c.save();c.translate(500,508)
c.save();c.translate(0,467);c.scale(1,.095);let s=c.createRadialGradient(0,0,0,0,0,320);s.addColorStop(0,'#50000abb');s.addColorStop(1,'#60000000');c.fillStyle=s;c.fillRect(-320,-320,640,640);c.restore()
c.rotate(.22)
let A=Math.cos(angle),B=Math.sin(angle),r=Math.hypot(211*A,115*B),phase=Math.atan2(115*B,211*A)
c.beginPath();c.roundRect(-r,-450,2*r,900,[54,54,32,32]);c.clip()
for(let x=-Math.ceil(r);x<r;x++){
let u=Math.asin(Math.max(-1,Math.min(1,(x+.5)/r)))-phase
let tx=(3072+u*1024/Math.PI)%2048
c.drawImage(tex,tx,0,2,900,x,-450,1.2,900)}
function shade(horizontal,stops){let g=horizontal?c.createLinearGradient(-r,0,r,0):c.createLinearGradient(0,-450,0,450);for(let [p,col] of stops)g.addColorStop(p,col);c.fillStyle=g;c.fillRect(-r,-450,2*r,900)}
shade(true,[[0,'#400012cc'],[.055,'#ff968b66'],[.14,'#ffffff44'],[.23,'#ffffff09'],[.52,'#00000000'],[.85,'#31001677'],[.96,'#380012bb'],[1,'#ff827855']])
shade(false,[[0,'#fff6'],[.027,'#fff0'],[.21,'#30000011'],[.23,'#30000055'],[.24,'#fff3'],[.26,'#fff0'],[.91,'#0000'],[1,'#400012aa']]);c.restore()}

// Меняем аромат и возвращаем флакон в начальное положение.
function selectItem(n){index=n%3;let [a,b,d,,note]=products[index];document.getElementById('title').innerHTML=a+'<br>'+b;description.textContent=d;notes.textContent=note;nameField.textContent=buttons[index].textContent;count.textContent='0'+(index+1)+'   /   03';buttons.forEach((el,i)=>el.classList.toggle('active',index===i));angle=-.23;label();draw()}
buttons.forEach((el,i)=>el.onclick=()=>selectItem(i))
canvas.onpointerdown=e=>{start=e.clientX;canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{if(start===null)return;angle+=(e.clientX-start)*7/canvas.clientWidth;start=e.clientX;draw()}
canvas.onlostpointercapture=()=>start=null
canvas.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();angle+=e.key==='ArrowLeft'?-.18:.18;draw()}}
selectItem(0)


// Для каждой карточки сохраняем отдельный ракурс модели.
products.forEach((product, i) => {
  selectItem(i)
  const card = document.createElement('section')
  card.innerHTML = '<canvas width="600" height="660" aria-hidden="true"></canvas><h3></h3><p></p><a href="#top">Рассмотреть в 3D ↗</a>'
  const preview = card.querySelector('canvas')
  preview.getContext('2d').drawImage(canvas, 0, 0, 600, 660)
  card.querySelector('h3').textContent = buttons[i].textContent
  card.querySelector('p').textContent = product[4]
  const link = card.querySelector('a')
  link.onclick = () => selectItem(i)
  preview.onclick = () => link.click()
  document.querySelector('.cards').append(card)
})
selectItem(0)
