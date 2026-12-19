const films = ["Dg2tXl-TI9b","Dg3GCBAgIja","Dg2_ykfT1qd","Dg5UL4fA1n7","DehgTR6MKmX","De675JSM3q_","De69JriM1Ky","Dg2tmLQz96q"]
const labels = ['Bordo ışıltı','Gümüş gri','Dokulu bej','Gece mavisi','Çiçekli hırka','Kırmızı nakış','Kahve tonları','Ekru dantel']
const order=[4,0,2,6,5,3,7,1]
const rail=$('filmstrip'), screenBox=$('cinema')
const play='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5l11 7-11 7Z"/></svg>'
rail.innerHTML=order.map((i,n)=>`<button class="clip" onclick="watchFilm(${n})" aria-label="${labels[i]} videosunu izle"><img src="reel${i}.jpg" loading="lazy" alt=""><span class="clipPlay">${play}</span><span class="clipTitle">${labels[i]}</span></button>`).join('')
function shiftReels(dir){
 const end=rail.scrollWidth-rail.clientWidth
 const step=rail.children[1].offsetLeft-rail.children[0].offsetLeft
 rail.scrollTo({left:dir>0&&rail.scrollLeft>=end-2?0:dir<0&&rail.scrollLeft<2?end:rail.scrollLeft+dir*step,behavior:'smooth'})
}
let playing=0
function watchFilm(n){
 playing=(n+order.length)%order.length
 const i=order[playing],code=films[i],link='https://www.instagram.com/reel/'+code+'/'
 const question=encodeURIComponent('Merhaba, bu videodaki ürünün fiyatını ve mevcut bedenlerini öğrenebilir miyim? '+link)
 screenBox.innerHTML=`<div class="filmHead"><button aria-label="Önceki video" onclick="watchFilm(playing-1)">${icon('left')}</button><span>${playing+1} / ${order.length}</span><button aria-label="Sonraki video" onclick="watchFilm(playing+1)">${icon('right')}</button><button style="margin-left:auto" aria-label="Kapat" onclick="screenBox.close()">${icon('close')}</button></div>
 <div class="filmBody"><div class="reelPlayer"><img src="reel${i}.jpg" alt=""><a class="waiting" href="${link}" target="_blank" rel="noopener">Instagram’da aç ↗</a><iframe onload="this.parentElement.classList.add('ready')" title="${labels[i]} Instagram Reels" src="${link}embed/" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe></div>
 <div class="filmInfo"><div class="eyebrow">Gülcan Giyim</div><h2 id="filmTitle">${labels[i]}</h2><a class="igLink" href="${link}" target="_blank" rel="noopener">Instagram’da izle ↗</a>
 <a class="cta" target="_blank" rel="noopener" href="https://wa.me/905353650307?text=${question}">WhatsApp’tan Sor ${icon('arrow')}</a>
 <a class="collectionLink" href="#koleksiyon" onclick="screenBox.close();filterBy(types[0])">Yeni Gelenleri İncele →</a></div></div>`
 if(!screenBox.open)screenBox.showModal()
 screenBox.scrollTop=0
 screenBox.querySelector('[aria-label="Kapat"]').focus({preventScroll:true})
}
screenBox.onclose=()=>screenBox.replaceChildren()
screenBox.onkeydown=e=>{if(e.key==='ArrowRight')watchFilm(playing+1);if(e.key==='ArrowLeft')watchFilm(playing-1)}
screenBox.onclick=e=>{if(e.target!==screenBox)return;let b=screenBox.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)screenBox.close()}
