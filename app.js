const grid=document.getElementById('grid'),lb=document.getElementById('lb'),box=document.getElementById('lbbox'),lt=document.getElementById('lbt');
function pics(parent,w){w.imgs.forEach(s=>{const i=document.createElement('img');i.src=s;i.alt=w.title;parent.appendChild(i)})}
WORKS.forEach(w=>{
  const c=document.createElement('div');c.className='card';
  const m=document.createElement('div');m.className=w.imgs.length>1?'strip':'single';pics(m,w);
  const t=document.createElement('div');t.className='meta';
  const b=document.createElement('b');b.textContent=w.title;
  const s=document.createElement('span');s.textContent=w.tag;t.append(b,s);c.append(m,t);
  c.onclick=()=>{box.replaceChildren();pics(box,w);box.className=w.imgs.length>1?'multi':'';
    lt.textContent=w.title+' \u2014 '+w.desc;lb.style.display='block'};
  grid.appendChild(c);
});
lb.onclick=()=>lb.style.display='none';
document.addEventListener('keydown',e=>{if(e.key==='Escape')lb.style.display='none'});
