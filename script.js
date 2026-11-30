'use strict';
/* ===== Portal Soal PAS · SMPN Satu Atap 1 Tasik Payawan & SDN Talingke ===== */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const HASH='7a9ce3a76ef3a27dff4109c42b1adb5bde98cbc888f2816277c06cae54ce9b33'; // SHA-256 password admin
const PDFJS='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
const uid=()=>Math.random().toString(36).slice(2,8);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sub=(n,id,cls)=>({id:id||uid(),name:n,cls,file:'',size:0,on:false,th:''});
const FONTS={sys:'system-ui,-apple-system,"Segoe UI",Roboto,sans-serif',round:'ui-rounded,"Nunito","Quicksand",system-ui,sans-serif',serif:'Georgia,"Times New Roman",serif'};
const PRE=[
 {n:'Biru Sekolah',t:{p:'#1c3aa9',a:'#f5c400',bg:'#f4f6fb',card:'#ffffff',tx:'#141a33',smp:'#1c3aa9',sd:'#7a3535'}},
 {n:'Cokelat Hangat',t:{p:'#7a3535',a:'#e22128',bg:'#faf5f4',card:'#ffffff',tx:'#2a1616',smp:'#1c3aa9',sd:'#7a3535'}},
 {n:'Hijau Segar',t:{p:'#0f7b5f',a:'#f2b705',bg:'#f1f8f5',card:'#ffffff',tx:'#10261f',smp:'#0f7b5f',sd:'#8a5a14'}},
 {n:'Ungu Modern',t:{p:'#5b3fd1',a:'#ff7a59',bg:'#f6f4fd',card:'#ffffff',tx:'#1d1638',smp:'#5b3fd1',sd:'#c2410c'}},
 {n:'Netral',t:{p:'#1f2937',a:'#22d3ee',bg:'#f3f4f6',card:'#ffffff',tx:'#111827',smp:'#1f2937',sd:'#475569'}}];
const CL={smp:[['7','Kelas VII'],['8','Kelas VIII'],['9','Kelas IX']],sd:[['1','Kelas I'],['2','Kelas II'],['3','Kelas III'],['4','Kelas IV'],['5','Kelas V'],['6','Kelas VI']]};
const NM={smp:['Pendidikan Agama','PPKn','Bahasa Indonesia','Matematika','IPA','IPS','Bahasa Inggris','PJOK','Informatika','Seni Budaya','Prakarya'],sd:['Pendidikan Agama','PPKn','Bahasa Indonesia','Matematika','IPAS','PJOK','Seni Rupa','Bahasa Inggris']};
const area=(k,name,logo)=>({name,logo,info:'',classes:CL[k].map(([i,n])=>({id:k+i,name:n})),subjects:CL[k].flatMap(([i])=>NM[k].map((n,j)=>sub(n,k+i+'_'+j,k+i)))});
const DEF={
 site:{title:'PENILAIAN AKHIR SEMESTER GANJIL',sub:'TAHUN PELAJARAN 2026/2027',notice:'',how:true,footer:'© 2026 SMPN Satu Atap 1 Tasik Payawan & SDN Talingke'},
 theme:{...PRE[0].t,r:16,font:'sys'},text:{id:{},en:{}},
 areas:{smp:area('smp','SMPN SATU ATAP 1 TASIK PAYAWAN','assets/logo-smp.png'),sd:area('sd','SDN TALINGKE','assets/logo-sd.png')}};
const I18={
 id:{tag:'Portal Soal PAS',kelas:'kelas',pickc:'Pilih kelasmu',nocls:'Belum ada kelas.',home:'Beranda',smp:'Area SMP',sd:'Area SD',pick:'Pilih area sekolahmu',enter:'Masuk',mapel:'mata pelajaran',open:'Buka Soal',admOpen:'Buka (admin)',avail:'Tersedia',soon:'Belum dibuka',closed:'Ditutup',empty:'Belum tersedia',lock:'Perlu token',lockH:'Minta token ke gurumu.',enterTok:'Masukkan token',tokT:'Masukkan token soal',tokPh:'Token',tokGo:'Buka soal',tokBad:'Token salah. Periksa lagi huruf dan angkanya.',cancel:'Batal',https:'Buka situs lewat https agar token bisa diperiksa.',all:'Semua',back:'Kembali',load:'Memuat soal…',err:'Soal gagal dimuat. Periksa sinyal, lalu coba lagi atau',tab:'buka di tab baru',closeq:'Tutup soal yang sedang dibuka?',howT:'Cara menggunakan',h1:'Pilih area sekolahmu.',h2:'Masukkan token dari gurumu untuk membuka soal.',h3:'Jawab di lembar jawaban fisik.',fit:'Pas',none:'Belum ada mata pelajaran.',hint:'Cubit layar atau pakai tombol + / − untuk memperbesar soal.'},
 en:{tag:'PAS Exam Portal',kelas:'classes',pickc:'Choose your class',nocls:'No classes yet.',home:'Home',smp:'Junior High',sd:'Elementary',pick:'Choose your school area',enter:'Enter',mapel:'subjects',open:'Open Exam',admOpen:'Open (admin)',avail:'Available',soon:'Not open yet',closed:'Closed',empty:'Not available yet',lock:'Token required',lockH:'Ask your teacher for the token.',enterTok:'Enter token',tokT:'Enter exam token',tokPh:'Token',tokGo:'Open exam',tokBad:'Wrong token. Check the letters and numbers.',cancel:'Cancel',https:'Open the site over https so the token can be checked.',all:'All',back:'Back',load:'Loading exam…',err:'The exam failed to load. Check your signal, then try again or',tab:'open in a new tab',closeq:'Close the exam you are viewing?',howT:'How to use',h1:'Choose your school area.',h2:'Enter the token from your teacher to open the exam.',h3:'Write your answers on the paper answer sheet.',fit:'Fit',none:'No subjects yet.',hint:'Pinch the screen or use the + / − buttons to zoom.'}};

const TK=[['tag','Nama portal (kiri atas)'],['home','Menu: Beranda'],['smp','Menu: Area SMP'],['sd','Menu: Area SD'],['pick','Judul pilihan area'],['pickc','Judul pilihan kelas'],['enter','Tombol masuk area'],['mapel','Kata "mata pelajaran"'],['howT','Judul "Cara menggunakan"'],['h1','Langkah 1'],['h2','Langkah 2'],['h3','Langkah 3'],['hint','Petunjuk di atas daftar soal'],['open','Tombol buka soal'],['avail','Label: Tersedia'],['soon','Label: Belum dibuka'],['lock','Label: Perlu token'],['enterTok','Tombol masukkan token'],['tokT','Judul kotak token'],['tokGo','Tombol buka di kotak token'],['empty','Label: Belum tersedia'],['all','Filter: Semua'],['back','Tombol kembali'],['fit','Tombol zoom Pas']];
const EYE='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
 EYEX='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3l18 18M10.6 5.1A10.7 10.7 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.2M6.6 6.6A17 17 0 0 0 2 12s3.6 7 10 7a10 10 0 0 0 4.2-.9M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>';
const pwf=(id,ph,ac)=>`<div class="pw"><input type="password" id="${id}" placeholder="${ph}" autocomplete="${ac}" required><button type="button" class="eye" data-eye="${id}" aria-label="Tampilkan / sembunyikan password">${EYEX}</button></div>`;
let cfg=structuredClone(DEF),lang=localStorage.pas_lang||'id',view='home',cls='',grade='',ak='smp',tab='sub',tl='id',ac='',
 isAdmin=sessionStorage.pas_adm==='1',dirty=false,trash=[];
