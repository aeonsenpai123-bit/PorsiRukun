const $=s=>document.querySelector(s),modal=$('dialog'),paths={
bag:'M4 7h16l1 14H3L4 7ZM8 9V6a4 4 0 0 1 8 0v3',
pin:'M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
calendar:'M3 5h18v16H3zM3 10h18M8 3v4m8-4v4M7 15h2m3 0h2',
arrow:'M3 12h18m-7-7 7 7-7 7',search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
filter:'M3 7h3m4 0h11M3 17h11m4 0h3M10 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0m8 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
heart:'M12 21 3 12C-2 5 7 0 12 7c5-7 14-2 9 5Z'}
const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`
document.querySelectorAll('i').forEach(e=>e.innerHTML=icon(e.dataset.icon))
const cats=['Semua','Nasi kotak','Kudapan','Tumpeng','Minuman']
const data=[
['Nasi Bakar Ayam','Dapur Daun Jeruk','03',1,20000,10,120,2,'Nasi bakar daun pisang, ayam panggang, timun, dan sambal tomat.'],
['Kotak Jajan Pasar','Kue Sore','05',2,15000,15,150,1,'Pastel sayur, kue lapis, dadar gulung, dan lemper ayam.'],
['Tumpeng Mini Kuning','Pawon Kemuning','02',3,30000,10,80,3,'Nasi kuning, ayam goreng, telur dadar, urap, dan sambal.'],
['Es Teh Jeruk','Segar Satu Gang','04',4,5000,10,200,1,'Teh dingin dengan irisan jeruk segar dalam gelas 300 ml.'],
['Nasi Rendang Balado','Dapur Pucuk Cabai','06',1,27000,20,100,2,'Nasi putih, rendang sapi, sayur singkong, dan sambal hijau.'],
['Risoles Ragout','Rumah Remah','01',2,9000,10,90,1,'Dua risoles isi ragout ayam dan wortel dengan cabai rawit.']
].map(([name,shop,rw,cat,price,min,max,days,desc],id)=>({name,shop,rw,cat,price,min,max,days,desc,id}))
let state={n:40,b:1000000,date:'',cart:{},stars:[],set:false},cat=0,fav=false,fit=false
try{Object.assign(state,JSON.parse(localStorage.porsi1||'{}'))}catch{}
const money=n=>'Rp'+n.toLocaleString('id-ID'), qty=m=>state.cart[m.id]||0,items=()=>data.filter(qty),total=()=>items().reduce((s,m)=>s+m.price*qty(m),0)
const day=n=>new Date(Date.now()+7*3600000+n*86400000).toISOString().slice(0,10),late=m=>state.date&&state.date<day(m.days)
const dateText=()=>state.date?state.date.split('-').reverse().join('/'):'tanggal belum dipilih'
const balance=()=>state.b>=total()?'Sisa '+money(state.b-total()):'Kurang '+money(total()-state.b)
function matches(m){return state.n>=m.min&&state.n<=m.max&&!late(m)&&total()+(state.n-qty(m))*m.price<=state.b}
function render(){
try{localStorage.porsi1=JSON.stringify(state)}catch{}
$('#count').textContent=items().length
$('#fnum').textContent=state.stars.length||''
$('#title').textContent=fav?'Menu favorit':'Jelajahi menu'
$('#cats').innerHTML=cats.map((c,i)=>`<button class="pill ${cat===i?'active':''}" aria-pressed="${cat===i}" onclick="cat=${i};render()">${c}</button>`).join('')
$('#fit').classList.toggle('active',fit)
$('#fit').setAttribute('aria-pressed',fit)
$('#summary').innerHTML=state.set?`<button class=link onclick="settings()">${state.n} tamu · ${dateText()} · ${balance()} · Ubah acara</button>`:''
let q=$('#q').value.trim().toLowerCase()
$('#grid').innerHTML=data.filter(m=>(!fav||state.stars.includes(m.id))&&(!cat||m.cat===cat)&&(!fit||matches(m))&&[m.name,m.shop,m.desc,'RW '+m.rw,cats[m.cat]].join(' ').toLowerCase().includes(q)).map(m=>{
let i=m.id,on=state.stars.includes(i)
return `<article onclick="detail(${i})"><img src="${i}.webp" alt="${m.name}"><button class="heart ${on?'on':''}" aria-label="Favorit ${m.name}" aria-pressed="${on}" onclick="event.stopPropagation();star(${i})">${icon('heart')}</button><small>${m.shop} · RW ${m.rw} · Simulasi</small><h3><button>${m.name}</button></h3><span class=price>${money(m.price)}</span> / porsi<button class=add aria-label="Atur jumlah ${m.name}">${qty(m)||'+'}</button></article>`
}).join('')||`<div><p>${fav&&!state.stars.length?'Tekan ikon hati pada menu untuk menyimpannya.':'Belum ada menu yang cocok. Coba ubah kata kunci atau filter acara.'}</p><button class=primary onclick="resetAll()">Lihat semua menu</button></div>`
}
function star(i){state.stars=state.stars.includes(i)?state.stars.filter(x=>x!==i):[...state.stars,i];render()}
function resetAll(){cat=0;fit=fav=false;$('#q').value='';render()}
function jump(){modal.close();$('#menu').scrollIntoView({behavior:'smooth'})}
function favorites(){resetAll();fav=true;render();jump()}
function toggleFit(){if(!state.set)return settings(true);fit=!fit;render()}
function show(title,content){
modal.innerHTML=`<button class=close aria-label=Tutup onclick="modal.close()">×</button><h2 id=heading>${title}</h2>${content}`
if(!modal.open)modal.showModal()
modal.scrollTop=0;modal.querySelector('.close').focus()
}
function help(){show('Cara pakai','<p>1. Pilih Atur acara untuk mengisi jumlah tamu, dana, dan tanggal.</p><p>2. Aktifkan Sesuai acara untuk menemukan paket yang cukup bagi seluruh tamu dengan sisa dana dan waktu yang ada. Paket lama dengan nama sama akan diganti dalam hitungan.</p><p>3. Buka menu, tentukan porsi, lalu periksa Rencanaku. Salin draf untuk setiap dapur atau unduh rekap.</p><p>Semua data merupakan simulasi. Rencana tersimpan di peramban ini. Tidak ada pesanan yang dikirim.</p><button class=primary onclick="settings()">Atur acara</button>')}
function settings(filter=false,back=false){
show('Atur acara',`<form><label>Jumlah tamu<input name=n type=number required min=1 max=1000 value="${state.n}"></label><label>Anggaran total (Rp)<input name=b type=number min=1 max=999999999999 required value="${state.b}"></label><label>Tanggal acara (opsional)<input type=date name=date min="${day(0)}" value="${state.date}"></label><p>${items().length?'Jumlah porsi yang sudah dipilih tetap sama. ':''}Tanpa tanggal, waktu persiapan tidak diperiksa.</p><button class=primary>Simpan${filter?' dan saring menu':''}</button></form>`)
$('form').onsubmit=e=>{e.preventDefault();let d=new FormData(e.target);Object.assign(state,{n:+d.get('n'),b:+d.get('b'),date:d.get('date'),set:true});if(filter)fit=true;render();back?plan():jump()}
}
function detail(i){
let m=data[i]
show(m.name,`<img src="${i}.webp" alt=""><small>${m.shop} · RW ${m.rw} · Simulasi</small><p>${m.desc}</p><b>${money(m.price)} / porsi</b> · Siapkan ${m.days} hari sebelumnya
<form><label>Jumlah porsi (${m.min}–${m.max})<input id=num required type=number min=${m.min} max=${m.max} value=${qty(m)||Math.min(m.max,Math.max(m.min,state.n))}></label>
<div id=sub aria-live=polite></div><button class=primary>${qty(m)?'Perbarui jumlah':'Tambah ke rencana'}</button></form>`)
let input=$('#num')
input.oninput=()=>{let v=+input.value*m.price,r=state.b-total()+qty(m)*m.price-v
$('#sub').innerHTML=input.validity.valid?`Subtotal <b>${money(v)}</b><p>${state.n} tamu · ${r<0?'Kurang ':'Sisa '}${money(Math.abs(r))} dari ${money(state.b)}</p>${late(m)?'<p class=warn>Waktu persiapan terlalu singkat.</p>':''}`:'Periksa batas porsi.'}
input.oninput()
$('form').onsubmit=e=>{e.preventDefault();state.cart[i]=+input.value;state.set=true;render();plan()}
}
function removeItem(i){delete state.cart[i];render();plan()}
function plan(){
show('Rencanaku',`<button class=link onclick="settings(false,true)">${state.n} tamu · ${dateText()} · Ubah</button>
${items().map(m=>`<div class=line><b>${m.name}</b> · ${m.shop}<br>${qty(m)} × ${money(m.price)} = ${money(qty(m)*m.price)}${late(m)?'<div class=warn>Perlu '+m.days+' hari persiapan.</div>':''}<div class=bar><button class=link onclick="detail(${m.id})">Ubah porsi</button><button class=link onclick="draft(${m.id})">Draf pesan</button><button class=link onclick="removeItem(${m.id})">Hapus</button></div></div>`).join('')||'<p>Belum ada menu. Pilih paket untuk mulai menghitung biaya.</p>'}
<p>Anggaran ${money(state.b)}<br>Total ${money(total())}<br><b class="${total()>state.b?'warn':''}">${balance()}</b></p>
<small>Simulasi · Belum termasuk ongkir. Periksa jumlah porsi tiap menu. Tidak ada pesanan yang dikirim.</small>
${items().length?'<button class=primary onclick="download()">Unduh rincian (.txt)</button>':''}<button class=primary onclick="resetAll();jump()">Pilih menu lain</button>`)
}
function draft(i){let m=data[i]
show('Draf pesan','<p>Simulasi untuk '+m.shop+'. Sesuaikan sebelum dibagikan.</p><textarea aria-label="Isi pesan"></textarea><button class=primary id=copy>Salin pesan</button><button class=link onclick="plan()">Kembali ke rencana</button>')
let t=$('textarea')
t.value=`Halo, ${m.shop}! Apakah ${m.name} tersedia untuk ${qty(m)} porsi ${state.date?'pada '+dateText():'(tanggal menyusul)'} di Penggilingan? Estimasi saya ${money(qty(m)*m.price)}. Mohon konfirmasi harga, biaya antar, bahan pemicu alergi, dan batas pemesanan. Terima kasih.`
$('#copy').onclick=async e=>{try{await navigator.clipboard.writeText(t.value);e.target.textContent='Pesan disalin'}catch{t.select();e.target.textContent='Gunakan Salin pada teks terpilih'}}
}
function download(){
let lines=['PorsiRukun • Simulasi konsumsi di Penggilingan',state.n+' tamu · '+dateText(),'',...items().map(m=>m.name+' — '+m.shop+' RW '+m.rw+' | '+qty(m)+' × '+money(m.price)+' = '+money(qty(m)*m.price)+' | Persiapan '+m.days+' hari'+(late(m)?' (waktu kurang)':'')),'','Anggaran '+money(state.b),'Total '+money(total()),balance(),'Belum termasuk ongkir. Konfirmasikan harga dan jadwal.']
let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/plain;charset=utf-8'}));a.download='Rencana-PorsiRukun.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
$('#q').oninput=render
render()
