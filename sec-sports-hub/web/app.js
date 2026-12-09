const EVENTS=["Cricket","100mts Race","200mts Race","400mts Race","800mts Race","1500mts Race","Volleyball","Football","Basketball"];
let selected="100mts Race";
const $=s=>document.querySelector(s);
function show(id){document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active',p.id===id));if(id==='page3')$('#eventField').value=selected;}
const list=$('#events');
EVENTS.forEach(e=>{const d=document.createElement('div');d.className='item'+(e===selected?' selected':'');d.textContent=e;
  d.onclick=()=>{selected=e;list.querySelectorAll('.item').forEach(x=>x.classList.toggle('selected',x===d));};list.appendChild(d);});
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.go)));
$('#form').addEventListener('submit',ev=>{ev.preventDefault();$('#thanksText').textContent='You are registered for '+selected+'.';$('#thanks').classList.add('show');});
$('#home').onclick=()=>{$('#thanks').classList.remove('show');$('#form').reset();$('#form [name=college]').value='Saveetha Engineering College';show('page1');};