const t=k=>(cfg.text[lang]&&cfg.text[lang][k])||I18[lang][k]||k;
const pwh=()=>cfg.pw||HASH;

/* ---------- Token & akses soal ---------- */
const ntok=v=>String(v||'').replace(/\s+/g,'').toUpperCase();
const TKA='ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const rtok=()=>[...crypto.getRandomValues(new Uint8Array(6))].map(x=>TKA[x%TKA.length]).join('');
const sbj=id=>Object.values(cfg.areas).flatMap(a=>a.subjects).find(s=>s.id===id);
const jp=(st,k)=>{try{return JSON.parse(st[k]||'{}')}catch{return{}}};
const tks=()=>jp(localStorage,'pas_tok'),oks=()=>jp(sessionStorage,'pas_ok');
const tkGet=s=>{const x=tks()[s.id];return x&&s.th&&x.h===s.th?x.t:''};
const tkSet=(s,v)=>{const m=tks();if(v)m[s.id]={t:v,h:s.th};else delete m[s.id];try{localStorage.pas_tok=JSON.stringify(m)}catch{}};
const unl=s=>!!s.th&&oks()[s.id]===s.th;
const unlSet=s=>{const m=oks();m[s.id]=s.th;try{sessionStorage.pas_ok=JSON.stringify(m)}catch{}};
let pend=Promise.resolve();
async function setTok(s,v){v=ntok(v);s.th=await sha(s.id+':'+v);tkSet(s,v);return v}
async function ensureTok(s){if(s.th)return true;try{await setTok(s,rtok());return true}catch{toast('Buka situs lewat https agar token bisa dibuat.',4500);return false}}
async function cp(x){try{await navigator.clipboard.writeText(x);toast('✅ Tersalin.')}catch{toast('Gagal menyalin otomatis. Salin manual dari kolom token.',4000)}}

function merge(j){const a=j.areas||{},x=j.text||{};cfg={...DEF,...j,text:{id:{...x.id},en:{...x.en}},site:{...DEF.site,...j.site},theme:{...DEF.theme,...j.theme},areas:{smp:{...DEF.areas.smp,...a.smp},sd:{...DEF.areas.sd,...a.sd}}};fix()}
function fix(){delete cfg.site.tz;const nm=x=>{x=String(x||'').toLowerCase().replace(/kelas\s*/,'').trim();return['','i','ii','iii','iv','v','vi','vii','viii','ix'][+x]||x};
 for(const k of['smp','sd']){const a=cfg.areas[k],ids=a.classes.map(c=>c.id);a.subjects.forEach(s=>{s.on=s.on===true&&!!s.th;s.th=s.th||'';delete s.sched;delete s.open;delete s.close;if(!ids.includes(s.cls)){const m=a.classes.find(c=>nm(c.name)===nm(s.grade));s.cls=(m||a.classes[0]||{}).id}})}}

/* ---------- Tema ---------- */
const ink=h=>{const n=parseInt(h.slice(1),16);return .299*(n>>16)+.587*(n>>8&255)+.114*(n&255)>150?'#111':'#fff'};
const dk=()=>localStorage.pas_mode==='dark';
function applyTheme(){
 const T=cfg.theme,s=document.documentElement.style,H=document.documentElement;
 H.dataset.dark=dk()?1:0;
 [['p',T.p],['a',T.a],['smp',T.smp],['sd',T.sd]].forEach(([k,v])=>{s.setProperty('--'+k,v);s.setProperty('--'+k+'i',ink(v))});
 s.setProperty('--lbg',T.bg);s.setProperty('--lcard',T.card);s.setProperty('--ltx',T.tx);
 s.setProperty('--r',T.r+'px');s.setProperty('--f',FONTS[T.font]||FONTS.sys);
 $('meta[name=theme-color]').content=T.p;$('#mode').textContent=dk()?'☀️':'🌙';
}

/* ---------- Status soal ---------- */
function stat(s){if(!s.file)return'empty';if(!s.on||!s.th)return'off';return unl(s)?'open':'lock'}
function info(s,st){
 if(st==='empty')return`<span class="pill e">${t('empty')}</span>`;
 if(st==='off')return`<span class="pill w">${t('soon')}</span>`;
 if(st==='lock')return`<span class="pill k">🔑 ${t('lock')}</span><small>${t('lockH')}</small>`;
 return`<span class="pill o">${t('avail')}</span>`;
}
function askTok(s){
 const m=$('#md');m.dataset.sid=s.id;m.hidden=false;
 m.innerHTML=`<form class="mb" id="tf"><h3>🔑 ${t('tokT')}</h3><p class="note">${esc(s.name)}${s.grade?' · '+esc(s.grade):''}</p><input type="text" id="tki" class="tki" placeholder="${esc(t('tokPh'))}" maxlength="32" autocomplete="off" autocapitalize="characters" spellcheck="false" enterkeyhint="go" required><div class="er" id="er"></div><div class="rw"><button type="button" class="btn g" data-act="mc">${t('cancel')}</button><button class="btn" style="flex:1">${t('tokGo')}</button></div></form>`;
 $('#tki').focus();
}
function openSbj(id){const s=sbj(id);if(!s||!s.file)return;const st=stat(s);if(isAdmin||st==='open')openPdf(s);else if(st==='lock')askTok(s)}
async function unlock(){
 const m=$('#md'),s=sbj(m.dataset.sid),er=$('#er');if(!s)return;
 const v=ntok($('#tki').value);if(!v){er.textContent=t('tokBad');return}
 let h;try{h=await sha(s.id+':'+v)}catch{er.textContent=t('https');return}
 const c=sbj(s.id);
 if(c&&c.file&&c.on&&c.th&&h===c.th){unlSet(c);m.hidden=true;m.innerHTML='';render();openPdf(c)}
 else{er.textContent=t('tokBad');$('#tki').select()}
}

