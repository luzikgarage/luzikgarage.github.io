const items=[...document.querySelectorAll('.shots a')], box=document.querySelector('#zoom');
const [prev,next,closeBtn]=box.querySelectorAll('button'), photo=box.querySelector('img');
let current=0;
function show(i){
 current=(i+items.length)%items.length;
 const item=items[current];
 photo.src=item.href;
 photo.alt=item.querySelector('img').alt;
 box.querySelector('span').textContent=(current+1)+' / '+items.length+'   '+photo.alt;
 if(!box.open)box.showModal();
}
items.forEach((item,i)=>item.onclick=e=>{if(e.ctrlKey||e.metaKey)return;e.preventDefault();show(i)});
prev.onclick=()=>show(current-1);
next.onclick=()=>show(current+1);
closeBtn.onclick=()=>box.close();
box.onkeydown=e=>{if(e.key==='ArrowLeft')prev.click();if(e.key==='ArrowRight')next.click()};
box.onclick=e=>{if(e.target===box)box.close()};
let x=0;
photo.ontouchstart=e=>x=e.touches[0].clientX;
photo.ontouchend=e=>{const d=x-e.changedTouches[0].clientX;if(Math.abs(d)>65)show(current+Math.sign(d))};
