
const COA=`1.1.01.01|Kas Tunai bendahara|Debit
1.1.01.02|Kas di Bank BRI|Debit
1.1.01.03|Kas di Bank Jatim|Debit
1.1.01.04|Kas di Pospay|Debit
1.1.01.05|Kas di Unit cafe|Debit
1.1.01.06|Kas di Unit Wisata|Debit
1.1.01.07|Kas di Unit Warung|Debit
1.1.01.08|Kas di Unit Mbalong Resto|Debit
1.1.01.09|Kas di Unit lainnya|Debit
1.1.01.98|Kas Kecil (Petty Cash)|Debit
1.1.02.01|Deposito <= 3 bulan|Debit
1.1.02.99|Setara Kas Lainnya|Debit
1.1.03.01|Piutang Usaha|Debit
1.1.03.02|Piutang kepada Pegawai|Debit
1.1.03.03|Piutang Desa|Debit
1.1.03.99|Piutang Lainnya|Debit
1.1.04.01|Penyisihan Piutang Usaha Tak Tertagih|Kredit
1.1.04.02|Penyisihan Piutang kepada Pegawai Tak Tertagih|Kredit
1.1.04.03|Penyisihan Piutang Desa Tak tertagih|Kredit
1.1.04.99|Penyisihan Piutang Lainnya Tak Tertagih|Kredit
1.1.05.01|Persediaan Barang Dagangan Toko|Debit
1.1.05.02|Persediaan Materai dan Map|Debit
1.1.05.03|Persediaan Bahan Baku|Debit
1.1.05.04|Persediaan Barang Dalam Proses|Debit
1.1.05.05|Persediaan Barang Jadi|Debit
1.1.05.06|Persediaan Barang Dagangan Warung|Debit
1.1.06.01|Alat Tulis Kantor (ATK)|Debit
1.1.06.02|Perlengkapan lainnya|Debit
1.1.07.01|Sewa Dibayar Dimuka|Debit
1.1.07.02|Asuransi Dibayar Dimuka|Debit
1.1.07.03|PPh 25|Debit
1.1.07.04|PPN Masukan|Debit
1.1.98.99|Aset Lancar Lainnya|Debit
1.1.99.01|RK Unit PPOB dan Internet Desa|Debit
1.1.99.02|RK Unit Perdagangan|Debit
1.1.99.03|RK Unit Wisata|Debit
1.1.99.04|RK Unit Warung Kuliner|Debit
1.1.99.05|RK Unit Mbalong Resto|Debit
1.1.99.06|RK Unit Pengelolaan Sampah|Debit
1.1.99.07|RK Unit Lainnya|Debit
1.2.01.01|Deposito > 3 bulan|Debit
1.2.01.99|Investasi Lainnya|Debit
1.3.01.01|Tanah|Debit
1.3.02.01|Kendaraan|Debit
1.3.03.01|Peralatan dan Meubelair|Debit
1.3.03.02|Peralatan lainnya|Debit
1.3.04.01|Mesin|Debit
1.3.05.01|Gedung dan Bangunan|Debit
1.3.06.01|Konstruksi Dalam Pengerjaan|Debit
1.3.07.01|Akumulasi Penyusutan Kendaraan|Kredit
1.3.07.02|Akumulasi Penyusutan Peralatan dan Meubelair|Kredit
1.3.07.03|Akumulasi Penyusutan Mesin|Kredit
1.3.07.04|Akumulasi Penyusutan Gedung dan Bangunan|Kredit
1.3.99.99|Aset Tetap Lainnya|Debit
1.4.01.01|Software|Debit
1.4.01.02|Patent|Debit
1.4.01.03|Trademark|Debit
1.4.02.01|Amortisasi Aset tak berwujud|Kredit
1.9.01.01|Aset Lain-lain|Debit
1.9.01.02|Akumulasi Penyusutan Aset Lain-lain|Kredit
2.1.01.01|Utang Usaha|Kredit
2.1.02.01|PPN Keluaran|Kredit
2.1.02.02|PPh 21|Kredit
2.1.02.03|PPh 23|Kredit
2.1.02.04|PPh 29|Kredit
2.1.03.01|Utang Gaji dan Tunjangan|Kredit
2.1.03.02|Utang Gaji/Upah Karyawan|Kredit
2.1.04.01|Utang Listrik|Kredit
2.1.04.02|Utang Telepon/Internet|Kredit
2.1.04.93|Utang Utilitas Lainnya|Kredit
2.1.05.01|Utang kepada Pihak Ketiga Jk. Pendek|Kredit
2.1.05.99|Utang kepada Pihak Ketiga Jk. Pendek Lainnya|Kredit
2.1.09.99|Utang Jangka Pendek Lainnya|Kredit
2.2.01.01|Utang Ke Bank|Kredit
2.2.01.02|Utang Bunga|Kredit
2.2.02.01|Utang kepada Pihak Ketiga Jk. Panjang|Kredit
2.2.02.02|Utang kepada Pihak Ketiga Jk. Panjang Lainnya|Kredit
2.2.02.99|Titipan PADes Mbalong Kawuk|Kredit
2.2.99.99|Utang Jangka Panjang Lainnya|Kredit
3.1.01.01|Penyertaan Modal Desa|Kredit
3.1.01.02|Penyertaan Modal Desa A|Kredit
3.1.01.03|Penyertaan Modal Desa B|Kredit
3.1.01.04|Penyertaan Modal Desa C|Kredit
3.1.02.01|Penyertaan Modal Masyarakat|Kredit
3.1.02.02|Penyertaan Modal Masyarakat Desa A|Kredit
3.1.02.03|Penyertaan Modal Masyarakat Desa B|Kredit
3.1.02.04|Penyertaan Modal Masyarakat Desa C|Kredit
3.1.03.01|Pemupukan Modal BUM Desa|Kredit
3.2.01.01|Bagi Hasil Penyertaan Modal Desa|Debit
3.2.01.02|Bagi Hasil Penyertaan Modal Desa A|Debit
3.2.01.03|Bagi Hasil Penyertaan Modal Desa B|Debit
3.2.01.04|Bagi Hasil Penyertaan Modal Desa C|Debit
3.2.02.01|Bagi Hasil Penyertaan Modal Masyarakat|Debit
3.2.02.02|Bagi Hasil Penyertaan Modal Masyarakat Desa A|Debit
3.2.02.03|Bagi Hasil Penyertaan Modal Masyarakat Desa B|Debit
3.2.02.04|Bagi Hasil Penyertaan Modal Masyarakat Desa C|Debit
3.2.03.01|Dana Penasehat|Kredit
3.2.03.02|Dana Pengawas|Kredit
3.2.03.03|Dana Pengelola Operasional|Kredit
3.2.03.04|Dana untuk Kepala Unit|Kredit
3.2.03.05|Dana Cadangan Resiko|Kredit
3.2.03.06|Dana Pendidikan dan Pelatihan|Kredit
3.2.03.07|Dana Sosial BUM Desa|Kredit
3.2.03.08|Dana lain-lain|Kredit
3.3.01.01|Saldo Laba Tidak Dicadangkan|Kredit
3.3.02.01|Saldo Laba Dicadangkan untuk Pembelian Aset Tetap|Kredit
3.3.02.02|Saldo Laba Dicadangkan untuk Pembayaran Utang Jangka Panjang|Kredit
3.3.02.03|Saldo Laba Dicadangkan untuk Pembayaran SHU|Kredit
3.4.01.01|Modal Donasi/Sumbangan/Hadiah|Kredit
3.8.01.01|RK Pusat|Kredit
3.9.01.01|Ikhtisar Laba Rugi|Kredit
4.1.01.01|Pendapatan Fee café kanoman|Kredit
4.1.01.02|Pendapatan Hasil Penjualan Sapi|Kredit
4.1.01.03|Pendapatan Fee|Kredit
4.1.01.04|Pendapatan Fee|Kredit
4.1.01.05|Pendapatan|Kredit
4.1.02.01|Pendapatan Parkir wisata|Kredit
4.1.02.02|Pendapatan Event|Kredit
4.1.02.03|Pendapatan dari Sponsorship|Kredit
4.1.02.04|Pendapatan Beanbag, Parkir dan Event lainnya|Kredit
4.1.03.01|Pendapatan Pengelolaan Sampah|Kredit
4.1.04.01|Pendapatan Sewa Tempat Event dan Outbound|Kredit
4.1.04.02|Pendapatan Sewa Tempat untuk Toko/Kios|Kredit
4.1.04.03|Pendapatan Sewa Gedung (Room Meeting)|Kredit
4.1.04.04|Pendapatan Sewa Peralatan dan Soundsystem|Kredit
4.1.04.05|Pendapatan Sewa Alat Prasmanan|Kredit
4.1.04.99|Pendapatan Sewa Lainnya|Kredit
4.1.05.01|Pendapatan Bagi Hasil Wahana|Kredit
4.1.05.02|Pendapatan Rental Skuter|Kredit
4.1.05.99|Pendapatan Wahana lainnya|Kredit
4.1.06.01|Pendapatan Transportasi|Kredit
4.1.07.01|Pendapatan Paket Studi/Wisata|Kredit
4.1.07.02|Pendapatan Paket Magang|Kredit
4.1.07.03|Pendapatan Paket Studi/Wisata lainnya|Kredit
4.1.08.01|Pendapatan Simpan Pinjam|Kredit
4.1.09.01|Pendapatan Pelatihan|Kredit
4.1.10.01|Pendapatan Homestay|Kredit
4.1.11.01|Pendapatan Komisi|Kredit
4.2.01.01|Pendapatan Penjualan Barang Dagangan Toko|Kredit
4.2.01.02|Pendapatan Penjualan Pakaian/Kaos/Jaket|Kredit
4.2.01.03|Pendapatan Penjualan Hasil Kerajinan/Suvenir|Kredit
4.2.01.04|Pendapatan Penjualan Snack UMKM|Kredit
4.2.01.05|Pendapatan Penjualan Merchandise|Kredit
4.2.01.06|Pendapatan Penjualan Materai dan Map|Kredit
4.2.01.99|Diskon Penjualan Barang Dagangan|Debit
4.3.01.01|Pendapatan Penjualan Kopi Pendopo|Kredit
4.3.01.02|Pendapatan Penjualan Ngopi Santai|Kredit
4.3.01.03|Pendapatan Penjualan Angkringan Lumbung|Kredit
4.3.01.04|Pendapatan Katering dan Mbalong Resto|Kredit
4.3.01.04|Diskon Penjualan Warung Kuliner dan Resto|Debit
5.1.01.01|Harga Pokok Penjualan Barang Dagangan|Debit
5.2.01.01|Harga Pokok Penjualan Barang Jadi|Debit
5.3.01.01|Harga Pokok Produksi|Debit
6.1.01.01|Beban Gaji dan Tunjangan Bag. Adum dan PO|Debit
6.1.01.02|Beban Honor Lembur Bag. Adum dan PO|Debit
6.1.01.03|Beban Honor Admin BUM Desa|Debit
6.1.01.04|Beban Honor Penasehat|Debit
6.1.01.05|Beban Honor Pengawas|Debit
6.1.01.06|Beban Honor Narasumber|Debit
6.1.01.07|Beban Insentif (Bonus) Bag. Adum dan PO|Debit
6.1.01.08|Beban Komisi Bag. Adum dan PO|Debit
6.1.01.09|Beban Seragam Pegawai Bag. Adum dan PO|Debit
6.1.01.10|Beban Penguatan SDM|Debit
6.1.01.99|Beban Pegawai Bag. Adum Lainnya|Debit
6.1.02.01|Beban Alat Tulis Kantor (ATK)|Debit
6.1.02.02|Beban Foto Copy dan Bendel|Debit
6.1.02.03|Beban Konsumsi Rapat|Debit
6.1.02.04|Beban Cetak dan Dekorasi|Debit
6.1.02.99|Beban Perlengkapan Lainnya|Debit
6.1.03.01|Beban Pemeliharaan dan Perbaikan Peralatan Kantor|Debit
6.1.03.99|Beban Pemeliharaan dan Perbaikan kantor lainnya|Debit
6.1.04.01|Beban Listrik Wisata|Debit
6.1.04.02|Beban Listrik Resto dan Meeting room|Debit
6.1.04.03|Beban Telepon/Internet|Debit
6.1.04.99|Beban Utilitas Lainnya|Debit
6.1.05.01|Beban Sewa Lokasi Wahana|Debit
6.1.05.02|Beban Sewa Warung Kuliner|Debit
6.1.05.03|Beban Sewa|Debit
6.1.05.04|Beban Asuransi|Debit
6.1.05.05|Beban Asuransi Ketenagakerjaan Karyawan|Debit
6.1.05.06|Beban Sewa dan Asuransi Lainnya|Debit
6.1.06.01|Beban Kebersihan|Debit
6.1.06.02|Beban Keamanan|Debit
6.1.06.03|Beban Gaji Bagian Kebersihan dan Keamanan|Debit
6.1.06.99|Beban Gaji Kebersihan dan Keamanan lainnya|Debit
6.1.07.01|Beban Penyisihan Piutang Tak Tertagih|Debit
6.1.07.02|Beban Penyusutan Kendaraan|Debit
6.1.07.03|Beban Penyusutan Peralatan dan Meubelair|Debit
6.1.07.04|Beban Penyusutan Mesin|Debit
6.1.07.05|Beban Penyusutan Gedung dan Bangunan|Debit
6.1.07.06|Beban Amortisasi Aset tak berwujud|Debit
6.1.99.01|Beban Parkir|Debit
6.1.99.02|Beban Audit|Debit
6.1.99.03|Beban Perjalanan Dinas|Debit
6.1.99.04|Beban Transportasi|Debit
6.1.99.05|Beban Jamuan Tamu|Debit
6.1.99.06|Beban Laundry Seragam|Debit
6.1.99.07|Beban Pendamping/Konsultan|Debit
6.1.99.99|Beban Administrasi dan Umum Lainnya|Debit
6.2.01.01|Beban Gaji/Upah Bag. Operasional Unit Wisata|Debit
6.2.01.02|Beban Uang Makan Bag. Operasional|Debit
6.2.01.03|Beban Upah Tenaga Freelance|Debit
6.2.01.04|Beban Upah Tukang/Perawatan|Debit
6.2.01.05|Beban Gaji/Upah Bag. Kasir Toko|Debit
6.2.01.06|Beban Gaji/Upah Bag. Kasir Resto|Debit
6.2.01.07|Beban Gaji/Upah Unit Ngopi Santai|Debit
6.2.01.08|Beban Gaji/Upah Tim Parkir|Debit
6.2.01.09|Beban Gaji/Upah Mbalong Resto|Debit
6.2.01.99|Beban Pegawai Bag. Operasional Lainnya|Debit
6.2.02.01|Beban Pemeliharaan dan Perawatan Wahana|Debit
6.2.02.02|Beban Perbaikan dan Renovasi Unit|Debit
6.2.02.03|Beban Perawatan dan Perbaikan kawasan Wisata|Debit
6.2.02.04|Beban Perawatan dan Perbaikan lainnya|Debit
6.2.03.01|Beban Tim SAR|Debit
6.2.03.02|Beban P3K|Debit
6.2.99.01|Beban Komunikasi|Debit
6.2.99.02|Beban Sewa Lokasi|Debit
6.2.99.03|Beban Pakan Dan Vitamin Ternak|Debit
6.2.99.99|Beban Operasional Lainnya|Debit
6.3.01.01|Beban Gaji/Upah Bag. Pemasaran|Debit
6.3.01.02|Beban Insentif (Bonus) Bag. Pemasaran|Debit
6.3.01.03|Beban Seragam Pegawai Bag. Pemasaran|Debit
6.3.02.01|Beban Iklan|Debit
6.3.02.02|Beban Promosi wartawan|Debit
6.3.02.03|Beban Dana Sosial|Debit
6.3.02.04|Beban Promosi Lainnya|Debit
6.3.03.01|Beban Belanja Kopi Pendopo|Debit
6.3.03.02|Beban Belanja Ngopi Santai|Debit
6.3.03.03|Beban Belanja Mbalong Resto|Debit
6.3.03.04|Beban Bagi Hasil Kopi Pendopo|Debit
6.3.03.05|Beban Warung lainnya|Debit
6.3.99.99|Beban Pemasaran Lainnya|Debit
7.1.01.01|Pendapatan Bunga Bank|Kredit
7.1.01.02|Pendapatan Fee Bank Lainnya|Kredit
7.1.02.01|Pendapatan Dividen|Kredit
7.1.03.01|Pendapatan Denda|Kredit
7.1.04.01|Pendapatan Iklan|Kredit
7.1.05.01|Keuntungan Penjualan Aset Tetap|Kredit
7.1.06.01|Pendapatan Bantuan/Sumbangan/Hibah|Kredit
7.1.06.02|Pendapatan dari Hadiah Lomba|Kredit
7.1.99.99|Pendapatan Lain-lain lainnya|Kredit
7.2.01.01|Beban Administrasi Bank|Debit
7.2.02.01|Beban Bunga|Debit
7.2.03.01|Beban Denda|Debit
7.2.04.01|Kerugian Penjualan Aset Tetap|Debit
7.2.05.01|Beban Kerugian Barang Dagangan Rusak|Debit
7.2.99.99|Beban Lain-lain lainnya|Debit
7.3.01.01|Beban Pajak Air Permukaan|Debit
7.3.01.02|Beban Pajak Bunga Bank|Debit
7.3.01.03|Beban Pajak Daerah|Debit
7.3.01.04|Beban Pajak Hiburan|Debit
7.3.01.05|Beban Pajak Reklame|Debit
7.3.01.06|Beban PPh 21|Debit
7.3.01.07|Beban PPh 23|Debit
7.3.01.08|Beban PPh 25|Debit
7.3.01.09|Beban PPh 29|Debit
7.3.01.10|Beban PPh Final|Debit
7.3.01.99|Beban Pajak Lainnya|Debit`.split('\n').map(l=>{const[k,n,s]=l.split('|');return{k,n,s}}),AC={};COA.forEach(a=>AC[a.k]=a);const BASE=COA.slice();const applyCoa=xa=>{COA.length=0;COA.push(...BASE,...(xa||[]).filter(x=>!BASE.some(b=>b.k==x.k)));Object.keys(AC).forEach(k=>delete AC[k]);COA.forEach(a=>AC[a.k]=a)};
const e=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),R=n=>new Intl.NumberFormat('id-ID').format(Math.round(n||0)),N=v=>Number(String(v||0).replace(/\./g,'').replace(',','.'))||0;
const fa=p=>(COA.find(a=>a.k.startsWith(p))||COA[0]).k,lb=k=>AC[k]?k+' '+AC[k].n:'',td=()=>new Date().toISOString().slice(0,10);
const J=(t,b,ket,ls)=>({id:Math.random().toString(36).slice(2),tgl:t,b,ket,v:0,ls:ls.map(([a,g,d,k,p,q])=>({a,g,d,k,p:p||'',q:q||0}))});
let S=null,YEARS=[],YR='',tm;
const api=async(m,u,b)=>{const r=await fetch(u,{method:m,headers:{'Content-Type':'application/json','Accept':'application/json','X-CSRF-TOKEN':document.querySelector('meta[name=csrf-token]').content},body:b?JSON.stringify(b):undefined});if(r.status==401||r.status==419){location='/login';throw new Error('sesi berakhir')}if(!r.ok)throw new Error(r.status);return r.status==204?null:r.json()};
const save=()=>{clearTimeout(tm);tm=setTimeout(()=>api('PUT','/api/state/'+S.year,S).catch(x=>toast('Gagal menyimpan ke server: '+x.message)),150)};
const norm=s=>{s.tb=s.tb||[];s.yc=s.yc||'';s.keg=s.keg||[];s.j=s.j||[];s.prop=s.prop||[];s.sur=s.sur||[];s.cnt=s.cnt||{};s.xa=s.xa||[];applyCoa(s.xa);s.prop.forEach(p=>{p.id=p.id||Math.random().toString(36).slice(2);p.st=p.st||'draft'});s.shu=s.shu||[{n:'Pendapatan Asli Desa (PADes)',p:30},{n:'Cadangan Modal',p:20},{n:'Pengembangan Usaha',p:20},{n:'Dana Sosial',p:10},{n:'Bonus Pengurus dan Karyawan',p:20}];s.calk=Object.assign({umum:'',kebijakan:KB,lain:''},s.calk||{});s.p=Object.assign({nama:'',desa:'',kab:'',alamat:'',dir:'',kode:'BUMDes',idb:'',kontak:''},s.p||{});return s};
const ui={tab:'h',f:{tgl:td(),jenis:'IN',lap:'lr',surj:'SK',bb:'',bg:'',kg:'U1',qt:td(),qj:'out',qk:lb(fa('1.1.01.')),ps:lb('3.1.01.01'),m:''},d:[{a:'',g:'',d:'',k:''},{a:'',g:'',d:'',k:''}],rab:[{u:'',v:1,s:'paket',h:0}],view:null};
const rows=()=>S.j.filter(j=>!j.v).flatMap(j=>j.ls.map(l=>({...l,tgl:j.tgl,b:j.b,ket:j.ket,jid:j.id,c:j.c})));
const net=(r)=>r.reduce((s,x)=>s+N(x.d)-N(x.k),0),by=p=>net(rows().filter(x=>x.a.startsWith(p)));
const tb=(h,r,ft)=>`<div class=w><table><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${r.map(x=>`<tr>${x.map(c=>`<td class="${/^-?[\d.]+$/.test(c)&&c!==''?'r':''}">${c}</td>`).join('')}</tr>`).join('')}${ft||''}</table></div>`;
const I=(n,ph='',t='text')=>`<input data-f=${n} type=${t} placeholder="${ph}" value="${e(ui.f[n])}">`,SEL=(n,o,re)=>`<select data-f=${n} ${re?'data-re=1':''}>${o.map(([v,t])=>`<option value="${e(v)}" ${ui.f[n]==v?'selected':''}>${e(t)}</option>`).join('')}</select>`;
const head=(t,nk)=>`<div class="g np"><h2 style="flex:1">${t}</h2><button class=p data-act=print>🖨 Cetak</button></div>${nk?'':`<div class=kop style="border:0">${kopDoc()}</div><h2 class=kop style="border:0">${t}</h2>`}`;
const kegSel=n=>SEL(n,[['','— unit/program —'],...S.keg.map(k=>[k.id,(k.t=='unit'?'Unit: ':'Program: ')+k.n])]),kn=id=>(S.keg.find(k=>k.id==id)||{n:''}).n;
const dlf=()=>`<datalist id=ak>${COA.map(a=>`<option value="${e(a.k+' '+a.n)}">`).join('')}</datalist>`;
const ttd=t=>`<table style="border:0;margin-top:24px"><tr><td style="border:0;text-align:center;width:50%"></td><td style="border:0;text-align:center">${e(S.p.kab)}, ${new Date(t||td()).toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'})}<br>Direktur BUMDesa<br><br><br><br><u>${e(S.p.dir)}</u></td></tr></table>`;
function ledger(f,title){let s=0;const r=rows().filter(f).sort((a,b)=>a.tgl<b.tgl?-1:1);return tb(['Tanggal','Bukti','Keterangan','Akun','Kegiatan','Debit','Kredit','Saldo'],r.map(x=>{s+=N(x.d)-N(x.k);return[x.tgl,e(x.b),e(x.ket),e(x.a),e(kn(x.g)),R(x.d),R(x.k),R(s)]}))}
function vJ(){const D=ui.d.reduce((s,x)=>s+N(x.d),0),K=ui.d.reduce((s,x)=>s+N(x.k),0);
return head('Jurnal Umum')+`<div class="c np"><h3>Input transaksi (sekali input → masuk buku besar umum &amp; kegiatan)</h3><div class=g>${I('tgl','','date')}${SEL('jenis',[['IN','Kas Masuk'],['OUT','Kas Keluar'],['MEMO','Memorial'],['UWA','Saldo Awal']])}${I('ket','Keterangan transaksi')}</div>
<div class=w><table><tr><th>Akun</th><th>Kegiatan</th><th>Debit</th><th>Kredit</th><th>Pihak/Barang</th><th>Qty</th></tr>${ui.d.map((l,i)=>`<tr><td><input list=ak data-l=${i}:a value="${e(l.a)}" placeholder="ketik kode/nama akun" style="width:260px"></td><td><select data-l=${i}:g>${[['','—'],...S.keg.filter(k=>k.st!='berhenti').map(k=>[k.id,(k.t=='unit'?'Unit: ':'Program: ')+k.n])].map(([v,t])=>`<option value="${v}" ${l.g==v?'selected':''}>${e(t)}</option>`).join('')}</select></td><td><input data-l=${i}:d value="${e(l.d)}" size=12></td><td><input data-l=${i}:k value="${e(l.k)}" size=12></td><td><input data-l=${i}:p value="${e(l.p)}" placeholder="opsional" size=14></td><td><input data-l=${i}:q value="${e(l.q)}" size=4></td></tr>`).join('')}</table></div>
<div class=g><button data-act=addl>+ Baris</button><span id=bal class="${D==K&&D>0?'ok':'er'}">Debit ${R(D)} / Kredit ${R(K)} ${D==K&&D>0?'✓ balance':'✗ belum balance'}</span><button class=p data-act=savej>Simpan jurnal</button></div></div>`+tb(['Tgl','Bukti','Keterangan','Akun (D/K)','Jumlah',''],S.j.slice().reverse().map(j=>[j.tgl,e(j.b),e(j.ket)+(j.v?' <b class=er>[BATAL]</b>':''),j.ls.map(l=>e(l.a)+(N(l.d)?' D':' K')+(l.g?' ('+e(kn(l.g))+')':'')).join('<br>'),R(j.ls.reduce((s,l)=>s+N(l.d),0)),j.v?'':ui.cf==j.id?`<span class=np>Yakin? <button data-act=vy>Ya</button> <button data-act=vn>Tidak</button></span>`:`<button class=np data-act=void data-id=${j.id}>Batalkan</button>`]))}
function vB(){const a=ui.f.bb.split(' ')[0];return head('Buku Besar')+`<div class="g np"><input list=ak data-f=bb data-re=1 value="${e(ui.f.bb)}" placeholder="pilih akun" style="width:280px">${kegSel('bg').replace('data-f','data-re=1 data-f')}</div>`+(a&&AC[a]?`<h3>${e(lb(a))}</h3>`+ledger(x=>x.a==a&&(!ui.f.bg||x.g==ui.f.bg)):'<p class=mu>Pilih akun untuk melihat buku besar. Pilih kegiatan untuk memfilter; sumber datanya tetap satu jurnal yang sama.</p>')}
function vL(){const o=[['lr','Laba Rugi'],['nr','Neraca'],['lak','Arus Kas'],['lpe','Perubahan Ekuitas'],['calk','CALK'],['ns','Neraca Saldo']];let h='',ac=[1,2,3,4,5,6,7].flatMap(g=>pick(k=>k[0]==g,6)),L=-by('4')-by('5')-by('6')-by('7');
if(ui.f.lap=='ns')h=tb(['Kode','Akun','Debit','Kredit'],ac.map(k=>{const n=by(k);return[k,e(AC[k].n),n>0?R(n):'',n<0?R(-n):'']}));
if(ui.f.lap=='lr'){const mo=YR+'-'+String(ui.f.bln).padStart(2,'0'),P=rows().filter(x=>!x.c&&x.tgl.startsWith(YR)),M=P.filter(x=>x.tgl.startsWith(mo)),nt=(r,k)=>net(r.filter(x=>x.a.startsWith(k))),ak=[4,5,6,7].flatMap(g=>pick(k=>k[0]==g,6,new Set(P.map(x=>x.a)))),lm=-['4','5','6','7'].reduce((s,k)=>s+nt(M,k),0),ly=-['4','5','6','7'].reduce((s,k)=>s+nt(P,k),0),g=(t,p,sg)=>`<h3>${t}</h3>`+tb(['Akun',BLN[ui.f.bln-1]+' '+YR,'s.d. Desember '+YR],ak.filter(k=>k.startsWith(p)).map(k=>[e(lb(k)),R(sg*nt(M,k)),R(sg*nt(P,k))]),`<tr><th>Total ${t}</th><th class=r>${R(sg*nt(M,p))}</th><th class=r>${R(sg*nt(P,p))}</th></tr>`);h=g('Pendapatan','4',-1)+g('Harga Pokok','5',1)+g('Beban Usaha','6',1)+g('Beban Lain','7',1)+`<h3>Laba (Rugi) Bersih — ${BLN[ui.f.bln-1]}: ${R(lm)} | s.d. Desember: ${R(ly)}</h3>`}
if(ui.f.lap=='nr'){const g=(t,p,sg)=>`<h3>${t}: ${R(sg*by(p))}</h3>`+tb(['Akun','Jumlah'],ac.filter(k=>k.startsWith(p)).map(k=>[e(lb(k)),R(sg*by(k))]));h=g('ASET','1',1)+g('KEWAJIBAN','2',-1)+g('EKUITAS','3',-1)+`<p>Laba berjalan: ${R(L)}</p><h3 class="${Math.abs(by('1')+by('2')+by('3')+L)<1?'ok':'er'}">${Math.abs(by('1')+by('2')+by('3')+L)<1?'✓ Neraca balance':'✗ Tidak balance'}</h3>`}
if(ui.f.lap=='lak')h=hLAK();if(ui.f.lap=='lpe')h=hLPE();if(ui.f.lap=='calk')h=hCALK();return head(TT[ui.f.lap],ui.f.lap=='calk')+`<div class="g np">${o.map(([v,t])=>`<button class="chip ${ui.f.lap==v?'on':''}" data-act=lap data-v=${v}>${t}</button>`).join('')}${ui.f.lap=='lr'?SEL('bln',BLN.map((b,i)=>[String(i+1),b]),1):''}</div>`+`<p class=kop>${SUB()}</p>`+h+(ui.f.lap=='ns'||ui.f.lap=='calk'?'':ttd())}
function vK(){const k=S.keg.find(x=>x.id==ui.f.kg),r=rows().filter(x=>x.g==ui.f.kg),re=net(r.filter(x=>/^[567]/.test(x.a))),pd=-net(r.filter(x=>x.a[0]=='4'));
return head('Kegiatan &amp; Buku Besar Kegiatan')+`<div class="g np">${SEL('kg',S.keg.map(k=>[k.id,k.n]),1)}<input data-f=nk placeholder="Kegiatan baru"><input data-f=na placeholder="Anggaran" size=10><button data-act=addk>+ Kegiatan</button></div>`+(k?`<div class=c><b>${e(k.n)}</b> — Anggaran ${R(k.a)} | Realisasi biaya ${R(re)} (${k.a?Math.round(re/k.a*100):0}%) | Pendapatan ${R(pd)} | Laba kegiatan ${R(pd-re)}</div>`+ledger(x=>x.g==k.id):'')}
const rab=()=>ui.rab.reduce((s,x)=>s+N(x.v)*N(x.h),0);
function vP(){const T=rab(),cur=S.prop.find(p=>p.id==ui.pid);return head('Proposal &amp; RAB',1)+`<div class="c np"><p class=mu>${cur?(cur.st=='terbit'?'Proposal ini sudah diterbitkan (hanya bisa dilihat dan dicetak).':'Sedang mengedit draft tersimpan.'):'Proposal baru (belum disimpan).'}</p><div class=g>${I('pj','Judul proposal')}${I('pw','Waktu pelaksanaan')}${I('pt','Tempat')}</div><p class=mu>Latar belakang</p>${rte('f.pl',ui.f.pl)}<p class=mu>Tujuan</p>${rte('f.pu',ui.f.pu)}
<h3>Rencana Anggaran Biaya</h3><div class=w><table>${ui.rab.map((x,i)=>`<tr><td><input data-r=${i}:u value="${e(x.u)}" placeholder="Uraian"></td><td><input data-r=${i}:v value="${e(x.v)}" size=4></td><td><input data-r=${i}:s value="${e(x.s)}" size=7></td><td><input data-r=${i}:h value="${e(x.h)}" size=12></td><td class=r>${R(N(x.v)*N(x.h))}</td></tr>`).join('')}</table></div><div class=g><button data-act=addr>+ Baris RAB</button><button class=p data-act=savep>Simpan draft</button><button data-act=pnew>Proposal baru</button><span class=mu>Sumber dana:</span><input list=ak data-f=ps value="${e(ui.f.ps)}" style="width:230px"><span class=mu>Masuk ke kas:</span><input list=ak data-f=qk value="${e(ui.f.qk)}" style="width:210px"><button class=p data-act=mkk>Terbitkan sebagai Program</button></div></div>
<div class=doc>${kopDoc()}<div style="text-align:center"><b>PROPOSAL KEGIATAN</b><br><b>${e(ui.f.pj||'(judul)')}</b></div><p><b>A. Pendahuluan</b></p><div>${rh(ui.f.pl)}</div><p><b>B. Tujuan</b></p><div>${rh(ui.f.pu)}</div><p><b>C. Waktu &amp; Tempat</b><br>${e(ui.f.pw||'-')}, ${e(ui.f.pt||'-')}</p><p><b>D. Rencana Anggaran Biaya</b></p>${tb(['No','Uraian','Vol','Satuan','Harga','Jumlah'],ui.rab.map((x,i)=>[i+1,e(x.u),e(x.v),e(x.s),R(N(x.h)),R(N(x.v)*N(x.h))]),`<tr><th colspan=5>TOTAL</th><th class=r>${R(T)}</th></tr>`)}<p>Demikian proposal ini kami ajukan atas nama ${e(S.p.nama)}.</p>${ttd()}</div>`+(S.prop.length?'<h3 class=np>Draft dan proposal tersimpan</h3><div class=np>'+tb(['Judul','Total RAB','Status','',''],S.prop.slice().reverse().map(p=>[e(p.f.pj||'(tanpa judul)'),R(p.t),p.st=='terbit'?'<b class=ok>Diterbitkan</b>':'Draft',`<button data-act=lp data-id=${p.id}>Buka</button>`,p.st=='terbit'?'':ui.pcf==p.id?'<span>Yakin hapus? <button data-act=pdy>Ya</button> <button data-act=pdn>Tidak</button></span>':`<button data-act=pdel data-id=${p.id}>Hapus draft</button>`]))+'</div>':'')}
const TPL={SK:'Dengan hormat,\n\nSehubungan dengan kegiatan BUMDes, bersama ini kami sampaikan hal sebagai berikut:\n\n',SU:'Dengan hormat,\n\nKami mengundang Bapak/Ibu pada:\nHari/Tanggal : \nWaktu : \nTempat : \nAcara : \n\nDemikian undangan ini kami sampaikan.',ST:'Yang bertanda tangan di bawah ini memberi tugas kepada:\nNama : \nJabatan : \nUntuk : \n\nDemikian surat tugas ini dibuat untuk dilaksanakan.',SKet:'Yang bertanda tangan di bawah ini menerangkan bahwa:\nNama : \nAlamat : \n\nDemikian surat keterangan ini dibuat untuk dipergunakan seperlunya.',SP:'Dengan hormat,\n\nKami mengajukan permohonan berupa:\n\n'};
TPL.MOU='<p style="text-align:center"><b>Pasal 1<br>Maksud dan Tujuan</b></p><p>Nota kesepahaman ini dimaksudkan sebagai dasar kerja sama antara PARA PIHAK dalam rangka ................................</p><p style="text-align:center"><b>Pasal 2<br>Ruang Lingkup</b></p><p>Ruang lingkup kerja sama meliputi: ................................</p><p style="text-align:center"><b>Pasal 3<br>Hak dan Kewajiban</b></p><p>1. PIHAK PERTAMA berhak dan berkewajiban ................................<br>2. PIHAK KEDUA berhak dan berkewajiban ................................</p><p style="text-align:center"><b>Pasal 4<br>Jangka Waktu</b></p><p>Nota kesepahaman ini berlaku selama ... (...) tahun sejak ditandatangani dan dapat diperpanjang atas kesepakatan PARA PIHAK.</p><p style="text-align:center"><b>Pasal 5<br>Pembiayaan</b></p><p>Segala biaya yang timbul dari pelaksanaan kerja sama ini ditanggung oleh ................................</p><p style="text-align:center"><b>Pasal 6<br>Penyelesaian Perselisihan</b></p><p>Apabila terjadi perselisihan, PARA PIHAK menyelesaikannya secara musyawarah untuk mufakat.</p><p style="text-align:center"><b>Pasal 7<br>Penutup</b></p><p>Hal-hal yang belum diatur dalam nota kesepahaman ini akan dibicarakan kemudian oleh PARA PIHAK dan dituangkan dalam addendum.</p>';Object.keys(TPL).forEach(k=>TPL[k]=TPL[k].replace(/\n/g,'<br>'));const RM=['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'],nxt=(j,t)=>{const y=t.slice(0,4);return String((S.cnt[j+y]||0)+1).padStart(3,'0')+'/'+S.p.kode+'/'+j+'/'+RM[+t.slice(5,7)-1]+'/'+y};
const dtf=t=>new Date(t).toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'}),hari=t=>new Date(t).toLocaleDateString('id-ID',{weekday:'long'});
const san=h=>{const t=document.createElement('template');t.innerHTML=h;t.content.querySelectorAll('script,style,iframe,object,embed,link,meta,form,base').forEach(n=>n.remove());t.content.querySelectorAll('*').forEach(n=>[...n.attributes].forEach(a=>{if(/^on/i.test(a.name)||/javascript:/i.test(a.value))n.removeAttribute(a.name)}));return t.innerHTML},rh=x=>/<[a-z][\s\S]*>/i.test(x||'')?san(x):e(x||'-').replace(/\n/g,'<br>');
const FONTS=['Times New Roman','Arial','Calibri','Cambria','Tahoma','Verdana','Georgia','Courier New'],SIZES=[8,9,10,11,12,14,16,18,20,24,28,36];
function rte(key,val){const v=/<[a-z][\s\S]*>/i.test(val||'')?san(val):e(val||'').replace(/\n/g,'<br>'),B=(c,l,t)=>`<button type=button data-act=rc data-c=${c} title="${t}">${l}</button>`;
return `<div class="rte np"><div class=tb><select data-rf=1><option value="">Font</option>${FONTS.map(f=>`<option>${f}</option>`).join('')}</select><select data-rs=1><option value="">Ukuran</option>${SIZES.map(s=>`<option>${s}</option>`).join('')}</select>${B('bold','<b>B</b>','Tebal')}${B('italic','<i>I</i>','Miring')}${B('underline','<u>U</u>','Garis bawah')}<input type=color data-rcol=1 value="#000000" title="Warna teks">${B('justifyLeft','⬅','Rata kiri')}${B('justifyCenter','↔','Tengah')}${B('justifyRight','➡','Rata kanan')}${B('justifyFull','☰','Rata kanan-kiri')}${B('insertUnorderedList','• Poin','Daftar poin')}${B('insertOrderedList','1. Nomor','Daftar nomor')}${B('outdent','⇤','Kurangi indent')}${B('indent','⇥','Tambah indent')}${B('undo','↶','Batalkan')}${B('redo','↷','Ulangi')}${B('removeFormat','✕ Format','Hapus format')}</div><div class=ed contenteditable=true data-rt="${key}">${v}</div></div>`}
function setRT(key,val){const[a,b]=key.split('.');if(a=='f')ui.f[b]=val;else if(a=='calk'){S.calk[b]=val;save()}}
function rcmd(el,c,v){if(!v&&(c=='fontName'||c=='size'||c=='foreColor'))return;const ed=el.closest('.rte').querySelector('.ed');ed.focus();if(ui.rg){const s=getSelection();s.removeAllRanges();s.addRange(ui.rg)}try{document.execCommand('styleWithCSS',false,false);document.execCommand(c=='size'?'fontSize':c,false,c=='size'?'7':v)}catch(x){}if(c=='size')ed.querySelectorAll('font[size="7"]').forEach(f=>{const s=document.createElement('span');s.style.fontSize=v+'pt';s.innerHTML=f.innerHTML;f.replaceWith(s)});setRT(ed.dataset.rt,san(ed.innerHTML))}
function sdoc(s){const m=s.m||{};
if(s.j=='MOU')return `<div class=doc>${kopDoc()}<div style="text-align:center"><b>NOTA KESEPAHAMAN (MEMORANDUM OF UNDERSTANDING)</b><br>antara<br><b>${e(S.p.nama)}</b><br>dengan<br><b>${e(m.nm||'(nama mitra)')}</b><br>tentang<br><b>${e(m.jd||'(judul kerja sama)')}</b><br>Nomor: ${e(s.no)}</div><p>Pada hari ini, ${hari(s.t)}, tanggal ${dtf(s.t)}, bertempat di ${e(S.p.kab)}, kami yang bertanda tangan di bawah ini:</p><table style="border:0"><tr><td style="border:0;width:30px;vertical-align:top">1.</td><td style="border:0"><b>${e(S.p.dir||'(nama direktur)')}</b>, Direktur ${e(S.p.nama)}, beralamat di ${e(S.p.alamat)}, Desa ${e(S.p.desa)}, Kabupaten ${e(S.p.kab)}, bertindak untuk dan atas nama ${e(S.p.nama)}, selanjutnya disebut <b>PIHAK PERTAMA</b>.</td></tr><tr><td style="border:0;vertical-align:top">2.</td><td style="border:0"><b>${e(m.wk||'(nama wakil mitra)')}</b>, ${e(m.jb||'(jabatan)')} ${e(m.nm||'')}, beralamat di ${e(m.al||'(alamat mitra)')}, bertindak untuk dan atas nama ${e(m.nm||'mitra')}, selanjutnya disebut <b>PIHAK KEDUA</b>.</td></tr></table><p>PIHAK PERTAMA dan PIHAK KEDUA secara bersama-sama disebut PARA PIHAK, sepakat membuat nota kesepahaman dengan ketentuan sebagai berikut:</p><div>${rh(s.isi)}</div><p>Demikian nota kesepahaman ini dibuat dalam rangkap 2 (dua) bermaterai cukup, masing-masing mempunyai kekuatan hukum yang sama.</p><table style="border:0;margin-top:20px"><tr><td style="border:0;text-align:center;width:50%">PIHAK KEDUA<br>${e(m.nm||'')}<br>${e(m.jb||'')}<br><br><br><br><u>${e(m.wk||'')}</u></td><td style="border:0;text-align:center">PIHAK PERTAMA<br>${e(S.p.nama)}<br>Direktur<br><br><br><br><u>${e(S.p.dir)}</u></td></tr></table></div>`;
return `<div class=doc>${kopDoc()}<p>Nomor : ${e(s.no)}<br>Perihal : ${e(s.per||'-')}<br>Kepada Yth. : ${e(s.tuj||'-')}</p><div>${rh(s.isi)}</div>${ttd(s.t)}</div>`}
function vS(){const f=ui.f,j=f.surj,mu=j=='MOU',m={nm:f.mnm,wk:f.mwk,jb:f.mjb,al:f.mal,jd:f.mjd},cur=ui.view||{no:nxt(j,f.stg||td())+' (nomor final saat disimpan)',per:f.sper,tuj:f.stj,isi:f.sisi??TPL[j],j,m,t:f.stg||td()},q=(f.q||'').toLowerCase();
return head('Surat & Arsip',1)+(ui.view?`<div class="c np">Menampilkan surat <b>${e(ui.view.no)}</b>. <button data-act=newv>Tutup tampilan / buat surat baru</button></div>`:'')+`<div class="c np"><div class=g>${SEL('surj',[['SK','Surat Keluar'],['SU','Undangan'],['ST','Surat Tugas'],['SKet','Surat Keterangan'],['SP','Permohonan'],['MOU','MoU / Nota Kesepahaman']],1)}${I('stg','','date')}${mu?'':I('stj','Kepada Yth.')+I('sper','Perihal')}</div>${mu?`<div class=g>${I('mnm','Nama mitra / perusahaan')}${I('mwk','Nama wakil mitra')}${I('mjb','Jabatan wakil mitra')}${I('mal','Alamat mitra')}${I('mjd','Judul kerja sama')}</div>`:''}${rte('f.sisi',f.sisi??TPL[j])}<div class=g><button class=p data-act=saves>Simpan & beri nomor otomatis</button><button data-act=newv>Surat baru</button></div></div>`+sdoc(cur)+`<h3 class=np>Arsip surat</h3><div class="g np"><input data-f=q data-re=1 placeholder="cari nomor/perihal/tujuan" value="${e(f.q)}"></div><div class=np>`+tb(['Nomor','Tgl','Perihal / Mitra','Tujuan','Aksi'],S.sur.filter(s=>!q||(s.no+s.per+s.tuj+((s.m||{}).nm||'')).toLowerCase().includes(q)).reverse().map(s=>[e(s.no)+(s.v?' <b class=er>[BATAL]</b>':''),s.t,e(s.j=='MOU'?(s.m||{}).nm:s.per),e(s.tuj),`<button data-act=vs data-no="${e(s.no)}">Lihat</button> <button data-act=vp data-no="${e(s.no)}">Cetak</button>`+(s.v?'':` <button data-act=vo data-no="${e(s.no)}">Batalkan</button>`)]))+'</div>'}
const TT={lr:'Laporan Laba Rugi',nr:'Neraca',lak:'Laporan Arus Kas',lpe:'Laporan Perubahan Ekuitas',ns:'Neraca Saldo',calk:'Catatan atas Laporan Keuangan'},SUB=()=>({lr:'Bulan '+BLN[ui.f.bln-1]+' '+YR+' dan s.d. Desember '+YR,nr:'Per 31 Desember '+YR,lak:'Untuk tahun yang berakhir 31 Desember '+YR,lpe:'Untuk tahun yang berakhir 31 Desember '+YR,ns:'Per 31 Desember '+YR})[ui.f.lap]||'';
const pick=(pred,min,use)=>{const U=use||new Set(rows().map(x=>x.a)),all=COA.map(a=>a.k).filter(pred).sort(),hit=all.filter(k=>U.has(k));return hit.length>=min?hit:[...hit,...all.filter(k=>!U.has(k)).slice(0,min-hit.length)].sort()};
const nid=p=>p+(1+Math.max(0,...S.keg.map(k=>+String(k.id).slice(1)||0))),gnx=g=>String(1+Math.max(0,...COA.filter(a=>a.k.startsWith(g+'.')).map(a=>+a.k.slice(7)||0))).padStart(2,'0');
function ctl(k,u,s){const N_=u?'unit usaha':'program',tx=rows().some(x=>x.g==k.id),hp=tx?'':ui.xcf==k.id?`<span>Yakin hapus ${N_} ini? <button data-act=xdy>Ya</button> <button data-act=xdn>Tidak</button></span>`:`<button data-act=xdel data-id=${k.id}>Hapus ${N_}</button>`;
if(k.st=='berhenti')return `<div class="c np"><b class=er>Dihentikan</b> pada ${e(k.td)} — ${e(k.al)}${k.kt?' ('+e(k.kt)+')':''}.${s.ks?` Sisa dana/kas ${R(s.ks)} perlu dipindahkan atau dikembalikan lewat menu Jurnal.`:''}<div class=g><button data-act=react data-id=${k.id}>Aktifkan kembali</button>${hp}</div></div>`;
return `<div class="c np"><h3>Kelola ${N_}</h3>${u&&s.pd-s.bi<0?'<p class=er>⚠ Unit ini merugi pada tahun berjalan. Pertimbangkan keputusan BOD.</p>':''}<div class=g><select data-f=tal><option>Merugi terus-menerus</option><option>Keputusan BOD</option><option>Selesai / tujuan tercapai</option><option>Lainnya</option></select><input data-f=tkt placeholder="No./keterangan keputusan BOD" style="width:260px"><button data-act=term data-id=${k.id}>Hentikan (terminate)</button></div>${tx?'<p class=mu>Sudah ada transaksi, jadi tidak bisa dihapus. Gunakan Hentikan agar riwayatnya tetap tersimpan.</p>':hp}</div>`}
function vC(){const q=(ui.f.cq||'').toLowerCase(),gs=[...new Set(COA.map(a=>a.k.slice(0,6)))].sort(),g=(ui.f.cgn||'').trim()||ui.f.cg||gs[0],ex=COA.find(a=>a.k.startsWith(g+'.')),nm=ex?ex.s:/^[2-4]/.test(g)?'Kredit':'Debit';
return head('Daftar Akun (COA)')+`<div class="c np"><h3>Tambah akun baru</h3><p class=mu>Kode mengikuti pola template <b>X.X.XX.XX</b> (golongan.kelompok.sub-kelompok.nomor akun). Pilih sub-kelompok yang sudah ada; nomor urut berikutnya terisi otomatis.</p><div class=g>${SEL('cg',gs.map(x=>[x,x+' — contoh: '+COA.find(a=>a.k.startsWith(x+'.')).n]),1)}<input data-f=cgn placeholder="atau sub-kelompok baru (X.X.XX)" size=24><input data-f=cn placeholder="No. ${gnx(g)}" size=6></div><div class=g><input data-f=cname placeholder="Nama akun" style="width:280px">${SEL('cs',[['','Saldo normal otomatis ('+nm+')'],['Debit','Debit'],['Kredit','Kredit']])}<button class=p data-act=addc>Tambah akun</button></div><p>Kode berikutnya untuk sub-kelompok ${g}: <b>${g}.${gnx(g)}</b></p></div><div class="g np"><input data-f=cq data-re=1 placeholder="cari kode atau nama akun" value="${e(ui.f.cq)}" style="width:280px"><span class=mu>${COA.length} akun</span></div>`+tb(['Kode','Nama akun','Saldo normal','Saldo '+YR,'Asal',''],COA.filter(a=>!q||(a.k+' '+a.n).toLowerCase().includes(q)).map(a=>{const cu=S.xa.some(x=>x.k==a.k),n=A(a.k);return[a.k,e(a.n),a.s,R(a.s=='Debit'?n:-n),cu?'Tambahan':'Standar',cu&&!rows().some(x=>x.a==a.k)?`<button class=np data-act=cdel data-k=${a.k}>Hapus</button>`:'']}))}
const toast=m=>{ui.m=m;render()};
const stat=id=>{const r=rows().filter(x=>x.g==id);return{dn:-net(r.filter(x=>x.a[0]=='3')),pd:-net(r.filter(x=>x.a[0]=='4')),bi:net(r.filter(x=>/^[567]/.test(x.a))),ks:net(r.filter(x=>x.a.startsWith('1.1.01.')))}};
function vEnt(t){const u=t=='unit',fk=u?'ku':'kp',list=S.keg.filter(x=>x.t==t),k=list.find(x=>x.id==ui.f[fk])||list[0],L=u?'Unit Usaha':'Program';
let h=head(L)+`<div class="g np">${list.length?SEL(fk,list.map(x=>[x.id,x.n+(x.st=='berhenti'?' (dihentikan)':'')]),1):''}${u?`<input data-f=nk placeholder="Nama unit usaha baru" value="${e(ui.f.nk)}"><button class=p data-act=addu>+ Tambah Unit Usaha</button>`:'<span class=mu>Program muncul di sini setelah proposal diterbitkan di menu Proposal &amp; RAB.</span>'}</div>`;
if(!k)return h;const s=stat(k.id);
h+=`<h3>${e(k.n)}</h3>`+tb(['Ringkasan','Jumlah'],[...(u?[]:[['Dana/pagu program (RAB)',R(k.a)],['Dana masuk tercatat',R(s.dn)]]),['Pemasukan/pendapatan',R(s.pd)],['Pengeluaran',R(s.bi)],['Laba (pemasukan − pengeluaran)',R(s.pd-s.bi)],['Sisa dana (saldo kas '+(u?'unit':'program')+')',R(s.ks)]]);
if(!u&&k.rab)h+='<h3>RAB</h3>'+tb(['Uraian','Jumlah'],k.rab.map(x=>[e(x.u),R(N(x.v)*N(x.h))]));
h+=ctl(k,u,s)+(k.st=='berhenti'?'':`<div class="c np"><h3>Catat transaksi (sekali input, otomatis masuk buku besar umum)</h3><div class=g>${I('qt','','date')}${SEL('qj',[['out','Pengeluaran'],['in','Pemasukan'],['dana','Penerimaan dana/modal']])}<input list=ak data-f=qa placeholder="akun beban/pendapatan/sumber dana" value="${e(ui.f.qa)}" style="width:250px"><input list=ak data-f=qk placeholder="akun kas" value="${e(ui.f.qk)}" style="width:220px">${I('qn','Jumlah')}${I('qe','Keterangan')}<button class=p data-act=quick data-id=${k.id}>Simpan</button></div></div>`)+`<h3>Buku besar ${u?'unit':'program'}</h3>`+ledger(x=>x.g==k.id);return h}
ui.f.bln=ui.f.bln||String(new Date().getMonth()+1);
const locked=t=>S.tb.includes(t.slice(0,7))||S.yc==t.slice(0,4);
const BLN=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const kopDoc=()=>`<table style="border:0;border-bottom:3px double #000;margin-bottom:10px"><tr><td style="border:0;width:80px">${S.p.logo?`<img src="${S.p.logo}" style="width:70px;height:70px;object-fit:contain">`:''}</td><td style="border:0;text-align:center"><b style="font-size:17px">${e((S.p.nama||'').toUpperCase())}</b><br>${S.p.idb?'ID BUM Desa: '+e(S.p.idb)+'<br>':''}${e(S.p.alamat)}, Desa ${e(S.p.desa)}, Kab. ${e(S.p.kab)}<br>${e(S.p.kontak)}</td><td style="border:0;width:80px"></td></tr></table>`;
function vT(){return head('Tutup Buku '+YR,1)+'<p class=mu>Bulan yang ditutup terkunci: jurnal baru, transaksi cepat, dan pembatalan di bulan itu ditolak. Buka kembali bila perlu koreksi.</p>'+tb(['Bulan','Jurnal','Laba (Rugi)','Status',''],BLN.map((b,i)=>{const m=YR+'-'+String(i+1).padStart(2,'0'),r=rows().filter(x=>x.tgl.startsWith(m)&&!x.c),c=S.tb.includes(m);return[b+' '+YR,String(new Set(r.map(x=>x.jid)).size),R(-net(r.filter(x=>/^[4567]/.test(x.a)))),c?'<b class=ok>Ditutup</b>':'Terbuka',S.yc==YR?'':`<button class=np data-act=tutup data-m=${m}>${c?'Buka kembali':'Tutup bulan'}</button>`]}))+`<div class="c np"><h3>Tutup buku tahunan</h3><p>Memindahkan laba (rugi) tahun berjalan ke akun saldo laba lewat jurnal penutup 31 Desember, lalu mengunci seluruh tahun. Syaratnya semua bulan sudah ditutup.</p>${S.yc==YR?`<b class=ok>Tahun ${YR} sudah ditutup.</b> <button data-act=bukat>Batalkan penutupan tahun</button>`:`<button class=p data-act=tahun>Tutup buku tahun ${YR}</button>`}</div>`}
function vI(){const F=[['nama','Nama BUMDes'],['idb','ID BUM Desa'],['desa','Desa'],['kab','Kabupaten'],['alamat','Alamat'],['kontak','Telepon / email'],['kode','Kode surat (mis. BUMDes-TR)'],['dir','Nama direktur']];return head('Identitas & Kop Surat',1)+`<div class="c np">${F.map(([k,t])=>`<div class=g><label style="width:190px">${t}</label><input data-p=${k} value="${e(S.p[k])}" style="width:300px"></div>`).join('')}<div class=g><label style="width:190px">Logo (maks 300 KB)</label><input type=file accept="image/*" data-logo=1>${S.p.logo?'<button data-act=dellogo>Hapus logo</button>':''}</div></div><h3 class=np>Pratinjau kop</h3><div class=doc>${kopDoc()}<p class=mu>Kop ini dipakai otomatis di semua surat, proposal, dan laporan cetak.</p></div>`}