/* ---------- Tampilan siswa ---------- */
function card(s,i){
 const st=stat(s),can=s.file&&(isAdmin||st==='open'||st==='lock'),
 lb=isAdmin&&st!=='open'?t('admOpen'):st==='lock'?'🔑 '+t('enterTok'):t('open');
 return`<article class="card ${st}" data-id="${s.id}"><div class="n">${i+1}</div><div class="ci"><h3>${esc(s.name)}</h3>${s.grade?`<span class="tag">${esc(s.grade)}</span>`:''}<div class="inf">${info(s,st)}</div></div><button class="btn" ${can?'':'disabled'} data-open="${s.id}">${lb}</button></article>`;
}
function render(){
 if(!$('#ad').hidden)return;
 const S=cfg.site,A=cfg.areas,app=$('#app');
 document.documentElement.lang=lang;
 document.title=`${t('tag')} · ${S.title} ${S.sub}`;
 $('#bt').textContent=t('tag');$('#bs').textContent=S.sub;
 $$('[data-n]').forEach(a=>{a.classList.toggle('on',a.dataset.n===view);const sp=$('span',a),x=t(a.dataset.n);sp?sp.textContent=x:a.textContent=x});
 const lg=$$('.logos img');lg[0].src=A.smp.logo;lg[1].src=A.sd.logo;$('link[rel=icon]').href=A.smp.logo;
 const nt=$('#notice');nt.hidden=!S.notice;nt.textContent=S.notice;$('#ft').textContent=S.footer;$('#vfit').textContent=t('fit');
 if(view==='home'){
  app.innerHTML=`<section class="hero"><h1>${esc(S.title)}</h1><p>${esc(S.sub)}</p></section>
  <h2 class="sec">${t('pick')}</h2>
  <div class="areas">${['smp','sd'].map(k=>`<a class="ac" href="#${k}" style="--c:var(--${k});--ci:var(--${k}i)"><img src="${esc(A[k].logo)}" alt=""><div><h3 style="font-size:17px">${esc(A[k].name)}</h3><small>${A[k].classes.length} ${t('kelas')}</small><span class="btn">${t('enter')} →</span></div></a>`).join('')}</div>
  ${S.how!==false?`<h2 class="sec">${t('howT')}</h2><div class="how"><div>${t('h1')}</div><div>${t('h2')}</div><div>${t('h3')}</div></div>`:''}`;
  return;
 }
 const a=A[view];if(cls&&!a.classes.some(x=>x.id===cls))cls='';
 const C=a.classes.find(x=>x.id===cls),L=C?a.subjects.filter(s=>s.cls===cls):[];
 const fo=c=>{const m=a.subjects.filter(s=>s.cls===c.id),o=m.filter(s=>stat(s)==='open'||stat(s)==='lock').length;return`<a class="fd" href="#${view}/${c.id}"><span class="fi">📁</span><b>${esc(c.name)}</b><small>${m.length} ${t('mapel')}</small>${o?`<span class="pill o">${o} ${t('avail')}</span>`:''}</a>`};
 app.innerHTML=`<div style="--c:var(--${view});--ci:var(--${view}i)"><a class="back" href="#${C?view:'home'}">← ${t('back')}</a>
 <div class="ahd"><img src="${esc(a.logo)}" alt=""><div><h1>${esc(C?C.name:a.name)}</h1><small>${esc(C?a.name:S.title+' · '+S.sub)}</small></div></div>
 ${a.info?`<p class="ainfo">${esc(a.info)}</p>`:''}
 ${C?`<div class="chips">${a.classes.map(x=>`<a href="#${view}/${x.id}"${x.id===cls?' class="on" aria-current="page"':''}>${esc(x.name)}</a>`).join('')}</div><p class="hint">${t('hint')}</p><div class="grid">${L.map(card).join('')||`<p class="empty-m">${t('none')}</p>`}</div>`:`<h2 class="sec">${t('pickc')}</h2><div class="fold">${a.classes.map(fo).join('')||`<p class="empty-m">${t('nocls')}</p>`}</div>`}</div>`;
}
function route(){const[h,c]=location.hash.slice(1).split('/');view=h==='smp'||h==='sd'?h:'home';cls=view==='home'?'':(c||'');scrollTo(0,0);render();const o=$('.chips a.on');o&&o.scrollIntoView({inline:'center',block:'nearest'})}

/* ---------- Penampil PDF ---------- */
let doc=null,pages=[],vz=1,rt,io,tasks=[],pd=0,pz=1;
const vs=()=>$('#vs'),setLd=h=>$('#vld').innerHTML=h;
const loadLib=()=>window.pdfjsLib?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src=PDFJS+'pdf.min.js';s.onload=()=>{pdfjsLib.GlobalWorkerOptions.workerSrc=PDFJS+'pdf.worker.min.js';ok()};s.onerror=no;document.head.appendChild(s)});
async function openPdf(s){
 vz=1;pages=[];$('#vw').hidden=false;lock();history.pushState({v:1},'');
 $('#vt').textContent=s.name+(s.grade?' · '+s.grade:'');$('#vdl').href=s.file;$('#vpg').innerHTML='';$('#vp').textContent='100%';setLd(t('load'));
 try{
  await loadLib();const task=pdfjsLib.getDocument({url:s.file});
  task.onProgress=p=>p.total&&setLd(t('load')+' '+Math.round(p.loaded/p.total*100)+'%');
  doc=await task.promise;
  for(let i=1;i<=doc.numPages;i++)pages.push(await doc.getPage(i));
  build();setLd('');
 }catch(e){setLd(`<div>${t('err')} <a href="${esc(s.file)}" target="_blank" rel="noopener">${t('tab')}</a>.</div>`)}
}
const baseW=()=>Math.min(vs().clientWidth-16,1100);
function build(){
 const box=$('#vpg');box.innerHTML=pages.map((_,i)=>`<div class="pg" data-i="${i}"><canvas></canvas></div>`).join('');
 size();io&&io.disconnect();
 io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&draw(+e.target.dataset.i)),{root:vs(),rootMargin:'900px 0px'});
 $$('.pg',box).forEach(d=>io.observe(d));
}
function size(){
 const w=baseW()*vz,k=$('#vpg').children;
 pages.forEach((p,i)=>{const v=p.getViewport({scale:1}),d=k[i];if(!d)return;d.style.width=w+'px';d.style.height=w*v.height/v.width+'px';d.dataset.r=''});
 $('#vp').textContent=Math.round(vz*100)+'%';
}
async function draw(i){
 const d=$('#vpg').children[i],p=pages[i];if(!d||!p)return;
 const w=Math.round(baseW()*vz);if(d.dataset.r==w)return;d.dataset.r=w;
 tasks[i]&&tasks[i].cancel();
 const v0=p.getViewport({scale:1}),sc=Math.min(w/v0.width*Math.min(devicePixelRatio||1,2),4096/v0.width),v=p.getViewport({scale:sc}),c=d.firstChild;
 c.width=v.width;c.height=v.height;
 const tk=p.render({canvasContext:c.getContext('2d'),viewport:v});tasks[i]=tk;
 try{await tk.promise}catch(e){d.dataset.r=''}
}
function zoom(z){
 if(!pages.length)return;z=Math.max(.5,Math.min(4,z));const s=vs(),r=s.scrollTop/(s.scrollHeight||1);
 vz=z;size();s.scrollTop=r*s.scrollHeight;clearTimeout(rt);
 rt=setTimeout(()=>$$('.pg').forEach(d=>{const b=d.getBoundingClientRect();if(b.bottom>-900&&b.top<innerHeight+900)draw(+d.dataset.i)}),140);
}
function closeV(){
 $('#vw').hidden=true;lock();io&&io.disconnect();tasks.forEach(x=>x&&x.cancel());tasks=[];pages=[];
 doc&&doc.destroy();doc=null;$('#vpg').innerHTML='';history.back();
}
const lock=()=>document.body.classList.toggle('lock',!$('#vw').hidden||!$('#ad').hidden);
const dist=e=>Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);
vs().addEventListener('touchstart',e=>{if(e.touches.length===2){pd=dist(e);pz=vz}},{passive:true});
vs().addEventListener('touchmove',e=>{if(e.touches.length===2&&pd){e.preventDefault();zoom(pz*dist(e)/pd)}},{passive:false});
vs().addEventListener('touchend',()=>{pd=0});
vs().addEventListener('wheel',e=>{if(e.ctrlKey){e.preventDefault();zoom(vz*(e.deltaY<0?1.1:.9))}},{passive:false});
$('#vx').onclick=closeV;
addEventListener('resize',()=>{if(pages.length){clearTimeout(rt);size();rt=setTimeout(()=>zoom(vz),200)}});
addEventListener('popstate',()=>{if(!$('#vw').hidden){history.pushState({v:1},'');if(confirm(t('closeq')))closeV()}});
addEventListener('beforeunload',e=>{if(dirty||!$('#vw').hidden){e.preventDefault();e.returnValue=''}});
addEventListener('hashchange',()=>{if($('#vw').hidden)route()});
addEventListener('keydown',e=>{
 if(!$('#vw').hidden){if(e.key==='+'||e.key==='=')zoom(vz*1.2);if(e.key==='-')zoom(vz/1.2)}
 else if(e.key==='Escape'&&!$('#md').hidden){const md=$('#md'),k=$('[data-k="0"]',md)||$('[data-k]',md);k?k.click():md.hidden=true}
});

