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
 photo.src=nameField.textContent.toLowerCase()+'.jpg'
 photo.alt='Old Spice '+nameField.textContent+', 85 г'
 document.querySelector('#source').href=sources[index]
}
buttons.forEach((el,i)=>el.onclick=()=>selectItem(i))
photo.onpointerdown=e=>{start=e.clientX;photo.setPointerCapture(e.pointerId)}
photo.onpointerup=e=>{
 if(start!==null && Math.abs(e.clientX-start)>35) selectItem(index+(e.clientX<start?1:-1))
 start=null
}
photo.onpointercancel=()=>start=null
photo.onkeydown=e=>{
 if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();selectItem(index+(e.key==='ArrowLeft'?-1:1))}
}
selectItem(0)
products.forEach((product,i)=>{
 const card=document.createElement('section')
 const name=buttons[i].textContent
 card.innerHTML='<a href="#top"><img alt="Old Spice '+name+'" src="'+name.toLowerCase()+'.jpg"></a><h3>'+name+'</h3><p>'+product[4]+'</p><a href="#top">Рассмотреть упаковку ↗</a>'
 card.querySelectorAll('a').forEach(a=>a.onclick=()=>selectItem(i))
 document.querySelector('.cards').append(card)
})