function vA(){return head('Arsip Tahun Pembukuan',1)+'<p class=mu>Semua tahun pembukuan tersimpan di sini. Buka satu tahun untuk melihat seluruh menu (jurnal, buku besar, laporan, unit usaha, program, surat) pada tahun itu.</p>'+tb(['Tahun','Status','Terakhir diubah',''],YEARS.map(y=>[String(y.tahun),y.closed?'<b class=ok>Ditutup</b>':'Berjalan',e(new Date(y.updated_at).toLocaleString('id-ID')),String(y.tahun)==YR?'<b>Sedang dibuka</b>':`<button class=np data-act=openy data-y=${y.tahun}>Buka</button>`]))+`<div class="c np"><h3>Pindah ke tahun baru</h3><p>Membuat tahun ${+YR+1} yang bersih. Yang dibawa hanya saldo awal (aset, kewajiban, ekuitas termasuk saldo laba), daftar unit usaha, dan identitas/kop. Jurnal, program, proposal, dan surat tahun ini tidak dibawa. Tahun ${YR} harus sudah ditutup buku.</p><button class=p data-act=newyear>Buat tahun ${+YR+1}</button></div>`}
async function openYear(y){ld(1,'Membuka pembukuan tahun '+y+'…');try{S=norm(await api('GET','/api/state/'+y));YR=String(S.year);ui.d=[{a:'',g:'',d:'',k:''},{a:'',g:'',d:'',k:''}];ui.view=null;ui.cf=null;ui.f.tgl=td().startsWith(YR)?td():YR+'-01-01';ui.f.qt=ui.f.tgl;ui.tab='h';toast('Membuka pembukuan tahun '+YR+'.')}catch(x){toast('Gagal membuka tahun: '+x.message)}hold(600)}
async function newYear(){if(S.yc!=YR)return toast('Tutup buku tahun '+YR+' terlebih dahulu di menu Tutup Buku.');const ny=String(+YR+1);if(YEARS.some(y=>String(y.tahun)==ny))return toast('Tahun '+ny+' sudah ada. Buka dari daftar di atas.');
const ls=[];Object.keys(AC).filter(k=>/^[123]/.test(k)).forEach(k=>{const n=net(rows().filter(x=>x.a==k));if(Math.abs(n)>0.004)ls.push([k,'',n>0?n:0,n<0?-n:0])});
const N2={year:+ny,p:{...S.p},keg:S.keg.filter(k=>k.t=='unit'&&k.st!='berhenti').map(k=>({...k})),j:ls.length?[J(ny+'-01-01','001/UWA/'+ny,'Saldo awal tahun '+ny,ls)]:[],prop:[],sur:[],cnt:{},tb:[],yc:'',shu:JSON.parse(JSON.stringify(S.shu)),calk:{...S.calk,lain:''},xa:JSON.parse(JSON.stringify(S.xa))};
ld(1,'Menyiapkan tahun '+ny+'…');try{await api('PUT','/api/state/'+ny,N2);YEARS=await api('GET','/api/years');await openYear(ny)}catch(x){toast('Gagal membuat tahun baru: '+x.message)}hold(600)}
async function boot(){try{YEARS=await api('GET','/api/years');S=norm(YEARS.length?await api('GET','/api/state/'+YEARS[0].tahun):{year:new Date().getFullYear()});YR=String(S.year);if(!YEARS.length){await api('PUT','/api/state/'+YR,S);YEARS=await api('GET','/api/years')}}catch(x){document.body.innerHTML='Gagal memuat data: '+e(x.message);return}
ui.f.tgl=td().startsWith(YR)?td():YR+'-01-01';ui.f.qt=ui.f.tgl;if(!S.p.nama)ui.m='Selamat datang. Isi dulu menu Identitas & Kop, lalu catat saldo awal di menu Jurnal (jenis Saldo Awal).';ui.an=1;render();hold(900)}
const PK=['pj','pl','pu','pw','pt','ps','qk'];const KB='Laporan keuangan disusun dengan basis akrual dan disajikan dalam Rupiah. Pendapatan diakui saat transaksi terjadi dan beban diakui saat dikeluarkan atau terutang. Persediaan dicatat sebesar harga perolehan. Aset tetap dicatat sebesar harga perolehan dikurangi akumulasi penyusutan.';
const isK=a=>a.startsWith('1.1.01.'),UW=x=>/\/UWA\//.test(x.b),pl=k=>net(rows().filter(x=>!x.c&&x.a.startsWith(k))),LB=()=>-(pl('4')+pl('5')+pl('6')+pl('7')),A=k=>net(rows().filter(x=>x.a.startsWith(k))),MO=()=>[...Array(12)].map((_,i)=>YR+'-'+String(i+1).padStart(2,'0'));
const BPT={pi:['Piutang Usaha',a=>/^1\./.test(a)&&/piutang/i.test(AC[a].n)],ut:['Utang Usaha',a=>/^2\./.test(a)&&/utang|hutang/i.test(AC[a].n)],ps:['Persediaan',a=>/^1\./.test(a)&&/persediaan/i.test(AC[a].n)]};
function hLAK(){const O={o:{},i:{},f:{}},by={};let aw=0;rows().filter(x=>!x.c).forEach(x=>(by[x.jid]=by[x.jid]||[]).push(x));
Object.values(by).forEach(ls=>{if(!ls.some(x=>isK(x.a)))return;if(UW(ls[0])){aw+=net(ls.filter(x=>isK(x.a)));return}ls.filter(x=>!isK(x.a)).forEach(x=>{const s=/^1\.[2-9]/.test(x.a)?'i':/^(2\.[2-9]|3)/.test(x.a)?'f':'o';O[s][x.a]=(O[s][x.a]||0)-(N(x.d)-N(x.k))})});
const sec=(t,o,pr)=>{const hit=Object.keys(o),all=COA.map(a=>a.k).filter(pr),ks=[...new Set([...hit,...all.filter(k=>!hit.includes(k)).slice(0,Math.max(0,5-hit.length))])].sort(),T=hit.reduce((s,k)=>s+o[k],0);return[`<h3>${t}</h3>`+tb(['Uraian (penerimaan + / pembayaran −)','Jumlah'],ks.map(k=>[e(lb(k)),R(o[k]||0)]),`<tr><th>Kas bersih ${t.toLowerCase()}</th><th class=r>${R(T)}</th></tr>`),T]};
const a=sec('Aktivitas Operasi',O.o,k=>/^[4-7]/.test(k)||/^1\.1\.0[35]/.test(k)||/^2\.1/.test(k)),b=sec('Aktivitas Investasi',O.i,k=>/^1\.[2-9]/.test(k)),c=sec('Aktivitas Pendanaan',O.f,k=>/^(2\.[2-9]|3)/.test(k)),n=a[1]+b[1]+c[1],ak=aw+n,kas=net(rows().filter(x=>isK(x.a)));
return a[0]+b[0]+c[0]+tb(['Ringkasan','Jumlah'],[['Kenaikan (penurunan) kas bersih',R(n)],['Kas dan setara kas awal',R(aw)],['Kas dan setara kas akhir',R(ak)]])+`<p class="${Math.abs(ak-kas)<1?'ok':'er'}">${Math.abs(ak-kas)<1?'✓ Sama dengan saldo kas di neraca':'✗ Tidak sama dengan saldo kas di neraca'}</p>`}
function hLPE(){const Q=rows().filter(x=>!x.c&&x.a[0]=='3'),ks=pick(k=>k[0]=='3',5,new Set(Q.map(x=>x.a))),T=[0,0,0,0],rw=ks.map(k=>{const r=Q.filter(x=>x.a==k),aw=-net(r.filter(UW)),o=r.filter(x=>!UW(x)),ad=o.reduce((s,x)=>s+N(x.k),0),dd=o.reduce((s,x)=>s+N(x.d),0),v=[aw,ad,dd,aw+ad-dd];v.forEach((z,i)=>T[i]+=z);return[e(lb(k)),...v.map(R)]}),L=LB(),v=[0,L>0?L:0,L<0?-L:0,L];v.forEach((z,i)=>T[i]+=z);rw.push(['Laba (rugi) tahun berjalan',...v.map(R)]);
return tb(['Komponen ekuitas','Saldo awal','Penambahan','Pengurangan','Saldo akhir'],rw,`<tr><th>Total ekuitas</th>${T.map(z=>`<th class=r>${R(z)}</th>`).join('')}</tr>`)}
function hCALK(){const v=k=>/^[4-7]/.test(k)?pl(k):A(k),ri=(t,f,sg)=>{const ks=pick(f,5);return ks.length?`<p><b>${t}</b></p>`+tb(['Akun','Saldo'],ks.map(k=>[e(lb(k)),R(sg*v(k))]),`<tr><th>Jumlah</th><th class=r>${R(sg*ks.reduce((s,k)=>s+v(k),0))}</th></tr>`):''},p=k=>a=>a.startsWith(k);
return `<div class="c np"><h3>Isi catatan</h3><p class=mu>Gambaran umum BUMDes</p>${rte('calk.umum',S.calk.umum)}<p class=mu>Kebijakan akuntansi</p>${rte('calk.kebijakan',S.calk.kebijakan)}<p class=mu>Peristiwa penting dan catatan lain</p>${rte('calk.lain',S.calk.lain)}<p class=mu>Rincian pos di bawah terisi otomatis dari jurnal.</p></div><div class=doc>${kopDoc()}<div style="text-align:center"><b>CATATAN ATAS LAPORAN KEUANGAN</b><br>Tahun ${YR}</div><p><b>1. Gambaran Umum</b></p><div>${rh(S.calk.umum)}</div><p><b>2. Kebijakan Akuntansi</b></p><div>${rh(S.calk.kebijakan)}</div><p><b>3. Rincian Pos Laporan Keuangan</b></p>${ri('Kas dan Setara Kas',isK,1)}${ri('Piutang',BPT.pi[1],1)}${ri('Persediaan',BPT.ps[1],1)}${ri('Aset Tetap',p('1.3'),1)}${ri('Kewajiban',p('2'),-1)}${ri('Ekuitas',p('3'),-1)}${ri('Pendapatan',p('4'),-1)}${ri('Beban',k=>/^[567]/.test(k),1)}<p><b>4. Catatan Lain</b></p><div>${rh(S.calk.lain)}</div>${ttd()}</div>`}
function vBP(){const t=ui.f.bpt||'pi',[ttl,fn]=BPT[t],sg=t=='ut'?-1:1,key=x=>x.a+'|'+(x.p||'(tanpa nama)'),g={};rows().filter(x=>fn(x.a)).forEach(x=>{const o=g[key(x)]=g[key(x)]||{a:x.a,p:x.p||'(tanpa nama)',aw:0,d:0,k:0,q:0};if(UW(x))o.aw+=N(x.d)-N(x.k);else{o.d+=N(x.d);o.k+=N(x.k)}o.q+=(N(x.d)>0?1:-1)*N(x.q)});
const ks=Object.keys(g).sort(),sel=ui.f.bpp&&g[ui.f.bpp]?ui.f.bpp:'';
return head('Buku Pembantu — '+ttl)+`<div class="g np">${Object.entries(BPT).map(([k,v])=>`<button class="chip ${t==k?'on':''}" data-act=bpt data-v=${k}>${v[0]}</button>`).join('')}<select data-f=bpp data-re=1><option value="">— detail pihak/barang —</option>${ks.map(k=>`<option value="${e(k)}" ${k==sel?'selected':''}>${e(g[k].p)} (${e(g[k].a)})</option>`).join('')}</select></div>`+tb(['Akun','Pihak / Barang','Saldo Awal','Debit','Kredit','Saldo Akhir',...(t=='ps'?['Qty']:[])],ks.map(k=>{const o=g[k];return[e(o.a),e(o.p),R(sg*o.aw),R(o.d),R(o.k),R(sg*(o.aw+o.d-o.k)),...(t=='ps'?[String(Math.round(o.q*100)/100)]:[])]}))+(sel?`<h3>Mutasi ${e(g[sel].p)}</h3>`+ledger(x=>fn(x.a)&&key(x)==sel):'<p class="mu np">Isi kolom Pihak/Barang saat mencatat jurnal piutang, utang, atau persediaan. Pilih satu pihak di atas untuk melihat rincian mutasinya.</p>')}
function vSHU(){const L=Math.max(0,LB()),T=S.shu.reduce((s,x)=>s+N(x.p),0);return head('Perhitungan SHU')+`<p>Laba bersih tahun ${YR}: <b>${R(LB())}</b>${LB()<=0?' (belum ada SHU yang dapat dibagi)':''}</p>`+tb(['Peruntukan','%','Jumlah',''],S.shu.map((x,i)=>[`<input data-sh=${i}:n value="${e(x.n)}" style="width:100%">`,`<input data-sh=${i}:p value="${e(x.p)}" size=4>`,R(L*N(x.p)/100),`<button class=np data-act=shdel data-i=${i}>Hapus</button>`]),`<tr><th>Total</th><th>${T}%</th><th class=r>${R(L*T/100)}</th><th></th></tr>`)+`<p class="${T==100?'ok':'er'} np">${T==100?'✓ Total persentase 100%':'✗ Total persentase harus 100%'} — pembagian di atas hanya contoh, sesuaikan dengan AD/ART BUMDes.</p><button class=np data-act=shadd>+ Baris peruntukan</button>`}
function vEIS(){const aset=A('1'),lc=A('1.1'),kas=A('1.1.01.'),kw=-A('2'),kl=-A('2.1'),pd=-pl('4'),bb=pl('5')+pl('6')+pl('7'),lbs=pd-bb,eq=-(A('3')+A('4')+A('5')+A('6')+A('7')),d=(a,b)=>b?a/b:null;
const I=[['Rasio Lancar','x',d(lc,kl),v=>v>=1.5?2:v>=1?1:0,'≥ 1,5 baik'],['Rasio Kas','x',d(kas,kl),v=>v>=.2?2:v>=.1?1:0,'≥ 0,2 baik'],['Profit Margin','%',d(lbs,pd),v=>v>=.15?2:v>=.05?1:0,'≥ 15% baik'],['ROA (laba/aset)','%',d(lbs,aset),v=>v>=.05?2:v>0?1:0,'≥ 5% baik'],['ROE (laba/ekuitas)','%',d(lbs,eq),v=>v>=.08?2:v>0?1:0,'≥ 8% baik'],['Utang terhadap Aset','%',d(kw,aset),v=>v<=.4?2:v<=.6?1:0,'≤ 40% baik'],['BOPO (beban/pendapatan)','%',d(bb,pd),v=>v<=.8?2:v<=1?1:0,'≤ 80% baik']];
const ok=I.filter(x=>x[2]!==null),sc=ok.length?Math.round(ok.reduce((s,x)=>s+x[3](x[2]),0)/(ok.length*2)*100):0,f=x=>x[2]===null?'—':x[1]=='x'?x[2].toFixed(2).replace('.',',')+' x':(x[2]*100).toFixed(1).replace('.',',')+'%';
return head('Kesehatan BUMDes (EIS)')+`<div class="c" style="display:flex;gap:18px;align-items:center;flex-wrap:wrap"><div class=ring style="--p:${sc}"><b>${sc}</b></div><div><h3>Skor kesehatan: ${ok.length?(sc>=75?'Sehat 🟢':sc>=50?'Cukup Sehat 🟡':'Perlu Perhatian 🔴'):'Belum ada data'}</h3><p class=mu>Dihitung dari ${ok.length} indikator keuangan tahun ${YR}. Ini ukuran bantu, bukan penilaian resmi.</p></div></div><div class=cards>${I.map(x=>`<div class=stat><small>${x[0]}</small><b class="s${x[2]===null?'n':x[3](x[2])}">${f(x)}</b><small>${x[4]}</small></div>`).join('')}</div>`}
function chB(){const P=rows().filter(x=>!x.c),m=MO(),a=m.map(z=>-net(P.filter(x=>x.tgl.startsWith(z)&&x.a[0]=='4'))),b=m.map(z=>net(P.filter(x=>x.tgl.startsWith(z)&&/^[567]/.test(x.a)))),mx=Math.max(1,...a,...b),W=640,H=200,w=(W-8)/12;
return `<div class=w><svg viewBox="0 0 ${W} ${H+26}" style="width:100%;min-width:480px">${[0,1,2,3].map(i=>`<line x1=0 x2=${W} y1=${H-i*H/3} y2=${H-i*H/3} stroke="var(--bd)"/>`).join('')}${m.map((z,i)=>{const x=8+i*w,ha=Math.max(0,a[i])/mx*H,hb=Math.max(0,b[i])/mx*H;return`<rect class=bar x=${x+3} y=${H-ha} width=${w/2-4} height=${ha} rx=3 fill="var(--ac)"/><rect class=bar x=${x+w/2} y=${H-hb} width=${w/2-4} height=${hb} rx=3 fill="#f59e0b"/><text x=${x+w/2} y=${H+16} font-size=11 text-anchor=middle fill="var(--mu)">${BLN[i].slice(0,3)}</text>`}).join('')}</svg></div><div class=mu>🟩 Pendapatan &nbsp; 🟧 Beban (skala tertinggi ${R(mx)})</div>`}
function chL(){const m=MO();let c=0;const v=m.map(z=>c+=net(rows().filter(x=>x.tgl.startsWith(z)&&isK(x.a)))),mn=Math.min(0,...v),mx=Math.max(1,...v),W=640,H=200,y=q=>H-(q-mn)/((mx-mn)||1)*H,X=i=>20+i*(W-40)/11;
return `<div class=w><svg viewBox="0 0 ${W} ${H+26}" style="width:100%;min-width:480px"><line x1=0 x2=${W} y1=${y(0)} y2=${y(0)} stroke="var(--bd)"/><polyline class=ln points="${v.map((q,i)=>X(i)+','+y(q)).join(' ')}" fill=none stroke="var(--ac2)" stroke-width=3 stroke-linejoin=round />${v.map((q,i)=>`<circle cx=${X(i)} cy=${y(q)} r=4 fill="var(--ac2)"/><text x=${X(i)} y=${H+16} font-size=11 text-anchor=middle fill="var(--mu)">${BLN[i].slice(0,3)}</text>`).join('')}</svg></div><div class=mu>Saldo kas akhir tiap bulan (tertinggi ${R(mx)})</div>`}
function vGRF(){return head('Grafik Keuangan')+`<div class=c><h3>Pendapatan vs Beban per Bulan</h3>${chB()}</div><div class=c><h3>Saldo Kas Akhir Bulan</h3>${chL()}</div>`}
function vH(){const kas=net(rows().filter(x=>isK(x.a))),pd=-pl('4'),bb=pl('5')+pl('6')+pl('7'),ck=[['Isi identitas dan unggah logo',!!(S.p.nama&&S.p.logo)],['Catat saldo awal',S.j.some(j=>!j.v&&/\/UWA\//.test(j.b))],['Catat transaksi pertama',S.j.some(j=>!j.v&&!/\/UWA\/|TUTUP/.test(j.b))],['Tambah unit usaha',S.keg.some(k=>k.t=='unit')]],pc=Math.round(ck.filter(x=>x[1]).length/ck.length*100);
return `<div class=hero><h2>${pc==100?'Hebat':'Semangat'}, ${e(S.p.nama||'pengurus BUMDes')}! ✨</h2><p>Pembukuan tahun ${YR}: ${S.j.filter(j=>!j.v).length} jurnal tercatat.</p><div class=pb><i style="width:${pc}%"></i></div><small>Kelengkapan awal ${pc}%</small></div><div class=cards>${[['💰','Saldo Kas & Bank',kas],['📥','Pendapatan '+YR,pd],['📤','Beban '+YR,bb],['🏆','Laba (Rugi)',pd-bb]].map(([i,t,v])=>`<div class=stat><i>${i}</i><small>${t}</small><b class=cu data-v=${v}>${R(v)}</b></div>`).join('')}</div><div class=c><h3>Mulai cepat</h3><div class=g>${[['j','✍️ Catat jurnal'],['l','📊 Lihat laporan'],['p','📝 Buat proposal'],['s','✉️ Buat surat']].map(([t,l])=>`<button class=p data-act=go data-t=${t}>${l}</button>`).join('')}</div>${ck.map(x=>`<div>${x[1]?'✅':'⬜'} ${x[0]}</div>`).join('')}</div><div class=c><h3>Pendapatan vs Beban per Bulan</h3>${chB()}</div>`}
const TABS=[['h','Beranda',vH],['j','Jurnal',vJ],['b','Buku Besar',vB],['l','Laporan Keuangan',vL],['bp','Buku Pembantu',vBP],['shu','SHU',vSHU],['eis','Kesehatan (EIS)',vEIS],['grf','Grafik',vGRF],['u','Unit Usaha',()=>vEnt('unit')],['g','Program',()=>vEnt('program')],['p','Proposal & RAB',vP],['s','Surat & Arsip',vS],['t','Tutup Buku',vT],['a','Arsip Tahun',vA],['i','Identitas & Kop',vI],['c','Daftar Akun (COA)',vC]];
const ICO={h:'🏠',j:'✍️',b:'📖',l:'📊',bp:'👥',shu:'🧮',eis:'🩺',grf:'📈',u:'🏪',g:'🎯',p:'📝',s:'✉️',t:'🔒',a:'🗂️',i:'⚙️',c:'📚'};
const MENU=[['',['h']],['Transaksi',['j','b']],['Laporan',['l','bp','shu','eis','grf']],['Usaha & Program',['u','g','p']],['Administrasi',['c','s','t','a','i']]];
let _lg;const setLogo=()=>{const l=(S&&S.p&&S.p.logo)||'';if(l===_lg)return;_lg=l;try{l?localStorage.setItem('bd_logo',l):localStorage.removeItem('bd_logo')}catch(x){}const i=document.getElementById('ldi'),f=document.getElementById('ldf');if(i){i.src=l;i.style.display=l?'block':'none'}if(f)f.style.display=l?'none':''};
const ld=(on,m)=>{const o=document.getElementById('ld');if(!o)return;if(m){const t=o.querySelector('.lm');if(t)t.textContent=m}o.classList.toggle('off',!on)},hold=ms=>setTimeout(()=>ld(0),ms);
function render(){const T=TABS.find(t=>t[0]==ui.tab),lg=S.p.logo;setLogo();const nv=document.getElementById('nv');
if(nv)nv.innerHTML=`<div class=brand>${lg?`<img src="${lg}" alt="">`:'<span class=lg>🏛️</span>'}<b>${e(S.p.nama||'BUMDes Superapp')}</b></div>`+MENU.map(([g,ks])=>(g?`<div class=gl>${g}</div>`:'')+ks.map(k=>`<button class="ni ${ui.tab==k?'on':''}" data-tab=${k}><span>${ICO[k]}</span>${TABS.find(x=>x[0]==k)[1]}</button>`).join('')).join('')+`<div class=nf><span>Tahun ${YR}</span><button data-act=out>Keluar</button></div>`;
const tp=document.getElementById('top');if(tp)tp.innerHTML=`<button class=hb data-act=mn>☰</button><h1>${ICO[ui.tab]} ${T[1]}</h1><span class=chip>Tahun ${YR}</span>`;
const ap=document.getElementById('app');ap.innerHTML=dlf()+(ui.m?`<div class="c ok np toast">${e(ui.m)}</div>`:'')+`<div class="${ui.an?'pg':''}">${T[2]()}</div>`;
if(ui.an){ap.querySelectorAll('.cu').forEach(el=>{const v=+el.dataset.v,t0=performance.now(),f=t=>{const p=Math.min(1,(t-t0)/800);el.textContent=R(v*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)});ui.an=0}}
document.addEventListener('input',ev=>{const t=ev.target,d=t.dataset;if(d.f)ui.f[d.f]=t.value;if(d.p){S.p[d.p]=t.value;save()}if(d.rt)setRT(d.rt,san(t.innerHTML));if(d.ck){S.calk[d.ck]=t.value;save()}if(d.sh){const[i,f]=d.sh.split(':');S.shu[i][f]=f=='p'?N(t.value):t.value;save()}if(d.l){const[i,f]=d.l.split(':');ui.d[i][f]=f=='a'?t.value.split(' ')[0]:t.value;if(f=='d'||f=='k'){const D=ui.d.reduce((s,x)=>s+N(x.d),0),K=ui.d.reduce((s,x)=>s+N(x.k),0),b=document.getElementById('bal');b.className=D==K&&D>0?'ok':'er';b.textContent=`Debit ${R(D)} / Kredit ${R(K)} ${D==K&&D>0?'✓ balance':'✗ belum balance'}`}}if(d.r){const[i,f]=d.r.split(':');ui.rab[i][f]=t.value}});
document.addEventListener('change',ev=>{const d=ev.target.dataset;if(d.f=='surj')delete ui.f.sisi;if(d.rf||d.rs||d.rcol){const v=ev.target.value;rcmd(ev.target,d.rf?'fontName':d.rs?'size':'foreColor',v);if(!d.rcol)ev.target.selectedIndex=0;return}if(d.logo){const f=ev.target.files[0];if(!f)return;if(f.size>300000)return toast('Logo maksimal 300 KB.');const fr=new FileReader();fr.onload=()=>{S.p.logo=fr.result;save();render()};fr.readAsDataURL(f);return}if(d.p||d.sh||d.ck)return render();if(d.re||d.r||d.l&&d.l.endsWith(':g'))render()});
document.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;const d=b.dataset;ui.m='';if(d.tab){ui.tab=d.tab;ui.view=null;ui.an=1;document.body.classList.remove('mn');if(d.tab=='a'){ld(1,'Memuat arsip tahun…');return api('PUT','/api/state/'+S.year,S).then(()=>api('GET','/api/years')).then(y=>{YEARS=y;render()}).catch(()=>render()).finally(()=>hold(500))}return render()}
const A={print:()=>window.print(),addl:()=>{ui.d.push({a:'',g:'',d:'',k:''});render()},addr:()=>{ui.rab.push({u:'',v:1,s:'paket',h:0});render()},
savej:()=>{if(!ui.f.tgl.startsWith(YR))return toast('Tanggal harus di tahun pembukuan '+YR+'.');if(locked(ui.f.tgl))return toast('Periode ini sudah ditutup. Buka kembali di menu Tutup Buku.');const ls=ui.d.filter(x=>x.a||N(x.d)||N(x.k)),D=ls.reduce((s,x)=>s+N(x.d),0),K=ls.reduce((s,x)=>s+N(x.k),0);if(ls.some(x=>!AC[x.a]))return toast('Ada akun yang belum dipilih/valid.');if(D!=K||!D)return toast('Debit dan kredit harus sama dan lebih dari 0.');
const y=ui.f.tgl.slice(0,4),n=String(S.j.filter(j=>j.b.endsWith('/'+y)).length+1).padStart(3,'0');S.j.push(J(ui.f.tgl,`${n}/${ui.f.jenis}/${y}`,ui.f.ket||'',ls.map(x=>[x.a,x.g,N(x.d),N(x.k),x.p||'',N(x.q)])));ui.d=[{a:'',g:'',d:'',k:''},{a:'',g:'',d:'',k:''}];ui.f.ket='';save();render()},
void:()=>{ui.cf=d.id;render()},vn:()=>{ui.cf=null;render()},vy:()=>{if(locked(S.j.find(j=>j.id==ui.cf).tgl)){ui.cf=null;return toast('Periode jurnal ini sudah ditutup.')}S.j.find(j=>j.id==ui.cf).v=1;ui.cf=null;save();toast('Jurnal dibatalkan (tidak dihapus, dikecualikan dari buku besar dan laporan).')},
tutup:()=>{const m=d.m;S.tb=S.tb.includes(m)?S.tb.filter(x=>x!=m):[...S.tb,m];save();render()},dellogo:()=>{delete S.p.logo;save();render()},bukat:()=>{S.j=S.j.filter(j=>!j.c);S.yc='';save();toast('Penutupan tahun dibatalkan. Bulan tetap terkunci sampai Anda membukanya.')},
tahun:()=>{const y=YR;if(![...Array(12)].every((_,i)=>S.tb.includes(y+'-'+String(i+1).padStart(2,'0'))))return toast('Tutup semua bulan (Januari–Desember) terlebih dahulu.');const ls=[];let L=0;Object.keys(AC).filter(k=>/^[4567]/.test(k)).forEach(k=>{const n=net(rows().filter(x=>x.a==k&&x.tgl.startsWith(y)&&!x.c));if(Math.abs(n)>0.004){ls.push([k,'',n<0?-n:0,n>0?n:0]);L-=n}});if(!ls.length)return toast('Tidak ada akun laba rugi untuk ditutup.');ls.push([fa('3.3.01.'),'',L<0?-L:0,L>0?L:0]);const nn=String(S.j.filter(j=>j.b.endsWith('/'+y)).length+1).padStart(3,'0');S.j.push({...J(y+'-12-31',nn+'/TUTUP/'+y,'Jurnal penutup tahun '+y,ls),c:1});S.yc=y;save();toast('Buku tahun '+y+' ditutup. Laba (rugi) '+R(L)+' dipindahkan ke saldo laba.')},
lap:()=>{ui.f.lap=d.v;render()},bpt:()=>{ui.f.bpt=d.v;ui.f.bpp='';render()},mn:()=>document.body.classList.toggle('mn'),shadd:()=>{S.shu.push({n:'',p:0});save();render()},shdel:()=>{S.shu.splice(+d.i,1);save();render()},go:()=>{ui.tab=d.t;ui.an=1;render()},rc:()=>rcmd(b,d.c),
addc:()=>{const g=(ui.f.cgn||'').trim()||ui.f.cg||[...new Set(COA.map(a=>a.k.slice(0,6)))].sort()[0],nm=(ui.f.cname||'').trim();if(!/^[1-7]\.\d\.\d\d$/.test(g))return toast('Sub-kelompok harus berpola X.X.XX, contoh 1.1.05.');if(!nm)return toast('Isi nama akun.');const n=Math.floor(N(ui.f.cn)||+gnx(g));if(n<1||n>99)return toast('Nomor akun harus 1 sampai 99.');const k=g+'.'+String(n).padStart(2,'0');if(AC[k])return toast('Kode '+k+' sudah dipakai oleh '+AC[k].n+'.');const ex=COA.find(a=>a.k.startsWith(g+'.')),s=ui.f.cs||(ex?ex.s:/^[2-4]/.test(g)?'Kredit':'Debit');S.xa.push({k,n:nm,s});applyCoa(S.xa);ui.f.cname=ui.f.cn=ui.f.cgn='';save();toast('Akun '+k+' '+nm+' ditambahkan.')},
cdel:()=>{if(rows().some(x=>x.a==d.k))return toast('Akun sudah dipakai transaksi.');S.xa=S.xa.filter(x=>x.k!=d.k);applyCoa(S.xa);save();toast('Akun dihapus.')},
term:()=>{const k=S.keg.find(x=>x.id==d.id);k.st='berhenti';k.td=td();k.al=ui.f.tal||'Merugi terus-menerus';k.kt=ui.f.tkt||'';ui.f.tkt='';save();toast(k.n+' dihentikan. Riwayat transaksinya tetap tersimpan.')},
react:()=>{const k=S.keg.find(x=>x.id==d.id);delete k.st;save();toast(k.n+' diaktifkan kembali.')},
xdel:()=>{ui.xcf=d.id;render()},xdn:()=>{ui.xcf=null;render()},xdy:()=>{const k=S.keg.find(x=>x.id==ui.xcf);ui.xcf=null;if(k&&!rows().some(x=>x.g==k.id)){S.keg=S.keg.filter(x=>x.id!=k.id);save();toast('Berhasil dihapus.')}else render()},
newyear:()=>newYear(),openy:()=>openYear(d.y),out:()=>{ld(1,'Keluar…');api('POST','/logout').finally(()=>location='/login')},addu:()=>{if(!ui.f.nk)return toast('Isi nama unit usaha.');const nu=nid('U');S.keg.push({id:nu,n:ui.f.nk,t:'unit',a:0});ui.f.ku=nu;ui.f.nk='';save();toast('Unit usaha ditambahkan.')},
quick:()=>{{const E=S.keg.find(x=>x.id==d.id);if(E&&E.st=='berhenti')return toast('Kegiatan ini sudah dihentikan.')}if(!ui.f.qt.startsWith(YR))return toast('Tanggal harus di tahun pembukuan '+YR+'.');if(locked(ui.f.qt))return toast('Periode ini sudah ditutup. Buka kembali di menu Tutup Buku.');const a=(ui.f.qa||'').split(' ')[0],c=(ui.f.qk||'').split(' ')[0],m=N(ui.f.qn);if(!AC[a]||!AC[c]||!m)return toast('Lengkapi akun lawan, akun kas, dan jumlah.');const o=ui.f.qj=='out',id=d.id,y=ui.f.qt.slice(0,4),n=String(S.j.filter(j=>j.b.endsWith('/'+y)).length+1).padStart(3,'0');S.j.push(J(ui.f.qt,`${n}/${o?'OUT':'IN'}/${y}`,ui.f.qe||'',o?[[a,id,m,0],[c,id,0,m]]:[[c,id,m,0],[a,id,0,m]]));ui.f.qn=ui.f.qe='';save();toast('Tersimpan, otomatis masuk buku besar umum.')},
addk:()=>{if(!ui.f.nk)return;S.keg.push({id:'K'+(S.keg.length+1),n:ui.f.nk,a:N(ui.f.na)});ui.f.kg='K'+S.keg.length;ui.f.nk=ui.f.na='';save();render()},
savep:()=>{const c=S.prop.find(p=>p.id==ui.pid);if(c&&c.st=='terbit')return toast('Proposal ini sudah diterbitkan dan tidak bisa diubah. Klik Proposal baru untuk membuat yang lain.');const rec={f:Object.fromEntries(PK.map(k=>[k,ui.f[k]||''])),rab:JSON.parse(JSON.stringify(ui.rab)),t:rab()};if(c)Object.assign(c,rec);else{const n={id:Math.random().toString(36).slice(2),st:'draft',...rec};S.prop.push(n);ui.pid=n.id}save();toast('Draft tersimpan.')},
pnew:()=>{['pj','pl','pu','pw','pt'].forEach(k=>ui.f[k]='');ui.rab=[{u:'',v:1,s:'paket',h:0}];ui.pid=null;render()},
pdel:()=>{ui.pcf=d.id;render()},pdn:()=>{ui.pcf=null;render()},
pdy:()=>{const p=S.prop.find(x=>x.id==ui.pcf);ui.pcf=null;if(p&&p.st!='terbit'){S.prop=S.prop.filter(x=>x.id!=p.id);if(ui.pid==p.id)ui.pid=null;save();toast('Draft dihapus.')}else render()},lp:()=>{const p=S.prop.find(x=>x.id==d.id);if(!p)return;PK.forEach(k=>ui.f[k]=p.f[k]??ui.f[k]??'');ui.rab=JSON.parse(JSON.stringify(p.rab));ui.pid=p.id;render()},
mkk:()=>{if(locked(td()))return toast('Periode bulan ini sudah ditutup.');const cc=S.prop.find(p=>p.id==ui.pid);if(cc&&cc.st=='terbit')return toast('Proposal ini sudah diterbitkan sebagai program.');const T=rab(),a=(ui.f.ps||'').split(' ')[0],c=(ui.f.qk||'').split(' ')[0];if(!T||!ui.f.pj)return toast('Isi judul proposal dan RAB terlebih dahulu.');if(!AC[a]||!AC[c])return toast('Pilih akun sumber dana dan akun kas yang valid.');const id=nid('P'),y=td().slice(0,4),n=String(S.j.filter(j=>j.b.endsWith('/'+y)).length+1).padStart(3,'0');S.keg.push({id,n:ui.f.pj,t:'program',a:T,rab:JSON.parse(JSON.stringify(ui.rab))});S.j.push(J(td(),`${n}/IN/${y}`,'Dana program: '+ui.f.pj,[[c,id,T,0],[a,id,0,T]]));ui.f.kp=id;ui.tab='g';{let c2=S.prop.find(p=>p.id==ui.pid);if(!c2){c2={id:Math.random().toString(36).slice(2),f:Object.fromEntries(PK.map(k=>[k,ui.f[k]||''])),rab:JSON.parse(JSON.stringify(ui.rab)),t:T};S.prop.push(c2)}c2.st='terbit';c2.prog=id;ui.pid=c2.id}save();toast('Program diterbitkan. Dana '+R(T)+' tercatat sekali dan sudah masuk buku besar umum.')},
saves:()=>{const f=ui.f,t=f.stg||td(),j=f.surj,no=nxt(j,t);S.cnt[j+t.slice(0,4)]=(S.cnt[j+t.slice(0,4)]||0)+1;S.sur.push({no,t,j,per:f.sper||'',tuj:f.stj||'',isi:f.sisi??TPL[j],m:{nm:f.mnm,wk:f.mwk,jb:f.mjb,al:f.mal,jd:f.mjd}});save();ui.view=S.sur[S.sur.length-1];toast('Surat tersimpan dengan nomor '+no+'. Klik Cetak di kanan atas untuk mencetak.')},
newv:()=>{ui.view=null;render()},vs:()=>{ui.view=S.sur.find(s=>s.no==d.no);try{window.scrollTo(0,0)}catch(x){}render()},vp:()=>{ui.view=S.sur.find(s=>s.no==d.no);render();setTimeout(()=>window.print(),250)},vo:()=>{S.sur.find(s=>s.no==d.no).v=1;save();render()}};
if(A[d.act])A[d.act]()});document.addEventListener('mousedown',ev=>{if(ev.target.closest&&ev.target.closest('.tb button'))ev.preventDefault()});document.addEventListener('selectionchange',()=>{const s=getSelection(),n=s&&s.anchorNode,el=n&&(n.nodeType==1?n:n.parentElement);if(el&&el.closest&&el.closest('.ed')&&s.rangeCount)ui.rg=s.getRangeAt(0).cloneRange()});
boot();