/* ---------- GitHub (penyimpanan) ---------- */
function ghd(){const h=location.hostname,o=h.endsWith('github.io')?h.split('.')[0]:'',s=location.pathname.split('/')[1];return{owner:o,repo:s&&!s.includes('.')?s:(o?o+'.github.io':''),branch:'main',token:''}}
const ghs=()=>({...ghd(),...JSON.parse(localStorage.pas_gh||'{}')});
const ghc=()=>{const c=ghs();return c.token&&c.owner&&c.repo?c:null};
async function gh(path,method,body){
 const c=ghc(),r=await fetch(`https://api.github.com/repos/${c.owner}/${c.repo}/contents/${path}${method==='GET'?'?ref='+c.branch:''}`,{method,headers:{Authorization:'Bearer '+c.token,Accept:'application/vnd.github+json'},body:body&&JSON.stringify({...body,branch:c.branch})});
 if(r.status===404&&method==='GET')return null;
 if(!r.ok)throw new Error(r.status===401?'token salah atau kedaluwarsa':r.status===403?'token tidak punya izin tulis':r.status===422?'konflik versi, coba lagi':'kode '+r.status);
 return r.json();
}
const put=async(p,content,m)=>{const x=await gh(p,'GET');return gh(p,'PUT',{message:m,content,sha:x&&x.sha})};
const del=async p=>{const x=await gh(p,'GET');if(x)await gh(p,'DELETE',{message:'Hapus berkas lama',sha:x.sha})};
const b64t=s=>{let b='';new TextEncoder().encode(s).forEach(c=>b+=String.fromCharCode(c));return btoa(b)};
let tt;function toast(m,ms=3200){const e=$('#toast');e.textContent=m;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),ms)}
function mark(){dirty=true;const d=$('#dst');if(d){d.textContent='● Belum disimpan';d.className='dy'}}
async function save(q){
 await pend;
 const bad=probs().filter(x=>x.e);if(bad.length){await ask('Ada isian yang salah',bad.slice(0,8).map(x=>'• '+x.m).join('\n'),'Mengerti',false,true);const f=bad.find(x=>x.id);if(f){bad.forEach(x=>x.id&&shut.delete(x.id));ak=f.k;ac=f.c;tab='sub';adminRender();const e=$(`[data-sid="${f.id}"]`);e&&e.scrollIntoView({block:'center'})}return false}
 if(!ghc()){tab='git';adminRender();toast('Isi token GitHub dulu agar perubahan bisa disimpan.');return false}
 if(!q)toast('Menyimpan…',60000);
 try{
  await put('data/config.json',b64t(JSON.stringify(cfg)),'Perbarui pengaturan portal');
  for(const f of trash.splice(0))await del(f).catch(()=>{});
  dirty=false;localStorage.pas_cache=JSON.stringify(cfg);toast('✅ Tersimpan. Tampil untuk siswa dalam ±1 menit.',4500);
  if(!$('#ad').hidden)adminRender();
  return true;
 }catch(x){toast('Gagal menyimpan: '+x.message,5000);return false}
}

/* ---------- Panel admin ---------- */
const sha=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].map(x=>x.toString(16).padStart(2,'0')).join('');
const shut=new Set();let one=localStorage.pas_one==='1';
const STL={empty:'Belum ada PDF',on:'ON',off:'OFF'},ast=s=>!s.file?'empty':s.on&&s.th?'on':'off';
function ask(ti,msg,ok,danger,only){return new Promise(r=>{const m=$('#md');m.hidden=false;
 m.innerHTML=`<div class="mb" role="dialog" aria-modal="true"><h3>${esc(ti)}</h3><p class="note" style="white-space:pre-line">${esc(msg)}</p><div class="rw">${only?'':'<button type="button" class="btn g" data-k="0">Batal</button>'}<button type="button" class="btn${danger?' r':''}" style="flex:1" data-k="1">${esc(ok)}</button></div></div>`;
 m.onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;m.hidden=true;m.innerHTML='';m.onclick=null;r(b.dataset.k==='1')};
 $('[data-k]',m).focus()})}
function sch(s){
 const m=[];let e=0;
 if(!s.file)m.push(['wa','Belum ada PDF: soal belum bisa dibuka siswa.']);
 if(!s.th){if(s.on){e=1;m.push(['er','Soal ON tetapi token kosong.'])}else m.push(['wa','Token belum diisi.'])}
 if(s.on&&s.th)m.push(['ok','ON: siswa bisa membuka soal jika memasukkan token yang benar.']);
 if(!s.on)m.push(['wa','OFF: siswa tidak bisa membuka soal, walaupun sudah tahu token.']);
 return{e,h:m.map(([c,x])=>`<div class="fb ${c}">${esc(x)}</div>`).join('')}}
const sum=(s,v)=>(v.e?'⚠ Token kosong · ':'')+(s.file?'PDF terpasang':'Belum ada PDF')+' · '+(s.on?'ON':'OFF')+' · '+(s.th?'token terpasang':'tanpa token');
/* ---------- Geser untuk mengubah urutan mapel ---------- */
let dr=null;
function reorder(ids){const L=cfg.areas[ak].subjects,pos=[],cur=[];
 L.forEach((s,i)=>{if(s.cls===ac){pos.push(i);cur.push(s)}});
 const m=new Map(cur.map(s=>[s.id,s]));
 if(ids.length!==cur.length||ids.some(id=>!m.has(id)))return 0;
 if(ids.every((id,k)=>id===cur[k].id))return 1;
 ids.forEach((id,k)=>{L[pos[k]]=m.get(id)});return 2}
function place(){const{card,ph,box,oy,y}=dr;card.style.top=(y-oy)+'px';
 const sib=$$('.sr',box).filter(x=>x!==card);let ref=null;
 for(const s of sib){const b=s.getBoundingClientRect();if(y<b.top+b.height/2){ref=s;break}}
 if(ref)ref.before(ph);else if(sib.length)sib[sib.length-1].after(ph)}
function tick(){if(!dr)return;const H=innerHeight,y=dr.y;let d=0;
 if(y<130)d=-Math.min(24,Math.ceil((130-y)/6));else if(y>H-150)d=Math.min(24,Math.ceil((y-(H-150))/6));
 if(d){$('#ad').scrollTop+=d;place()}
 dr.raf=requestAnimationFrame(tick)}
function endDrag(){if(!dr)return;const{card,box,ph}=dr;cancelAnimationFrame(dr.raf);
 const ids=[];[...box.children].forEach(x=>{if(x===ph)ids.push(card.dataset.sid);else if(x!==card&&x.classList.contains('sr'))ids.push(x.dataset.sid)});
 ph.remove();['position','left','top','width','zIndex'].forEach(p=>{card.style[p]=''});card.classList.remove('lift');box.classList.remove('sorting');dr=null;
 if(reorder(ids)===2){mark();adminRender()}}
document.addEventListener('pointerdown',e=>{
 const h=e.target.closest&&e.target.closest('.dg');if(!h||(e.pointerType==='mouse'&&e.button!==0)||dr)return;
 e.preventDefault();const card=h.closest('.sr'),box=card.parentNode;box.classList.add('sorting');
 const r=card.getBoundingClientRect(),ph=document.createElement('div');ph.className='ph';ph.style.height=r.height+'px';card.before(ph);
 Object.assign(card.style,{position:'fixed',left:r.left+'px',top:r.top+'px',width:r.width+'px',zIndex:6});card.classList.add('lift');
 dr={card,box,ph,y:e.clientY,oy:Math.min(Math.max(e.clientY-r.top,0),r.height)};
 try{h.setPointerCapture(e.pointerId)}catch{}
 dr.raf=requestAnimationFrame(tick)});
