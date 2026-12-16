const $=id=>document.getElementById(id), paths={
menu:'M2 5h20M2 12h20M2 19h20',search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6',heart:'M12 21L3 12C-3 5 6-1 12 6C18-1 27 5 21 12Z',bag:'M4 7h16l1 15H3ZM8 9V6a4 4 0 0 1 8 0v3',arrow:'M2 12h20m-7-7 7 7-7 7',left:'M15 4l-8 8 8 8',right:'M9 4l8 8-8 8',close:'M4 4l16 16M4 20L20 4',plus:'M4 12h16M12 4v16'}
const icon=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[k]+'"/></svg>'
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon))
const items=[
['Yeşil Şerit Detaylı',2490,1,3],['Desenli İndigo',2190,3,2],['Baskılı Bebe Mavisi',2390,5,3],['File Detaylı Siyah',2590,7,3],['Çiçek Desenli Denim',2490,9,3]
].map(([name,price,img,n],id)=>({id,name:name+(n===3?' Üçlü':' İkili')+' Takım',price,img,n}))
const money=n=>n.toLocaleString('tr-TR')+' TL',drawer=$('drawer'),types=['Tümü','İkili Takımlar','Üçlü Takımlar']
let page=0,filter=0,cart={},likes=[]
try{[cart,likes]=JSON.parse(localStorage.gulcanV1)}catch{}
function save(){
 $('count').textContent=Object.values(cart).reduce((a,b)=>a+b,0)
 try{localStorage.gulcanV1=JSON.stringify([cart,likes])}catch{}
}
function slide(d){
 page=(page+3+d)%3
 const [a,b,h,i]=[[0,1,'Yeni Sezon','Takımları'],[2,4,'Mavinin','Tonları'],[3,0,'Üçlü','Takımlar']][page]
 $('headline').innerHTML=h+' <br><i>'+i+'</i>'
 $('num').textContent='0'+(page+1)
 document.querySelector('progress').value=page+1
 $('discover').onclick=()=>filterBy(page===2?types[2]:types[0])
 ;[a,b].forEach((id,j)=>{
 let el=$(j?'second':'first'),p=items[id]
 el.innerHTML='<img src="'+p.img+'.webp" alt="'+p.name+'"><span class="plus">'+icon('plus')+'</span>'
 el.onclick=()=>detail(id)
 })
}
function filterBy(t){
 drawer.close();filter=types.indexOf(t)
 $('filters').innerHTML=types.map((s,j)=>`<button class="${filter===j?'active':''}" onclick="filterBy(types[${j}])">${s}</button>`).join('')
 $('grid').innerHTML=items.filter(p=>!filter||p.n===filter+1).map(({id,img,name,price})=>`
 <article><button class="product" onclick="detail(${id})" onmouseenter="this.firstChild.src='${img-1}.webp'" onmouseleave="this.firstChild.src='${img}.webp'"><img loading="lazy" src="${img}.webp" alt="${name}"><span class="tag">Yeni</span><strong>${name}</strong>${money(price)}</button>
 <button class="heart ${likes.includes(id)?'liked':''}" aria-label="Favori" aria-pressed="${likes.includes(id)}" onclick="like(${id})">${icon('heart')}</button></article>`).join('')
}
function like(id){likes=likes.includes(id)?likes.filter(x=>x!==id):likes.concat(id);save();filterBy(types[filter])}
function panel(name,html){
 $('title').textContent=name;$('content').innerHTML=html
 if(!drawer.open)drawer.showModal()
 drawer.scrollTop=0
}
drawer.onclick=e=>{if(e.clientX<drawer.getBoundingClientRect().left&&e.target===drawer)drawer.close()}
function categories(){panel('Takımlar',types.map((t,i)=>`<a href="#koleksiyon" onclick="filterBy(types[${i}])">${t}</a>`).join(''))}
function contact(){panel('Sivas Mağazası','<p>Beden ve ürün bilgisi için mağazamızla iletişime geçebilirsiniz.</p><a class="cta" href="https://wa.me/905353650307" target="_blank" rel="noopener">WhatsApp · 0535 365 03 07 ↗</a><a href="https://www.instagram.com/gulcanbuyukbedensivas/" target="_blank" rel="noopener">@gulcanbuyukbedensivas ↗</a>')}
function about(){panel('Hikâyemiz','<p>Gülcan Giyim’in hikâyesi Sivas İstasyon Caddesi’nde, Mevlüd ve Makbule Binici’nin açtığı aile mağazasında başladı.</p><p>O günlerde çocuk giyimine de yer veriyorduk. Müşterilerimizin kendi bedenlerinde istedikleri modeli bulmakta zorlandıklarını görünce bütün mağazayı büyük beden kadın giyimine ayırdık.</p><button class="cta" onclick="contact()">Mağazaya ulaşın</button>')}
function list(arr){return arr.map(p=>`<button class="line" onclick="detail(${p.id})"><img src="${p.img}.webp" alt=""><span>${p.name}<br>${money(p.price)}</span></button>`).join('')}
function favorites(){panel('Favorilerim',list(items.filter(p=>likes.includes(p.id)))||'Beğendiğiniz takımları kalp simgesiyle buraya ekleyebilirsiniz.')}
function searchBox(){
 panel('Ürün ara','<input type="search" aria-label="Ürün ara" placeholder="Takım veya renk ara…"><div id="results">'+list(items)+'</div>')
 const input=drawer.querySelector('input');input.focus()
 input.oninput=()=>{$('results').innerHTML=list(items.filter(p=>p.name.toLocaleLowerCase('tr').includes(input.value.trim().toLocaleLowerCase('tr'))))||'Ürün bulunamadı.'}
}
function detail(id){
 const p=items[id]
 panel('Ürün Detayı',`<div class="gallery">${[p.img,p.img-1].map(n=>`<button onclick="this.classList.toggle('zoom')"><img src="${n}.webp" alt="${p.name}"></button>`).join('')}</div>
 <strong>${p.name}</strong>${money(p.price)}<p>Beden seçin</p>
 <div class="sizes">${[44,46,48,50,52,54].map(n=>`<button onclick="drawer.querySelectorAll('.sizes button').forEach(b=>b.classList.toggle('active',b===this));$('add').textContent='Sepete Ekle'">${n}</button>`).join('')}</div>
 <button id="add" class="cta" onclick="addItem(${id})">Sepete Ekle</button>
 <small>Demo · Fiyat ve bedenler örnektir.</small>
 <a target="_blank" rel="noopener" href="https://wa.me/905353650307?text=${encodeURIComponent('Merhaba, '+p.name+' için beden bilgisi alabilir miyim?')}">WhatsApp’tan sor ↗</a>`)
}
function addItem(id){
 const size=drawer.querySelector('.sizes .active')
 if(!size){$('add').textContent='Lütfen beden seçin';return}
 change(id+'-'+size.textContent,1)
}
function change(key,d){cart[key]=(cart[key]||0)+d;if(cart[key]<=0)delete cart[key];save();basket()}
function basket(){
 let total=0,rows=Object.entries(cart).map(([key,q])=>{
 const [id,size]=key.split('-'),p=items[id];total+=p.price*q
 return `<div class="line"><img src="${p.img}.webp" alt=""><div>${p.name}<br>Beden ${size} · ${money(p.price*q)}<br><button aria-label="Azalt" onclick="change('${key}',-1)">−</button>${q}<button aria-label="Artır" onclick="change('${key}',1)">+</button><button class="remove" onclick="change('${key}',-${q})">Kaldır</button></div></div>`
 }).join('')
 panel('Sepetim',(rows?rows+`<strong>Toplam · ${money(total)}</strong><button class="cta" onclick="checkout()">Siparişi İncele</button><small>Demo · Ödeme alınmaz.</small>`:'Sepetiniz boş.')+'<a href="#koleksiyon" onclick="drawer.close()">Alışverişe devam et →</a>')
}
function checkout(){basket();$('title').textContent='Sipariş Özeti';drawer.querySelectorAll('.line button').forEach(b=>b.remove());drawer.querySelector('.cta').outerHTML='<p>Demo burada sona eriyor. Sipariş oluşturulmadı ve ödeme alınmadı.</p><button class="cta" onclick="basket()">Sepete dön</button>'}
save();slide(0);filterBy(types[0])
