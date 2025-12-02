function doSuggest(){
  const q = document.getElementById('q').value.toLowerCase();
  if(!q) return alert('Try: gaming phone under 20k');
  if(q.includes('gaming')) alert('Suggested: Poco X6 Pro, iQOO Neo 7, Redmi Note 13 Pro+');
  else if(q.includes('camera')) alert('Suggested: Pixel series, Samsung A55, Vivo V29');
  else if(q.includes('laptop')) alert('Suggested: Acer Aspire 7, HP Victus, Asus VivoBook');
  else alert('Try keywords like: gaming, camera, laptop, under 20k');
}

function compare(){
  const a = document.getElementById('c1').value.trim();
  const b = document.getElementById('c2').value.trim();
  if(!a||!b){ alert('Enter both models'); return; }
  document.getElementById('compare-result').innerText = `Comparing ${a} vs ${b} — full compare coming.`;
}

window.addEventListener('DOMContentLoaded', ()=>{
  const demo = [
    {name:'Poco X6 Pro', type:'mobile', specs:{ram:'8GB',storage:'128GB'}, price:'17999'},
    {name:'iQOO Neo 7', type:'mobile', specs:{ram:'8GB',storage:'256GB'}, price:'20999'},
    {name:'Acer Aspire 7', type:'laptop', specs:{cpu:'Ryzen 5',ram:'8GB',storage:'512GB'}, price:'47999'},
  ];
  const mg = document.getElementById('mobile-grid'); const lg = document.getElementById('laptop-grid');
  demo.forEach(p=>{
    const el = document.createElement('div'); el.className='card';
    el.innerHTML = `<h3>${p.name}</h3><p>${JSON.stringify(p.specs)}</p><p>Price: ₹${p.price}</p>`;
    p.type==='mobile'? mg.appendChild(el): lg.appendChild(el);
  });
});