document.addEventListener('pointermove',e=>{if(dr){dr.y=e.clientY;place()}});
document.addEventListener('pointerup',endDrag);document.addEventListener('pointercancel',endDrag);
function tog(b){const c=b.closest('.sr'),id=b.dataset.tog,op=shut.has(id);
 if(op){shut.delete(id);if(one)$$('.sr',c.parentNode).forEach(x=>{if(x!==c){shut.add(x.dataset.sid);x.classList.add('shut');$('.tg',x).setAttribute('aria-expanded','false')}})}else shut.add(id);
 c.classList.toggle('shut',shut.has(id));b.setAttribute('aria-expanded',String(!shut.has(id)));
 if(op&&one)c.scrollIntoView({block:'start'})}
function pv(c,s){const st=ast(s),b=$('.stc',c),v=sch(s);b.className='stc '+st;b.textContent=STL[st];$('.shn',c).textContent=s.name||'(tanpa nama)';$('.pv',c).innerHTML=v.h;$('.sum',c).textContent=sum(s,v);c.classList.toggle('bad',!!v.e)}
function probs(){const r=[];for(const k of['smp','sd']){const A=cfg.areas[k],K=k.toUpperCase();
 A.classes.forEach(c=>{if(!String(c.name).trim())r.push({e:1,m:`${K}: ada kelas tanpa nama.`})});
 A.subjects.forEach(s=>{const c=(A.classes.find(x=>x.id===s.cls)||{}).name||'?';
  if(!String(s.name).trim())r.push({e:1,m:`${K} · ${c}: ada mapel tanpa nama.`,id:s.id,k,c:s.cls});
  else if(s.on&&!s.th)r.push({e:1,m:`${K} · ${c} · ${s.name}: soal ON tetapi token kosong.`,id:s.id,k,c:s.cls})})}
 return r}
function login(){
 const m=$('#md');m.hidden=false;
 m.innerHTML=`<form class="mb" id="lf"><h3>🔐 Masuk Admin</h3>${pwf('pw','Password admin','current-password')}<div class="er" id="er"></div><div class="rw"><button type="button" class="btn g" data-act="mc">Batal</button><button class="btn" style="flex:1">Masuk</button></div></form>`;
 $('#pw').focus();
}
async function closeAdmin(){if(dirty&&!await ask('Tutup panel admin?','Ada perubahan yang belum disimpan ke GitHub.','Tutup tanpa menyimpan',true))return;$('#ad').hidden=true;lock();render()}
const fld=(l,p,v,x='')=>`<label>${l}<input type="text" data-p="${p}" value="${esc(v)}" ${x}></label>`;
function tSub(){
 const A=cfg.areas[ak],L=A.subjects;
 if(!A.classes.some(c=>c.id===ac))ac=(A.classes[0]||{}).id;
 const C=A.classes.find(c=>c.id===ac),opt=cid=>A.classes.map(c=>`<option value="${c.id}" ${c.id===cid?'selected':''}>${esc(c.name)}</option>`).join('');let n=0;
 const seg=`<div class="seg ar">${['smp','sd'].map(x=>`<button class="${x===ak?'on':''}" style="--c:var(--${x});--ci:var(--${x}i)" data-act="area" data-v="${x}">${x==='smp'?'SMP':'SD'}</button>`).join('')}</div>`;
 const cl=`<div class="bx"><b>📁 Daftar kelas (folder)</b>${A.classes.map((c,i)=>`<div class="fl"><input type="text" required style="flex:1;min-width:130px;width:auto" data-p="areas.${ak}.classes.${i}.name" value="${esc(c.name)}"><button class="btn sm g" data-act="cup" data-i="${i}" aria-label="Naikkan">↑</button><button class="btn sm g" data-act="cdn" data-i="${i}" aria-label="Turunkan">↓</button><button class="btn sm r" data-act="cdel" data-i="${i}" aria-label="Hapus kelas">🗑</button></div>`).join('')}<button class="btn sm" data-act="cadd" style="justify-self:start">＋ Tambah kelas</button><p class="note">Satu angkatan punya lebih dari satu kelas? Tambahkan kelas baru, misalnya "Kelas VII A" dan "Kelas VII B".</p></div>
 ${A.classes.length?`<div class="seg w">${A.classes.map(c=>`<button class="${c.id===ac?'on':''}" data-act="csel" data-v="${c.id}">${esc(c.name)}</button>`).join('')}</div>`:''}`;
 const ctx=`<div class="ctx" style="--c:var(--${ak});--ci:var(--${ak}i)"><b>Mengedit: ${ak.toUpperCase()}</b><span>›</span><b>${esc(C?C.name:'belum ada kelas')}</b><em>${L.filter(s=>s.cls===ac).length} mapel</em></div>`;
 const bar=L.some(s=>s.cls===ac)?`<div class="rw tgb"><button class="btn sm g" data-act="shutall">▴ Tutup semua</button><button class="btn sm g" data-act="openall">▾ Buka semua</button><label class="sw"><input type="checkbox" id="one" ${one?'checked':''}> Buka satu saja, yang lain otomatis menutup</label><p class="note" style="flex-basis:100%">Tahan ⋮⋮ di kiri mapel lalu geser untuk mengubah urutan. Urutan yang sama tampil untuk siswa setelah kamu menekan Simpan.</p></div>`:'';
 const acc=L.some(s=>s.cls===ac)?`<div class="bx"><b>🔑 Token dan ON/OFF untuk kelas ini</b><div class="rw"><button class="btn sm" data-act="allon">✅ ON semua</button><button class="btn sm r" data-act="alloff">⛔ OFF semua</button><button class="btn sm g" data-act="rndall">🎲 Acak semua token</button><button class="btn sm g" data-act="cpall">📋 Salin daftar token</button></div><div class="fl"><input type="text" id="btk" class="tki" placeholder="Token sama untuk semua mapel" maxlength="32" autocomplete="off" autocapitalize="characters" spellcheck="false" style="flex:1;min-width:150px;width:auto"><button class="btn sm" data-act="tkall">Terapkan</button></div><p class="note">Siswa hanya bisa membuka soal yang <b>ON</b> dan memasukkan token yang benar. Soal <b>OFF</b> tidak bisa dibuka walaupun tokennya sudah diketahui. Setelah mengubah, tekan Simpan.</p></div>`:'';
 const cards=L.map((s,i)=>{if(s.cls!==ac)return'';const P=`areas.${ak}.subjects.${i}.`,st=ast(s),v=sch(s),tv=tkGet(s);return`<section class="sr${v.e?' bad':''}${shut.has(s.id)?' shut':''}" data-sid="${s.id}" style="--c:var(--${ak});--ci:var(--${ak}i)">
 <div class="sh"><button type="button" class="dg" aria-label="Tahan dan geser untuk mengubah urutan" title="Tahan dan geser untuk mengubah urutan">⋮⋮</button><button type="button" class="tg" data-tog="${s.id}" aria-expanded="${!shut.has(s.id)}" aria-label="Buka atau tutup mapel"><span class="no">${++n}</span><b class="shn">${esc(s.name||'(tanpa nama)')}</b><span class="stc ${st}">${STL[st]}</span><span class="chv" aria-hidden="true">▴</span></button><span class="mv"><button class="btn sm g" data-act="up" data-i="${i}" aria-label="Naikkan urutan">↑</button><button class="btn sm g" data-act="down" data-i="${i}" aria-label="Turunkan urutan">↓</button></span></div><div class="sum">${esc(sum(s,v))}</div>
 <div class="sb s1"><div class="sl">Nama dan kelas</div><div class="r2"><label>Nama mapel<input type="text" required data-p="${P}name" value="${esc(s.name)}"></label><label>Kelas<select data-p="${P}cls">${opt(s.cls)}</select></label></div></div>
 <div class="sb s2"><div class="sl">File soal (PDF)</div><div class="fl"><span class="fb ${s.file?'ok':'wa'}">${s.file?'📄 PDF terpasang · '+(s.size/1048576).toFixed(2)+' MB':'Belum ada PDF'}</span><label class="btn sm">⬆ ${s.file?'Ganti':'Unggah'} PDF<input type="file" accept="application/pdf,.pdf" hidden data-up="${i}"></label>${s.file?`<button class="btn sm g" data-act="view" data-i="${i}">👁 Lihat</button>`:''}</div></div>
 <div class="sb s3"><div class="sl">Akses soal: token dan ON/OFF</div><button type="button" class="oo ${s.on?'on':'off'}" data-act="tgon" data-i="${i}" aria-pressed="${!!s.on}"><b>${s.on?'ON':'OFF'}</b><span>${s.on?'Siswa bisa membuka soal jika memasukkan token yang benar.':'Siswa tidak bisa membuka soal, walaupun sudah tahu token.'}</span></button>
  <label>Token soal<div class="fl"><input type="text" class="tki" data-tok="${i}" value="${esc(tv)}" placeholder="${esc(s.th&&!tv?'Token terpasang (tidak terlihat di perangkat ini)':'Ketik token, min. 4 karakter')}" maxlength="32" autocomplete="off" autocapitalize="characters" spellcheck="false" style="flex:1;min-width:140px;width:auto"><button type="button" class="btn sm" data-act="rnd" data-i="${i}">🎲 Acak</button><button type="button" class="btn sm g" data-act="cpt" data-i="${i}" ${tv?'':'disabled'}>📋 Salin</button></div></label><div class="pv">${v.h}</div></div>
 <div class="sb s4"><div class="sl">Hapus</div><div class="rw">${s.file?`<button class="btn sm r" data-act="rmf" data-i="${i}">Hapus PDF</button>`:''}<button class="btn sm r" data-act="del" data-i="${i}">🗑 Hapus mapel</button></div></div></section>`}).join('');
 return seg+cl+ctx+acc+bar+cards+`${ac?`<button class="btn" data-act="add">＋ Tambah mapel di kelas ini</button>`:''}${ac&&A.classes.length>1&&L.some(s=>s.cls===ac)?`<button class="btn g" data-act="cpy">Salin daftar mapel kelas ini ke kelas lain</button>`:''}<p class="note">Maksimal 5 MB per file PDF. Token disimpan di repository sebagai kode acak (bukan teks asli), jadi token asli hanya terlihat di perangkat tempat kamu mengisinya.</p>`;
}
function tThm(){
 const T=cfg.theme,C=[['p','Warna utama'],['a','Warna aksen'],['smp','Area SMP'],['sd','Area SD'],['bg','Latar (terang)'],['card','Kartu (terang)'],['tx','Teks (terang)']];
 return`<div class="bx"><b>Tema siap pakai</b><div class="pre">${PRE.map((x,i)=>`<button data-pre="${i}"><i style="background:${x.t.p}"></i><i style="background:${x.t.a}"></i>${x.n}</button>`).join('')}</div></div>
 <div class="bx"><b>Warna kustom</b><div class="cols">${C.map(([k,l])=>`<label>${l}<input type="color" data-p="theme.${k}" value="${T[k]}"></label>`).join('')}</div><p class="note">Warna latar, kartu, dan teks berlaku untuk mode terang. Mode gelap memakai warna gelap bawaan dengan warna utama & aksen yang sama.</p></div>
 <div class="bx"><label>Kelengkungan sudut: ${T.r}px<input type="range" min="0" max="28" data-t="num" data-p="theme.r" value="${T.r}"></label>
 <label>Jenis huruf<select data-p="theme.font">${[['sys','Standar perangkat (paling ringan)'],['round','Bulat modern'],['serif','Klasik berkaki']].map(([v,l])=>`<option value="${v}" ${T.font===v?'selected':''}>${l}</option>`).join('')}</select></label>
 <button class="btn g" data-act="rst">Kembalikan tema bawaan</button></div>`;
}
function tGen(){
 const S=cfg.site,A=cfg.areas;
 return`<div class="bx"><label>Judul utama<textarea data-p="site.title">${esc(S.title)}</textarea></label>${fld('Sub-judul (tahun pelajaran)','site.sub',S.sub)}${fld('Pengumuman (kosongkan jika tidak ada)','site.notice',S.notice)}${fld('Teks footer','site.footer',S.footer)}</div>
 <div class="bx">${fld('Nama area SMP','areas.smp.name',A.smp.name)}${fld('Nama area SD','areas.sd.name',A.sd.name)}<label>Info tambahan area SMP (tampil di atas daftar soal)<textarea data-p="areas.smp.info">${esc(A.smp.info)}</textarea></label><label>Info tambahan area SD (tampil di atas daftar soal)<textarea data-p="areas.sd.info">${esc(A.sd.info)}</textarea></label></div>
 <div class="bx"><b>Logo</b>${['smp','sd'].map(k=>`<div class="fl"><img src="${esc(A[k].logo)}" alt="" style="width:44px;height:44px;object-fit:contain"><span class="note">Logo ${k.toUpperCase()}</span><label class="btn sm" style="display:inline-flex;color:var(--pi)">⬆ Ganti logo<input type="file" accept="image/png,image/jpeg,image/webp" hidden data-logo="${k}"></label></div>`).join('')}<p class="note">PNG/JPG/WebP, maksimal 1 MB.</p>
 <label class="sw"><input type="checkbox" data-t="chk" data-p="site.how" ${S.how!==false?'checked':''}> Tampilkan bagian "Cara menggunakan" di beranda</label></div>`;
}
function tTxt(){
 return`<div class="seg">${['id','en'].map(x=>`<button class="${x===tl?'on':''}" data-act="tl" data-v="${x}">${x==='id'?'Bahasa Indonesia':'English'}</button>`).join('')}</div>
 <div class="bx"><p class="note">Ubah tulisan yang dilihat siswa untuk bahasa yang dipilih. Kosongkan kolom untuk kembali ke tulisan bawaan (tampil sebagai contoh di kolom).</p>${TK.map(([k,l])=>`<label>${l}<input type="text" data-p="text.${tl}.${k}" value="${esc((cfg.text[tl]||{})[k]||'')}" placeholder="${esc(I18[tl][k])}"></label>`).join('')}</div>`;
}
function tSec(){
 return`<div class="bx"><b>Ganti password admin</b>${pwf('pw0','Password lama','current-password')}${pwf('pw1','Password baru (min. 8 karakter)','new-password')}${pwf('pw2','Ulangi password baru','new-password')}<button class="btn" data-act="cpw">Simpan password baru</button>
 <p class="note">Password baru tersimpan di repository (sebagai kode acak, bukan teks asli), jadi berlaku di semua perangkat. Pakai kombinasi panjang yang sulit ditebak. Lupa password? Hapus baris <code>"pw"</code> di <code>data/config.json</code> lewat GitHub, maka password kembali ke bawaan.</p></div>`;
}
function tGit(){
 const c=ghs();
 return`<div class="bx"><b>Penyimpanan GitHub</b><p class="note">Soal dan pengaturan disimpan langsung ke repository ini. Token hanya tersimpan di browser perangkat admin.</p>
 ${[['owner','Username / organisasi GitHub','text'],['repo','Nama repository','text'],['branch','Branch','text'],['token','Personal Access Token (izin Contents: Read and write)','password']].map(([k,l,ty])=>`<label>${l}<input type="${ty}" data-g="${k}" value="${esc(c[k])}" autocomplete="off"></label>`).join('')}
 <div class="rw"><button class="btn" data-act="gts">Uji koneksi</button></div></div>`;
}
function adminRender(){
 const el=$('#ad'),y=el.scrollTop,T=[['sub','📚 Mapel & Soal'],['thm','🎨 Tema'],['gen','📝 Umum'],['txt','✏️ Teks'],['sec','🔐 Keamanan'],['git','🔗 Penyimpanan']],B={sub:tSub,thm:tThm,gen:tGen,txt:tTxt,sec:tSec,git:tGit};
 el.hidden=false;lock();
 el.innerHTML=`<div class="ahb"><b>⚙️ Panel Admin</b><span class="sp"></span><button class="btn sm g" data-act="out">Keluar admin</button><button class="ib" data-act="cl" title="Tutup panel" aria-label="Tutup panel">✕</button></div><div class="tabs">${T.map(([k,l])=>`<button class="${k===tab?'on':''}" data-tab="${k}">${l}</button>`).join('')}</div><div class="ab">${B[tab]()}</div><div class="sbar"><span id="dst" class="${dirty?'dy':''}">${dirty?'● Belum disimpan':'✓ Semua tersimpan'}</span><button class="btn" id="sv" data-act="save">💾 Simpan</button></div>`;
 el.scrollTop=y;
}
async function act(a,b){
 const L=cfg.areas[ak].subjects,i=+b.dataset.i,re=()=>{mark();adminRender();render()};
 switch(a){
  case'area':ak=b.dataset.v;adminRender();break;
  case'add':{const n=sub('Mapel baru',null,ac);L.push(n);if(one)L.forEach(x=>{if(x.cls===ac&&x.id!==n.id)shut.add(x.id)});re();const e=$(`[data-sid="${n.id}"]`);e&&e.scrollIntoView({block:'center'});break}
  case'del':if(await ask('Hapus mapel?',`"${L[i].name}" akan dihapus${L[i].file?' beserta file PDF-nya':''}.`,'Ya, hapus',true)){if(L[i].file)trash.push(L[i].file);L.splice(i,1);re()}break;
  case'up':case'down':{const d=a==='up'?-1:1;let j=i+d;while(j>=0&&j<L.length&&L[j].cls!==L[i].cls)j+=d;if(j>=0&&j<L.length){[L[i],L[j]]=[L[j],L[i]];re()}break}
  case'csel':ac=b.dataset.v;adminRender();break;
  case'shutall':L.forEach(s=>{if(s.cls===ac)shut.add(s.id)});adminRender();break;
  case'openall':L.forEach(s=>{if(s.cls===ac)shut.delete(s.id)});adminRender();break;
  case'cadd':{const id=ak+uid();cfg.areas[ak].classes.push({id,name:'Kelas baru'});ac=id;re();break}
  case'cup':case'cdn':{const C=cfg.areas[ak].classes,j=a==='cup'?i-1:i+1;if(j>=0&&j<C.length){[C[i],C[j]]=[C[j],C[i]];re()}break}
  case'cdel':{const A=cfg.areas[ak],c=A.classes[i],n=A.subjects.filter(s=>s.cls===c.id).length;
   if(await ask('Hapus kelas?',`"${c.name}"${n?` beserta ${n} mapel di dalamnya (termasuk file PDF-nya)`:''} akan dihapus.`,'Ya, hapus',true)){A.subjects.filter(s=>s.cls===c.id&&s.file).forEach(s=>trash.push(s.file));A.subjects=A.subjects.filter(s=>s.cls!==c.id);A.classes.splice(i,1);re()}break}
  case'tgon':{const s=L[i];if(s.on)s.on=false;else{const had=!!s.th;if(!await ensureTok(s))break;s.on=true;if(!had)toast('Token acak dibuat otomatis: '+tkGet(s),5000)}re();break}
  case'rnd':{const s=L[i];if(s.th&&!await ask('Ganti token?','Token lama tidak berlaku lagi. Beri tahu siswa token yang baru.','Ya, acak token baru'))break;try{await setTok(s,rtok())}catch{toast('Buka situs lewat https agar token bisa dibuat.',4500);break}re();break}
  case'cpt':cp(tkGet(L[i]));break;
  case'allon':{const T=L.filter(s=>s.cls===ac&&s.file);if(!T.length){toast('Belum ada mapel yang punya PDF di kelas ini.');break}
   if(!await ask('ON-kan semua?',`${T.length} mapel berPDF di kelas ini akan di-ON-kan. Yang belum punya token dibuatkan token acak.`,'Ya, ON semua'))break;
   for(const s of T){if(!await ensureTok(s))break;s.on=true}re();break}
  case'alloff':L.forEach(s=>{if(s.cls===ac)s.on=false});toast('Semua mapel kelas ini di-OFF-kan. Tekan Simpan.',3500);re();break;
  case'rndall':{const T=L.filter(s=>s.cls===ac);if(!await ask('Acak semua token?','Token lama semua mapel di kelas ini tidak berlaku lagi.','Ya, acak semua'))break;
   try{for(const s of T)await setTok(s,rtok())}catch{toast('Buka situs lewat https agar token bisa dibuat.',4500);break}re();break}
  case'tkall':{const v=ntok($('#btk').value),T=L.filter(s=>s.cls===ac);if(v.length<4){toast('Token minimal 4 karakter.');break}
   if(!await ask('Samakan token?',`Semua ${T.length} mapel di kelas ini memakai token yang sama: ${v}`,'Ya, terapkan'))break;
   try{for(const s of T)await setTok(s,v)}catch{toast('Buka situs lewat https agar token bisa disimpan.',4500);break}re();break}
  case'cpall':{const A=cfg.areas[ak],T=A.subjects.filter(s=>s.cls===ac&&tkGet(s)).map(s=>`${s.name}: ${tkGet(s)}${s.on?'':' (OFF)'}`);
   if(!T.length){toast('Belum ada token yang terlihat di perangkat ini.');break}cp(((A.classes.find(c=>c.id===ac)||{}).name||'')+'\n'+T.join('\n'));break}
  case'cpy':{const A=cfg.areas[ak],src=A.subjects.filter(s=>s.cls===ac);
   if(!await ask('Salin daftar mapel?','Nama mapel disalin ke semua kelas lain di area ini. File PDF dan token tidak ikut disalin (semua OFF).','Ya, salin'))break;
   let n=0;A.classes.forEach(c=>{if(c.id!==ac)src.forEach(s=>{if(!A.subjects.some(x=>x.cls===c.id&&x.name===s.name)){A.subjects.push(sub(s.name,null,c.id));n++}})});
   toast(n?`✅ ${n} mapel disalin ke kelas lain (tanpa PDF).`:'Semua kelas lain sudah punya mapel ini.',4000);re();break}
  case'rmf':if(await ask('Hapus file PDF?',`File soal "${L[i].name}" dihapus. Siswa tidak bisa membuka soal ini sampai PDF baru diunggah.`,'Ya, hapus PDF',true)){trash.push(L[i].file);L[i].file='';L[i].size=0;re()}break;
  case'view':openPdf(L[i]);break;
  case'save':save();break;
  case'cl':await closeAdmin();break;
  case'out':if(dirty&&!await ask('Keluar admin?','Ada perubahan yang belum disimpan.','Keluar tanpa menyimpan',true))break;dirty=false;sessionStorage.removeItem('pas_adm');isAdmin=false;$('#ad').hidden=true;lock();render();break;
  case'mc':$('#md').hidden=true;break;
  case'tl':tl=b.dataset.v;adminRender();break;
  case'cpw':{const o=$('#pw0').value,n=$('#pw1').value,c=$('#pw2').value;
   if(await sha(o)!==pwh())return toast('Password lama salah.');
   if(n.length<8)return toast('Password baru minimal 8 karakter.');
   if(n!==c)return toast('Konfirmasi password tidak sama.');
   if(!ghc())return toast('Isi token GitHub dulu agar password baru tersimpan.');
   const old=cfg.pw;cfg.pw=await sha(n);
   if(await save(true))toast('✅ Password admin berhasil diganti.',4500);else cfg.pw=old;break}
  case'rst':if(await ask('Kembalikan tema bawaan?','Semua warna kembali ke pengaturan awal.','Ya, kembalikan',true)){cfg.theme={...DEF.theme};mark();applyTheme();adminRender();render()}break;
  case'gts':{const c=ghs();try{const r=await fetch(`https://api.github.com/repos/${c.owner}/${c.repo}`,{headers:{Authorization:'Bearer '+c.token}}),j=await r.json();toast(!r.ok?'❌ '+(j.message||r.status):j.permissions&&!j.permissions.push?'⚠️ Terhubung, tetapi tanpa izin tulis':'✅ Terhubung ke '+c.owner+'/'+c.repo,4500)}catch{toast('❌ Tidak ada koneksi internet')}break}
 }
}

/* ---------- Event global ---------- */
document.addEventListener('click',e=>{
 let b;const q=s=>b=e.target.closest(s);
 if(q('[data-eye]')){const i=$('#'+b.dataset.eye),h=i.type==='password';i.type=h?'text':'password';b.innerHTML=h?EYE:EYEX}
 else if(q('[data-tog]'))tog(b);
 else if(q('[data-open]'))openSbj(b.dataset.open)
 else if(q('[data-gr]')){grade=b.dataset.gr;render()}
 else if(q('[data-z]')){const z=b.dataset.z;zoom(z==='0'?1:vz*(z==='+'?1.25:.8))}
 else if(q('[data-pre]')){Object.assign(cfg.theme,PRE[+b.dataset.pre].t);mark();applyTheme();adminRender();render()}
 else if(q('[data-tab]')){tab=b.dataset.tab;adminRender()}
 else if(q('[data-act]'))act(b.dataset.act,b);
});
document.addEventListener('input',e=>{
 const el=e.target;
 if(el.dataset.g){const c=JSON.parse(localStorage.pas_gh||'{}');c[el.dataset.g]=el.value.trim();localStorage.pas_gh=JSON.stringify(c);return}
 const p=el.dataset.p;if(!p)return;
 let v=el.type==='checkbox'?el.checked:el.value;
 if(el.dataset.t==='num')v=+v;
 const k=p.split('.'),l=k.pop();let o=cfg;k.forEach(x=>o=o[x]);o[l]=v;
 mark();if(p.startsWith('theme'))applyTheme();render();if(p.endsWith('.cls'))adminRender();else{const c=el.closest('.sr');if(c&&o.id)pv(c,o)}
 if(p==='theme.r'){const lb=el.closest('label');lb.firstChild.textContent='Kelengkungan sudut: '+v+'px'}
});
const rd=f=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result.split(',')[1]);r.onerror=no;r.readAsDataURL(f)});
document.addEventListener('change',async e=>{
 const el=e.target;
 if(el.id==='lang'){lang=el.value;localStorage.pas_lang=lang;render();return}
 if(el.id==='one'){one=el.checked;localStorage.pas_one=one?'1':'0';return}
 if(el.dataset.tok!==undefined){
  const s=cfg.areas[ak].subjects[+el.dataset.tok],v=ntok(el.value);
  pend=(async()=>{
   if(!v){if(s.on){toast('Token tidak boleh kosong saat soal ON. Matikan dulu atau isi token baru.',4500);adminRender();return}
    if(s.th){s.th='';tkSet(s,'');mark();adminRender();render()}return}
   if(v.length<4){toast('Token minimal 4 karakter.');adminRender();return}
   try{await setTok(s,v)}catch{toast('Buka situs lewat https agar token bisa disimpan.',4500);adminRender();return}
   mark();adminRender();render()})();
  return}
 if(el.dataset.logo){
  const k=el.dataset.logo,f=el.files[0];el.value='';if(!f)return;
  if(!/^image\/(png|jpeg|webp)$/.test(f.type))return toast('Logo harus berformat PNG, JPG, atau WebP.');
  if(f.size>1048576)return toast('Logo maksimal 1 MB.');
  if(!ghc()){tab='git';adminRender();return toast('Isi token GitHub dulu agar logo bisa diunggah.')}
  toast('Mengunggah logo…',90000);
  try{const ext=f.type==='image/png'?'png':f.type==='image/webp'?'webp':'jpg',path=`assets/logo-${k}-${uid()}.${ext}`;await put(path,await rd(f),'Ganti logo '+k.toUpperCase());
   const o=cfg.areas[k].logo;if(/^assets\/logo-\w+-\w+\./.test(o))trash.push(o);cfg.areas[k].logo=path;mark();await save(true);adminRender();render()}catch(x){toast('Gagal mengunggah logo: '+x.message,5000)}
  return;
 }
 if(el.dataset.up===undefined)return;
 const f=el.files[0];el.value='';if(!f)return;
 if(f.type!=='application/pdf'&&!/\.pdf$/i.test(f.name))return toast('File harus berformat PDF.');
 if(f.size>5*1048576)return toast(`Ukuran file ${(f.size/1048576).toFixed(1)} MB. Maksimal 5 MB per file.`,4500);
 if(!ghc()){tab='git';adminRender();return toast('Isi token GitHub dulu agar file bisa diunggah.')}
 const s=cfg.areas[ak].subjects[+el.dataset.up];toast('Mengunggah… jangan tutup halaman.',90000);
 try{
  const b=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result.split(',')[1]);r.onerror=no;r.readAsDataURL(f)});
  const path=`pdf/${ak}-${s.id}-${uid()}.pdf`;await put(path,b,'Unggah soal: '+s.name);
  if(s.file)trash.push(s.file);s.file=path;s.size=f.size;mark();await save(true);adminRender();render();
 }catch(x){toast('Gagal mengunggah: '+x.message,5000)}
});
document.addEventListener('submit',async e=>{
 if(e.target.id==='tf'){e.preventDefault();return unlock()}
 if(e.target.id!=='lf')return;e.preventDefault();
 let h='';try{h=await sha($('#pw').value)}catch{return $('#er').textContent='Buka situs lewat https agar login berfungsi.'}
 await ready;h=await sha($('#pw').value);
 if(h===pwh()){isAdmin=true;sessionStorage.pas_adm='1';$('#md').hidden=true;render();adminRender()}else $('#er').textContent='Password salah.';
});
$('#adm').onclick=()=>isAdmin?adminRender():login();
$('#mode').onclick=()=>{localStorage.pas_mode=dk()?'light':'dark';applyTheme()};
$('#lang').value=lang;

/* ---------- Mulai ---------- */
async function load(first){
 let ch=!!first;
 try{
  const ab=new AbortController(),to=setTimeout(()=>ab.abort(),9000),r=await fetch('data/config.json?_='+Date.now(),{cache:'no-store',signal:ab.signal});clearTimeout(to);
  if(r.ok){const j=await r.json();if(!dirty&&$('#ad').hidden){const a=JSON.stringify(cfg);merge(j);localStorage.pas_cache=JSON.stringify(cfg);ch=ch||a!==JSON.stringify(cfg)}}
 }catch(e){}
 if(ch&&!dirty){applyTheme();render()}
}
const ready=(async function init(){
 try{const c=localStorage.pas_cache;c&&merge(JSON.parse(c))}catch{}
 applyTheme();route();await load(true);
})();
setInterval(()=>{if(!document.hidden)load()},45000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)load()});
