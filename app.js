{
/* ============ utilities ============ */
const $=i=>document.getElementById(i);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const st={get(k,d){try{const v=localStorage.getItem('yaqeen.'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('yaqeen.'+k,JSON.stringify(v))}catch(e){}}};
const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const pad3=n=>String(n).padStart(3,'0');
const dkey=(d=new Date())=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
const META=window.EMBED.meta,QE=window.EMBED.q;
const NV=window.Native||{},NATIVE=!!NV.isNative,LN=NV.LocalNotifications,GEO=NV.Geolocation;
function toast(m,ms=3200){const t=$('toast');t.textContent=m;t.hidden=false;clearTimeout(toast.h);toast.h=setTimeout(()=>t.hidden=true,ms)}
const buzz=ms=>{try{navigator.vibrate&&navigator.vibrate(ms)}catch(e){}};

/* ============ icons + navigation ============ */
const P_=(d)=>`<path d="${d}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>`;
const IC={
 home:P_('M4 11l8-7 8 7v9h-5v-6H9v6H4z'),
 quran:P_('M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2zm0 0v14'),
 listen:P_('M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H4zM17 14h3v6h-3z'),
 prayer:P_('M12 3c3 2 5 4.5 5 8v9H7v-9c0-3.5 2-6 5-8zM4 20h16M12 14v6'),
 qibla:'<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.9"/>'+P_('M12 5l3 8-3-1.5L9 13z'),
 adhkar:P_('M16 4a8 8 0 1 0 4 12A9 9 0 0 1 16 4z'),
 tasbeeh:'<circle cx="12" cy="5" r="2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.5" cy="8.5" r="2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.5" cy="15" r="2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="6.5" cy="8.5" r="2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="6.5" cy="15" r="2" fill="none" stroke="currentColor" stroke-width="1.8"/>'+P_('M12 17v5'),
 tafsir:P_('M5 4h10l4 4v12H5zM15 4v4h4M8 12h8M8 16h5'),
 tracker:P_('M4 12l4 4 8-9M14 18h6M14 14h6'),
 learn:P_('M4 5c3-1 5.5-.5 8 1.5C14.5 4.5 17 4 20 5v13c-3-1-5.5-.5-8 1.5C9.5 17.5 7 17 4 18zM12 6.5v13'),
 quiz:P_('M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3zM10.6 8.6a1.6 1.6 0 1 1 2.2 1.5c-.5.3-.8.7-.8 1.3'),
 contact:P_('M4 5h16v11H9l-5 4zM8 9h8M8 12h5'),
 calendar:P_('M4 6h16v14H4zM4 10h16M8 3v5M16 3v5')+'<path d="M15.5 13.5a2.5 2.5 0 1 0 0 4 3 3 0 1 1 0-4z" fill="currentColor"/>'
};
const svg=k=>`<svg viewBox="0 0 24 24">${IC[k]}</svg>`;
const TOP=[['home','الرئيسية'],['quran','القرآن'],['listen','الاستماع'],['prayer','المواقيت'],['qibla','القبلة'],['adhkar','الأذكار'],['tasbeeh','السبحة'],['tafsir','التفسير'],['tracker','العبادات'],['calendar','التقويم'],['learn','تعلّم'],['contact','تواصل']];
const BOT=[['home','الرئيسية'],['quran','القرآن'],['prayer','الصلاة'],['adhkar','الأذكار'],['tasbeeh','السبحة'],['contact','تواصل']];
$('tnav').innerHTML=TOP.map(([k,t])=>`<a href="#${k}" data-k="${k}">${t}</a>`).join('');
$('bnav').innerHTML=BOT.map(([k,t])=>`<a href="#${k}" data-k="${k}">${svg(k)}${t}</a>`).join('');
const SECS=[['quran','القرآن الكريم','قراءة بالرسم العثماني'],['listen','الاستماع','بأصوات كبار القرّاء'],['prayer','مواقيت الصلاة','والأذان حسب موقعك'],['qibla','اتجاه القبلة','بوصلة حيّة'],['adhkar','أذكار الصباح والمساء','بعدّاد لكل ذكر'],['tasbeeh','السبحة الإلكترونية','عدّاد بأهداف'],['tafsir','التفسير والتدبر','الميسر وتأملاتك'],['tracker','متابعة العبادات','يومك خطوة بخطوة'],['calendar','التقويم الهجري','والمناسبات'],['learn','دروس كل يوم','رحلة جزء عمّ'],['quiz','اختبر معلوماتك','أسئلة جديدة كل يوم']];
$('hSec').innerHTML=SECS.map(([k,t,s])=>`<a href="#${k}">${svg(k)}<b>${t}</b><span>${s}</span></a>`).join('');

/* ============ Quran data ============ */
let Q=null,qp=null;
function loadQ(onProg){
  if(Q)return Promise.resolve(Q);if(qp)return qp;
  qp=(async()=>{const r=await fetch('quran.json');
    if(!r.body){Q=await r.json();return Q}
    const rd=r.body.getReader(),parts=[];let n=0;
    for(;;){const {done,value}=await rd.read();if(done)break;parts.push(value);n+=value.length;onProg&&onProg(n)}
    const all=new Uint8Array(n);let o=0;for(const p of parts){all.set(p,o);o+=p.length}
    Q=JSON.parse(new TextDecoder().decode(all));return Q})();
  qp.catch(()=>{qp=null});return qp;
}
const norm=s=>s.replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u08F0-\u08F2\u0640]/g,'').replace(/[ٱأإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي');
const PLAYI='<svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z" fill="currentColor"/></svg>',PAUSEI='<svg viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>';
const surahCard=(i,href,play)=>{const m=META[i];return `<div class="sr"><a href="${href}"><span class="num">${ar(i+1)}</span><div><b>سورة ${esc(m[0])}</b><span>${m[1]==='k'?'مكية':'مدنية'} · ${ar(m[2])} آية</span></div></a>${play?`<button class="pl${PL.s===i+1&&!qa.paused?' on':''}" data-play="${i+1}" aria-label="استماع لسورة ${esc(m[0])}">${PL.s===i+1&&!qa.paused?PAUSEI:PLAYI}</button>`:''}</div>`};

/* ============ Quran index & search ============ */
let qf='all';
function drawGrid(filter=''){
  const f=norm(filter.trim());
  $('qGrid').innerHTML=META.map((m,i)=>i).filter(i=>(qf==='all'||META[i][1]===qf)&&(!f||norm(META[i][0]).includes(f))).map(i=>surahCard(i,'#surah-'+(i+1),true)).join('')||'<p>لا توجد سورة بهذا الاسم.</p>';
}
$('qTabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;qf=b.dataset.f;$('qTabs').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));$('qRes').hidden=true;$('qGrid').hidden=false;drawGrid($('sIn').value)});
$('sIn').addEventListener('input',()=>{$('qRes').hidden=true;$('qGrid').hidden=false;drawGrid($('sIn').value)});
let pendingAyah=null;
$('sForm').addEventListener('submit',async e=>{
  e.preventDefault();const term=$('sIn').value.trim(),f=norm(term);
  if(f.length<2){drawGrid(term);return}
  $('qRes').hidden=false;$('qGrid').hidden=META.some(m=>norm(m[0]).includes(f));
  $('qRes').innerHTML='<p>جارٍ البحث في الآيات…</p>';
  let data;try{data=await loadQ(n=>{$('qRes').innerHTML=`<p>جارٍ تحميل المصحف… ${ar(Math.round(n/1024))} ك.ب</p>`})}catch(x){$('qRes').innerHTML='<p>تعذّر تحميل المصحف.</p>';return}
  const out=[];data.forEach((s,si)=>s[3].forEach((v,vi)=>{if(out.length<200&&norm(v).includes(f))out.push([si,vi,v])}));
  $('qRes').innerHTML=`<p><b>${ar(out.length)}${out.length===200?'+':''}</b> نتيجة في الآيات لـ «${esc(term)}»</p>`+out.map(([si,vi,v])=>`<a href="#surah-${si+1}" data-s="${si+1}" data-a="${vi}"><small>${esc(data[si][0])} · ${ar(vi+1)}</small><div class="q">${esc(v)}</div></a>`).join('');
});
$('qRes').addEventListener('click',e=>{const a=e.target.closest('a[data-a]');if(a)pendingAyah={s:+a.dataset.s,a:+a.dataset.a}});

/* ============ Mushaf reader: 604 pages, swipe left/right ============ */
const PG=window.PAGES.p.map(([s,a])=>[s,a-1]),JZ=window.PAGES.j.map(([s,a])=>[s,a-1]);
const cmpA=(s1,a1,s2,a2)=>s1-s2||a1-a2;
function findIn(L,s,a){let lo=0,hi=L.length-1;while(lo<hi){const m=(lo+hi+1)>>1;if(cmpA(L[m][0],L[m][1],s,a)<=0)lo=m;else hi=m-1}return lo+1}
const pageOf=(s,a)=>findIn(PG,s,a),juzOf=(s,a)=>findIn(JZ,s,a);
function ayahsOf(p){const out=[];let [s,a]=PG[p-1];const end=PG[p]||[115,0];while(cmpA(s,a,end[0],end[1])<0){out.push([s,a]);a++;if(a>=META[s-1][2]){s++;a=0;if(s>114)break}}return out}
let curP=1,curS=1,cur=1,selA=null,flash=null,flipDir='',fs=st.get('fs',26);
const applyFs=()=>document.documentElement.style.setProperty('--fs',fs+'px');applyFs();
$('fsUp').onclick=()=>{fs=Math.min(44,fs+2);st.set('fs',fs);applyFs()};
$('fsDn').onclick=()=>{fs=Math.max(18,fs-2);st.set('fs',fs);applyFs()};
const getMark=()=>{const l=st.get('last',null);if(l&&l.p==null)l.p=pageOf(l.s,l.a);return l};
const SPREAD=()=>innerWidth>=980,RM=matchMedia('(prefers-reduced-motion: reduce)');
const spreadOf=p=>{const r=p%2?p:p-1;return[r,Math.min(604,r+1)]};
function goPage(p,dir){p=Math.min(604,Math.max(1,p));flipDir=dir||'';if(location.hash==='#page-'+p)renderPage(p);else location.replace('#page-'+p)}
function pageHTML(p,data,side){
  if(!p)return `<div class="pg blank ${side}"></div>`;
  const list=ayahsOf(p),mk=getMark(),notes=st.get('notes',{});let html='',open=false;
  const close=()=>{if(open){html+='</div>';open=false}};
  for(const [s,a] of list){
    if(a===0){close();html+=`<div class="sname"><span>سورة ${esc(META[s-1][0])}</span></div>`+(s!==1&&s!==9?'<div class="basm">بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ</div>':'')}
    if(!open){html+='<div class="text">';open=true}
    const cls=(mk&&mk.s===s&&mk.a===a?' last':'')+(flash&&flash.s===s&&flash.a===a?' flash':'');
    html+=`<span class="ay${cls}" data-s="${s}" data-i="${a}">${esc(data[s-1][3][a])}<span class="an">${ar(a+1)}</span>${notes[s+':'+a]?'<span class="nt">✎</span>':''}</span> `;
  }
  close();
  const sn=[...new Set(list.map(x=>x[0]))].map(s=>'سورة '+META[s-1][0]).join(' · ');
  return `<div class="pg mushaf q ${side}${p<3?' open':''}" data-p="${p}">${mk&&mk.p===p?'<i class="ribbon" title="علامة القراءة"></i>':''}<div class="frm"><div class="pgh"><span>${esc(sn)}</span><span>الجزء ${ar(juzOf(list[0][0],list[0][1]))}</span></div><div class="pgc">${html}</div><div class="pfoot"><span>${ar(p)}</span></div></div></div>`;
}
const sideOf=(n,two)=>two?(n%2?'r':'l'):'one';
function bookHTML(p,data){const two=SPREAD();
  const pages=two?spreadOf(p).filter((n,i,a)=>a.indexOf(n)===i):[p];
  return `<div class="book ${two?'two':'one'}${flipDir?' go-'+flipDir:''}"><div class="base">${pages.map(n=>pageHTML(n,data,sideOf(n,two))).join('')}</div><i class="grab" data-d="next" title="اسحب لتقليب الصفحة"></i><i class="grab" data-d="prev" title="اسحب للصفحة السابقة"></i></div>`}
async function renderPage(p){
  curP=p;selA=null;$('aBar').hidden=true;
  const list=ayahsOf(p),surahs=[...new Set(list.map(x=>x[0]))];
  if(!surahs.includes(curS))curS=list[0][0];cur=curS;
  st.set('lastPage',p);
  const two=SPREAD(),[r,l]=spreadOf(p),pl=two&&l!==r?`${ar(r)}–${ar(l)}`:ar(p);
  $('rName').textContent='سورة '+META[curS-1][0];
  $('rInfo').textContent=`الجزء ${ar(juzOf(list[0][0],list[0][1]))} · صفحة ${pl}`;
  $('rTf').href='#tafsir-'+curS;
  $('goL').textContent='اذهب للآية في سورة '+META[curS-1][0];$('goIn').max=META[curS-1][2];$('goIn').placeholder='١ – '+ar(META[curS-1][2]);
  $('pNum').textContent=`صفحة ${pl} من ٦٠٤`;$('pPrev').disabled=turnTarget('prev')==null;$('pNext').disabled=turnTarget('next')==null;
  syncReaderPlay();syncMarkBtn();
  if(!Q)$('rBody').innerHTML='<div class="loading" id="rLoad">جارٍ تحميل المصحف…</div>';
  let data;try{data=await loadQ(b=>{const l=$('rLoad');if(l)l.textContent=`جارٍ تحميل المصحف… ${ar(Math.round(b/1024))} من ${ar(1320)} ك.ب`})}
  catch(e){$('rBody').innerHTML='<div class="loading">تعذّر تحميل المصحف. حدّث الصفحة وحاول مرة أخرى.</div>';return}
  if(curP!==p)return;
  FL=null;$('rBody').innerHTML=bookHTML(p,data);
  flipDir='';if(M.on)markPlaying();
  const f=flash&&$('rBody').querySelector('.ay.flash');flash=null;
  if(f)f.scrollIntoView({block:'center'});else scrollTo(0,0);
}
/* ===== page turning like a real mushaf (the left page turns over to the right) ===== */
let FL=null,dg=null,noClick=0,wasTwo=SPREAD();
function turnTarget(dir){const[r]=spreadOf(curP);
  if(SPREAD())return dir==='next'?(r+2<=604?r+2:null):(r-2>=1?r-2:null);
  return dir==='next'?(curP<604?curP+1:null):(curP>1?curP-1:null)}
function flipSetup(dir){
  const book=$('rBody').querySelector('.book');if(FL||!Q||!book||RM.matches)return false;
  const target=turnTarget(dir);if(target==null)return false;
  const two=SPREAD(),[r]=spreadOf(curP);let base,front,back,origin,from,to,half;
  if(two){if(dir==='next'){base=[r,r+3];front=r+1;back=r+2;origin='right';from=0;to=180;half='l'}
          else{base=[r-2,r+1];front=r;back=r-1;origin='left';from=0;to=-180;half='r'}}
  else{if(dir==='next'){base=[curP+1];front=curP;back=0;origin='right';from=0;to=180}
       else{base=[curP];front=curP-1;back=0;origin='right';from=180;to=0}half='f'}
  const ph=n=>pageHTML(n>604?0:n,Q,sideOf(n,two));
  book.classList.remove('go-next','go-prev');
  book.innerHTML=`<div class="base">${base.map(ph).join('')}</div><div class="leaf ${half}" style="transform-origin:${origin} center"><div class="face f">${ph(front)}</div><div class="face b">${back?ph(back):`<div class="pg blank ${two?'r':'one'}"></div>`}</div></div>`;
  const H=Math.max(...[...book.querySelectorAll('.pg')].map(x=>x.offsetHeight));
  book.style.setProperty('--H',H+'px');book.style.setProperty('--sd',origin==='right'?'left':'right');book.classList.add('flipping');
  $('aBar').hidden=true;
  FL={dir,target,from,to,t:0,book,leaf:book.querySelector('.leaf'),w:Math.max(120,two?book.clientWidth:book.clientWidth)};
  flipSet(0);return true;
}
function flipSet(t){FL.t=t;const a=FL.from+(FL.to-FL.from)*(Math.acos(1-2*t)/Math.PI);
  FL.leaf.style.transform=`rotateY(${a.toFixed(2)}deg)`;FL.book.style.setProperty('--s',Math.abs(Math.sin(a*Math.PI/180)).toFixed(3))}
function flipEnd(done){const L=FL;if(!L)return;const t0=L.t,t1=done?1:0,dur=Math.max(160,620*Math.abs(t1-t0)),st0=performance.now();
  const ease=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
  const step=now=>{if(FL!==L)return;const k=Math.min(1,(now-st0)/dur);flipSet(t0+(t1-t0)*ease(k));
    if(k<1)return requestAnimationFrame(step);
    if(done){goPage(L.target)}else{renderPage(curP)}};
  requestAnimationFrame(step)}
function turn(dir){if(FL)return;const t=turnTarget(dir);if(t==null)return;
  if(flipSetup(dir))flipEnd(true);else goPage(t,dir)}
$('rBody').addEventListener('pointerdown',e=>{if(FL||!e.isPrimary||(e.pointerType==='mouse'&&e.button!==0))return;
  const b=e.target.closest('.book');if(!b)return;let forced=null;
  if(e.pointerType==='mouse'){const g=e.target.closest('.grab');if(!g)return;forced=g.dataset.d;e.preventDefault()}
  dg={id:e.pointerId,x:e.clientX,y:e.clientY,dir:null,forced,h:[[e.timeStamp,e.clientX]]};
  if(forced)try{e.target.setPointerCapture(e.pointerId)}catch(x){}});
addEventListener('pointermove',e=>{if(!dg||e.pointerId!==dg.id)return;const dx=e.clientX-dg.x,dy=e.clientY-dg.y;
  if(!dg.dir){if(Math.hypot(dx,dy)<10)return;
    if(dg.forced)dg.dir=dg.forced;else{if(Math.abs(dx)<Math.abs(dy)*1.3){dg=null;return}dg.dir=dx>0?'next':'prev'}
    if(!flipSetup(dg.dir)){dg=null;return}}
  flipSet(Math.max(0,Math.min(1,(dg.dir==='next'?dx:-dx)/FL.w)));
  dg.h.push([e.timeStamp,e.clientX]);if(dg.h.length>6)dg.h.shift()});
addEventListener('pointerup',e=>{if(!dg||e.pointerId!==dg.id)return;const d=dg;dg=null;if(!d.dir||!FL)return;
  const[t0,x0]=d.h[0],[t1,x1]=d.h[d.h.length-1],v=(x1-x0)/Math.max(1,t1-t0)*(d.dir==='next'?1:-1);
  noClick=performance.now();flipEnd(FL.t>.35||(v>.3&&FL.t>.03))});
addEventListener('pointercancel',e=>{if(dg&&e.pointerId===dg.id){if(dg.dir&&FL)flipEnd(false);dg=null}});
addEventListener('resize',()=>{const t=SPREAD();if(t!==wasTwo){wasTwo=t;if(view()==='surah'&&!FL)renderPage(curP)}});
function openSurahRoute(n){
  let s=n,a=0;if(pendingAyah){s=pendingAyah.s;a=pendingAyah.a;flash={s,a};pendingAyah=null}
  curS=s;location.replace('#page-'+pageOf(s,a));
}
function openSurah(n){if(view()==='surah')renderPage(curP)}
/* select an ayah */
$('rBody').addEventListener('click',e=>{
  if(FL||performance.now()-noClick<400)return;const a=e.target.closest('.ay');if(!a)return;
  $('rBody').querySelectorAll('.ay.sel').forEach(x=>x.classList.remove('sel'));
  a.classList.add('sel');selA={s:+a.dataset.s,a:+a.dataset.i};
  $('aBarT').textContent=`سورة ${META[selA.s-1][0]} · الآية ${ar(selA.a+1)}`;$('aBar').hidden=false;
});
$('aX').onclick=()=>{$('aBar').hidden=true;$('rBody').querySelectorAll('.ay.sel').forEach(x=>x.classList.remove('sel'))};
function setMark(s,a){st.set('last',{s,a,p:pageOf(s,a),at:Date.now()});renderPage(curP);toast(`تم وضع علامة القراءة: سورة ${META[s-1][0]} · الآية ${ar(a+1)}`)}
$('aMark').onclick=()=>{if(selA)setMark(selA.s,selA.a)};
$('rMark').onclick=()=>{const m=getMark();if(m&&m.p===curP&&!selA){st.set('last',null);renderPage(curP);toast('اتشالت علامة القراءة');return}
  const x=selA||{s:ayahsOf(curP)[0][0],a:ayahsOf(curP)[0][1]};setMark(x.s,x.a)};
function syncMarkBtn(){const m=getMark(),on=m&&m.p===curP;$('rMark').classList.toggle('on',!!on);$('rMarkT').textContent=on?'العلامة هنا':'علامة';$('rMark').setAttribute('aria-label',on?'شيل علامة القراءة':'ضع علامة وقفت هنا')}
$('aCopy').onclick=async()=>{if(!selA)return;try{await navigator.clipboard.writeText(`${Q[selA.s-1][3][selA.a]} ﴿${META[selA.s-1][0]}: ${ar(selA.a+1)}﴾`);toast('تم نسخ الآية')}catch(e){toast('تعذّر النسخ هنا')}};
$('aTf').onclick=()=>{if(selA)openSheet(selA.s,selA.a)};
$('rPlay').onclick=()=>{if(PL.s===curS&&!qa.paused)qa.pause();else playSurah(curS)};
function syncReaderPlay(){$('rPlay').textContent=PL.s===curS&&!qa.paused?'❚❚ إيقاف مؤقت':'▶ استماع'}
/* go to ayah number inside the current surah */
$('goForm').addEventListener('submit',e=>{e.preventDefault();const n=parseInt($('goIn').value,10),max=META[curS-1][2];
  if(!(n>=1&&n<=max)){toast(`اكتب رقم من ١ لـ ${ar(max)}`);return}
  flash={s:curS,a:n-1};$('goIn').value='';$('goIn').blur();goPage(pageOf(curS,n-1))});
/* page flipping: Arabic mushaf — next page is to the left */
$('pNext').onclick=()=>turn('next');$('pPrev').onclick=()=>turn('prev');
addEventListener('keydown',e=>{if(view()!=='surah'||/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||''))return;
  if(e.key==='ArrowLeft')turn('next');else if(e.key==='ArrowRight')turn('prev')});
/* quran index helpers */
function drawContinue(){const m=getMark(),lp=st.get('lastPage',null);
  if(m){$('qCont').hidden=false;$('qCont').innerHTML=`<svg viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4-6 4z" fill="currentColor"/></svg><span>علامة القراءة: سورة ${esc(META[m.s-1][0])} · الآية ${ar(m.a+1)} · صفحة ${ar(m.p)}</span><a href="#page-${m.p}">أكمل القراءة</a>`}
  else if(lp){$('qCont').hidden=false;$('qCont').innerHTML=`<span>آخر صفحة فتحتها: ${ar(lp)}</span><a href="#page-${lp}">افتحها</a>`}else $('qCont').hidden=true}
$('pgForm').addEventListener('submit',e=>{e.preventDefault();const n=parseInt($('pgIn').value,10);if(!(n>=1&&n<=604)){toast('اكتب رقم صفحة من ١ لـ ٦٠٤');return}$('pgIn').value='';goPage(n)});

/* ============ Memorization: ayah audio, repeat, word pronunciation ============ */
const EA=[['Husary_Muallim_128kbps','الحصري — المعلّم (للحفظ)'],['Alafasy_128kbps','مشاري العفاسي'],['Husary_128kbps','محمود خليل الحصري'],['Minshawy_Murattal_128kbps','محمد صديق المنشاوي'],['Abdul_Basit_Murattal_192kbps','عبدالباسط عبدالصمد'],['Abdurrahmaan_As-Sudais_192kbps','عبدالرحمن السديس'],['Saood_ash-Shuraym_128kbps','سعود الشريم'],['MaherAlMuaiqly128kbps','ماهر المعيقلي'],['Muhammad_Ayyoub_128kbps','محمد أيوب']];
const ayahUrl=(r,s,a)=>`https://everyayah.com/data/${EA[r][0]}/${pad3(s)}${pad3(a+1)}.mp3`;
const wordUrl=(s,a,w)=>`https://audio.qurancdn.com/wbw/${pad3(s)}_${pad3(a+1)}_${pad3(w+1)}.mp3`;
const WMARKS=/^[\u06D6-\u06ED\u06DE\u06E9\s]+$/;
const ayahWords=t=>t.split(/\s+/).filter(w=>w&&!WMARKS.test(w));
const ma=$('ma');
const R1=[1,3,5,7,10,0],R2=[1,2,3,5,0];
let MS=st.get('memo',{r1:3,r2:1,gap:2,rec:0});
const M={on:false,s:1,a1:0,a2:0,cur:0,ci:0,ri:0,tm:null};
$('mRec').innerHTML=EA.map((r,i)=>`<option value="${i}">${esc(r[1])}</option>`).join('');
const chipRow=(id,vals,sel,key)=>{$(id).innerHTML=vals.map(v=>`<button type="button" class="chip${v===sel?' on':''}" data-v="${v}" data-k="${key}">${v?ar(v)+' مرة':'بدون توقف'}</button>`).join('')};
function openMemo(s,a1,a2){
  M.s=s;const n=META[s-1][2];
  $('mSub').textContent=`سورة ${META[s-1][0]} · ${ar(n)} آية`;
  $('mFrom').max=n;$('mTo').max=n;$('mFrom').value=a1+1;$('mTo').value=a2+1;
  chipRow('mR1',R1,MS.r1,'r1');chipRow('mR2',R2,MS.r2,'r2');$('mGap').value=String(MS.gap);$('mRec').value=String(MS.rec);
  $('memo').hidden=false;
}
$('memo').addEventListener('click',e=>{if(e.target.id==='memo'){$('memo').hidden=true;return}const b=e.target.closest('[data-k]');if(!b)return;MS[b.dataset.k]=+b.dataset.v;chipRow(b.dataset.k==='r1'?'mR1':'mR2',b.dataset.k==='r1'?R1:R2,MS[b.dataset.k],b.dataset.k)});
$('mX').onclick=()=>{$('memo').hidden=true};
$('mForm').addEventListener('submit',e=>{e.preventDefault();
  const n=META[M.s-1][2];let a=parseInt($('mFrom').value,10),b=parseInt($('mTo').value,10);
  if(!(a>=1&&a<=n)||!(b>=1&&b<=n)){toast(`اكتب أرقام آيات من ١ لـ ${ar(n)}`);return}
  if(b<a)[a,b]=[b,a];
  MS.gap=+$('mGap').value;MS.rec=+$('mRec').value;st.set('memo',MS);
  $('memo').hidden=true;startMemo(M.s,a-1,b-1);
});
function startMemo(s,a1,a2){
  qa.pause();stopAdhanAudio();clearTimeout(M.tm);
  Object.assign(M,{on:true,s,a1,a2,cur:a1,ci:0,ri:0});
  $('mbar').hidden=false;document.body.classList.add('memo');memoPlay();
}
function memoPlay(){
  if(!M.on)return;
  ma.src=ayahUrl(MS.rec,M.s,M.cur);ma.play().catch(()=>{});memoUI();
  if(view()==='surah'){const p=pageOf(M.s,M.cur);if(p!==curP)goPage(p);else markPlaying()}
}
function markPlaying(){$('rBody').querySelectorAll('.ay.playing').forEach(x=>x.classList.remove('playing'));if(!M.on)return;const el=$('rBody').querySelector(`.ay[data-s="${M.s}"][data-i="${M.cur}"]`);if(el){el.classList.add('playing');el.scrollIntoView({block:'center',behavior:'smooth'})}}
function memoUI(){
  $('mbPlay').innerHTML=ma.paused?PLAYI:PAUSEI;
  $('mbT').textContent=`حفظ: سورة ${META[M.s-1][0]} · الآية ${ar(M.cur+1)}`;
  const r1=MS.r1?`${ar(M.ci+1)} من ${ar(MS.r1)}`:`${ar(M.ci+1)}`;
  const r2=MS.r2===1?'':` · المقطع ${MS.r2?ar(M.ri+1)+' من '+ar(MS.r2):ar(M.ri+1)}`;
  $('mbS').textContent=`الآيات ${ar(M.a1+1)}–${ar(M.a2+1)} · تكرار الآية ${r1}${r2}`;
}
ma.addEventListener('ended',()=>{
  if(!M.on)return;
  M.ci++;
  if(!MS.r1||M.ci<MS.r1){}else{M.ci=0;M.cur++;if(M.cur>M.a2){M.ri++;M.cur=M.a1;if(MS.r2&&M.ri>=MS.r2){stopMemo();toast('خلص التكرار — بارك الله فيك');return}}}
  M.tm=setTimeout(memoPlay,MS.gap*1000);memoUI();
});
ma.addEventListener('error',()=>{if(M.on){toast('تعذّر تشغيل الآية. تأكد من الاتصال بالإنترنت.',4500);stopMemo()}});
['play','pause'].forEach(ev=>ma.addEventListener(ev,()=>{if(M.on)memoUI()}));
function stopMemo(){M.on=false;clearTimeout(M.tm);ma.pause();$('mbar').hidden=true;document.body.classList.remove('memo');markPlaying()}
$('mbPlay').onclick=()=>{if(ma.paused){clearTimeout(M.tm);ma.play().catch(()=>{})}else ma.pause()};
$('mbX').onclick=stopMemo;
/* single ayah / word playback */
const wa=new Audio();
function playOneAyah(s,a){stopMemo();qa.pause();wa.pause();ma.src=ayahUrl(MS.rec,s,a);ma.play().catch(()=>{});toast(`سورة ${META[s-1][0]} · الآية ${ar(a+1)}`,2500)}
function playWord(s,a,w,btn){ma.pause();wa.pause();wa.src=wordUrl(s,a,w);wa.play().catch(()=>toast('تعذّر تشغيل الكلمة. تأكد من الاتصال بالإنترنت.'));
  $('shW').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b===btn));wa.onended=()=>btn&&btn.classList.remove('on')}
wa.addEventListener('error',()=>{$('shW').querySelectorAll('button.on').forEach(b=>b.classList.remove('on'));toast('تعذّر تشغيل الكلمة. تأكد من الاتصال بالإنترنت.')});
$('aPlay').onclick=()=>{if(selA)playOneAyah(selA.s,selA.a)};
$('aMemo').onclick=()=>{if(selA)openMemo(selA.s,selA.a,selA.a)};
$('rMemo').onclick=()=>{const L=ayahsOf(curP).filter(x=>x[0]===curS);const a1=selA&&selA.s===curS?selA.a:L[0][1];openMemo(curS,a1,selA&&selA.s===curS?selA.a:L[L.length-1][1])};
$('shPlay').onclick=()=>playOneAyah(shS,shI);
$('shW').addEventListener('click',e=>{const b=e.target.closest('[data-w]');if(b)playWord(shS,shI,+b.dataset.w,b)});
function drawWords(s,i){const t=Q?Q[s-1][3][i]:'';$('shW').innerHTML=ayahWords(t).map((w,k)=>`<button data-w="${k}" aria-label="اسمع الكلمة ${k+1}">${esc(w)}</button>`).join('')}

/* ============ Tafsir + notes ============ */
const TF={};
async function getTafsir(n){
  if(TF[n])return TF[n];
  const c=st.get('tf'+n,null);if(c){TF[n]=c;return c}
  const r=await fetch(`https://api.alquran.cloud/v1/surah/${n}/ar.muyassar`);const j=await r.json();
  if(!j||!j.data||!j.data.ayahs)throw new Error('bad');
  const out=j.data.ayahs.map(a=>a.text);TF[n]=out;st.set('tf'+n,out);return out;
}
const TFERR='تعذّر تحميل التفسير. التفسير محتاج اتصال بالإنترنت أول مرة، وبعدها بيتحفظ على جهازك.';
let shS=1,shI=0;
async function openSheet(s,i){
  shS=s;shI=i;$('sheet').hidden=false;
  $('shT').textContent=`سورة ${META[s-1][0]} · الآية ${ar(i+1)}`;
  $('shA').textContent=Q?Q[s-1][3][i]:'';drawWords(s,i);
  const notes=st.get('notes',{});$('shN').value=notes[s+':'+i]?.t||'';$('shDel').hidden=!notes[s+':'+i];
  $('shTf').textContent='جارٍ تحميل التفسير…';
  try{const t=await getTafsir(s);if(shS===s&&shI===i)$('shTf').textContent=t[i]||''}catch(e){$('shTf').textContent=TFERR}
}
function saveNote(s,i,t){const n=st.get('notes',{});const k=s+':'+i;if(t.trim())n[k]={t:t.trim(),at:Date.now()};else delete n[k];st.set('notes',n)}
$('shX').onclick=()=>{$('sheet').hidden=true};
$('sheet').addEventListener('click',e=>{if(e.target.id==='sheet')$('sheet').hidden=true});
$('shSave').onclick=()=>{saveNote(shS,shI,$('shN').value);$('sheet').hidden=true;toast('تم حفظ تدبّرك');if(view()==='surah')renderPage(curP)};
$('shDel').onclick=()=>{saveNote(shS,shI,'');$('sheet').hidden=true;toast('تم الحذف');if(view()==='surah')renderPage(curP)};
function drawTafsirIndex(){
  $('nCount').textContent=ar(Object.keys(st.get('notes',{})).length);
  $('tfGrid').innerHTML=META.map((m,i)=>surahCard(i,'#tafsir-'+(i+1),false)).join('');
}
async function openTafsir(n){
  const m=META[n-1];$('tsName').textContent='تفسير سورة '+m[0];$('tsRead').href='#surah-'+n;
  $('tsPrev').hidden=n===1;$('tsPrev').href='#tafsir-'+(n-1);$('tsPrev').textContent='→ '+(n>1?META[n-2][0]:'');
  $('tsNext').hidden=n===114;$('tsNext').href='#tafsir-'+(n+1);$('tsNext').textContent=(n<114?META[n][0]:'')+' ←';
  $('tsList').innerHTML='<div class="loading">جارٍ تحميل التفسير…</div>';
  let data,t=null;try{data=await loadQ()}catch(e){$('tsList').innerHTML='<div class="loading">تعذّر تحميل المصحف.</div>';return}
  try{t=await getTafsir(n)}catch(e){}
  if(location.hash!=='#tafsir-'+n)return;
  const notes=st.get('notes',{});
  $('tsList').innerHTML=(t?'':`<div class="card ta"><p>${TFERR}</p></div>`)+data[n-1][3].map((v,i)=>{const nt=notes[n+':'+i];
   return `<article class="card ta" data-i="${i}"><p class="q">${esc(v)} <span class="mk">﴿${ar(i+1)}﴾</span></p>${t?`<div class="tf">${esc(t[i]||'')}</div>`:''}${nt?`<div class="saved">${esc(nt.t)}</div>`:''}<details${nt?'':''}><summary>${nt?'تعديل تدبّرك':'اكتب تدبّرك'}</summary><textarea placeholder="ما الذي لمس قلبك في هذه الآية؟">${esc(nt?nt.t:'')}</textarea><div class="row2"><button class="btn" data-save="${i}">حفظ</button></div></details></article>`}).join('');
  scrollTo(0,0);
}
$('tsList').addEventListener('click',e=>{const b=e.target.closest('[data-save]');if(!b)return;const i=+b.dataset.save,card=b.closest('.ta');const n=+location.hash.slice(8);saveNote(n,i,card.querySelector('textarea').value);toast('تم حفظ تدبّرك');openTafsir(n)});
function drawNotes(){
  const n=st.get('notes',{});const ks=Object.keys(n).sort((a,b)=>{const[x,y]=a.split(':').map(Number),[p,q]=b.split(':').map(Number);return x-p||y-q});
  $('nList').innerHTML=ks.length?ks.map(k=>{const[s,i]=k.split(':').map(Number);return `<article class="card ta"><small style="color:var(--goldt);font-weight:700">سورة ${esc(META[s-1][0])} · الآية ${ar(i+1)} · ${new Intl.DateTimeFormat('ar-EG',{day:'numeric',month:'long'}).format(new Date(n[k].at))}</small>${Q?`<p class="q" style="font-size:22px;margin:6px 0">${esc(Q[s-1][3][i])}</p>`:''}<div class="saved">${esc(n[k].t)}</div><a href="#tafsir-${s}" class="chip" style="display:inline-flex;align-items:center;min-height:44px;text-decoration:none">افتح التفسير</a></article>`}).join(''):'<div class="card ta"><p>لسه ما كتبتش تدبّر. افتح أي سورة من «التفسير والتدبر» واكتب اللي وقع في قلبك من الآيات.</p></div>';
}

/* ============ Quran audio player ============ */
const RECITERS=[['mishary-alafasy/r1','مشاري العفاسي'],['abdulbasit-abdulsamad/r3','عبدالباسط عبدالصمد','مرتل'],['abdulbasit-abdulsamad/r1','عبدالباسط عبدالصمد','مجوّد'],['muhammad-minshawi/r1','محمد صديق المنشاوي'],['mahmoud-husary/r1','محمود خليل الحصري'],['abdulrahman-sudais/r1','عبدالرحمن السديس'],['saud-shuraim/r1','سعود الشريم'],['maher-muaiqly/r1','ماهر المعيقلي'],['yasser-dosari/r1','ياسر الدوسري'],['nasser-qatami/r1','ناصر القطامي'],['ahmad-ajmi/r1','أحمد العجمي'],['saad-ghamdi/r1','سعد الغامدي'],['muhammad-ayyub/r1','محمد أيوب'],['fares-abbad/r1','فارس عباد'],['idrees-abkar/r1','إدريس أبكر']];
const qa=$('qa');
const PL={r:st.get('rec',0),s:0,try:0};
const recName=r=>RECITERS[r][1]+(RECITERS[r][2]?' ('+RECITERS[r][2]+')':'');
function srcFor(r,s,t){const b='https://cdn.mp3quran.net/audio/'+RECITERS[r][0]+'/';return t?b+s+'.mp3':b+pad3(s)+'.mp3'}
function playSurah(s,r=PL.r){
  stopAdhanAudio();if(M.on)stopMemo();ma.pause();PL.s=s;PL.r=r;PL.try=0;qa.src=srcFor(r,s,0);
  qa.play().catch(()=>{});$('mp').hidden=false;document.body.classList.add('playing');
  $('mpT').textContent='سورة '+META[s-1][0];$('mpS').textContent=recName(r);
  try{if('mediaSession' in navigator){navigator.mediaSession.metadata=new MediaMetadata({title:'سورة '+META[s-1][0],artist:recName(r),album:'يقين'});
    navigator.mediaSession.setActionHandler('nexttrack',()=>s<114&&playSurah(PL.s+1));navigator.mediaSession.setActionHandler('previoustrack',()=>PL.s>1&&playSurah(PL.s-1))}}catch(e){}
  syncPlayUI();
}
qa.addEventListener('error',()=>{if(!PL.s)return;if(PL.try===0){PL.try=1;qa.src=srcFor(PL.r,PL.s,1);qa.play().catch(()=>{})}else{toast('تعذّر تشغيل التلاوة. تأكد من الاتصال بالإنترنت.',4500);syncPlayUI()}});
qa.addEventListener('ended',()=>{if(PL.s<114)playSurah(PL.s+1);else syncPlayUI()});
['play','pause'].forEach(ev=>qa.addEventListener(ev,syncPlayUI));
qa.addEventListener('timeupdate',()=>{if(qa.duration)$('mpSeek').value=Math.round(qa.currentTime/qa.duration*1000)});
$('mpSeek').addEventListener('input',e=>{if(qa.duration)qa.currentTime=e.target.value/1000*qa.duration});
$('mpPlay').onclick=()=>qa.paused?qa.play().catch(()=>{}):qa.pause();
$('mpNext').onclick=()=>PL.s<114&&playSurah(PL.s+1);
$('mpPrev').onclick=()=>PL.s>1&&playSurah(PL.s-1);
$('mpX').onclick=()=>{qa.pause();qa.removeAttribute('src');PL.s=0;$('mp').hidden=true;document.body.classList.remove('playing');syncPlayUI()};
function syncPlayUI(){
  $('mpPlay').innerHTML=qa.paused?PLAYI:PAUSEI;
  document.querySelectorAll('[data-play]').forEach(b=>{const on=+b.dataset.play===PL.s&&!qa.paused;b.classList.toggle('on',on);b.innerHTML=on?PAUSEI:PLAYI});
  if(view()==='surah')syncReaderPlay();
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-play]');if(!b)return;const s=+b.dataset.play;if(PL.s===s&&!qa.paused)qa.pause();else if(PL.s===s&&qa.src)qa.play().catch(()=>{});else playSurah(s)});
function drawListen(){
  $('rcList').innerHTML=RECITERS.map((r,i)=>`<button data-rec="${i}" class="${i===PL.r?'on':''}"><span class="av">${esc(r[1].split(' ')[0].slice(0,2))}</span>${esc(r[1])}${r[2]?'<small>'+r[2]+'</small>':''}</button>`).join('');
  $('lGrid').innerHTML=META.map((m,i)=>surahCard(i,'#surah-'+(i+1),true)).join('');
}
$('rcList').addEventListener('click',e=>{const b=e.target.closest('[data-rec]');if(!b)return;PL.r=+b.dataset.rec;st.set('rec',PL.r);$('rcList').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));if(PL.s)playSurah(PL.s,PL.r);toast('القارئ: '+recName(PL.r))});

/* ============ Adhkar ============ */
const AYAT=a=>a.join(' ۝ '),BSM='بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ ۝ ';
const A=[
 {t:'آية الكرسي',q:QE.kursi,c:1,n:'من قالها حين يصبح أُجير من الجن حتى يمسي، ومن قالها حين يمسي أُجير منهم حتى يصبح.'},
 {t:'خواتيم سورة البقرة',q:AYAT(QE.baq),c:1,o:'e',n:'من قرأ بالآيتين من آخر سورة البقرة في ليلة كفتاه.'},
 {t:'سورة الإخلاص',q:BSM+AYAT(QE.ikhlas),c:3},
 {t:'سورة الفلق',q:BSM+AYAT(QE.falaq),c:3},
 {t:'سورة الناس',q:BSM+AYAT(QE.nas),c:3,n:'من قالها (الإخلاص والمعوذتين) ثلاث مرات حين يصبح وحين يمسي كفته من كل شيء.'},
 {m:'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ.',
  e:'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ.',c:1},
 {m:'اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ.',e:'اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ.',c:1},
 {x:'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.',c:1,t:'سيد الاستغفار',n:'من قالها موقنًا بها حين يصبح أو يمسي فمات من يومه أو ليلته دخل الجنة.'},
 {m:'اللَّهُمَّ إِنِّي أَصْبَحْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ، وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ.',e:'اللَّهُمَّ إِنِّي أَمْسَيْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ، وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ.',c:4},
 {m:'اللَّهُمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ.',e:'اللَّهُمَّ مَا أَمْسَى بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ.',c:1,n:'من قالها حين يصبح فقد أدّى شكر يومه، ومن قالها حين يمسي فقد أدّى شكر ليلته.'},
 {x:'اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ. اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لَا إِلَهَ إِلَّا أَنْتَ.',c:3},
 {x:'حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ، عَلَيْهِ تَوَكَّلْتُ، وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ.',c:7},
 {x:'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي، وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ، وَمِنْ خَلْفِي، وَعَنْ يَمِينِي، وَعَنْ شِمَالِي، وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي.',c:1},
 {x:'اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ، فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءًا أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ.',c:1},
 {x:'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ، وَهُوَ السَّمِيعُ الْعَلِيمُ.',c:3,n:'من قالها ثلاثًا لم يضرّه شيء.'},
 {x:'رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا.',c:3},
 {x:'يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.',c:1},
 {m:'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ رَبِّ الْعَالَمِينَ، اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ هَذَا الْيَوْمِ: فَتْحَهُ، وَنَصْرَهُ، وَنُورَهُ، وَبَرَكَتَهُ، وَهُدَاهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِيهِ وَشَرِّ مَا بَعْدَهُ.',e:'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ رَبِّ الْعَالَمِينَ، اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ هَذِهِ اللَّيْلَةِ: فَتْحَهَا، وَنَصْرَهَا، وَنُورَهَا، وَبَرَكَتَهَا، وَهُدَاهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِيهَا وَشَرِّ مَا بَعْدَهَا.',c:1},
 {m:'أَصْبَحْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ، حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ.',e:'أَمْسَيْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ، حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ.',c:1},
 {x:'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ: عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ.',c:3},
 {x:'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أُشْرِكَ بِكَ شَيْئًا أَعْلَمُهُ، وَأَسْتَغْفِرُكَ لِمَا لَا أَعْلَمُهُ.',c:3},
 {m:'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا.',c:1},
 {e:'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.',c:3},
 {x:'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.',c:10},
 {x:'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.',c:100,n:'لم يأتِ أحد يوم القيامة بأفضل مما جاء به إلا أحد قال مثل ما قال أو زاد عليه.'},
 {x:'أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ.',c:100,t:'الاستغفار'},
 {x:'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ.',c:10}
];
const listFor=k=>A.map((d,i)=>({...d,id:i})).filter(d=>d.q?(!d.o||d.o===k):(d.x||d[k]));
let AK='morning';
function counts(){const s=st.get('dk',{});return s.day===dkey()?s:{day:dkey(),morning:{},evening:{}}}
function drawAdhkar(k){
  AK=k;const key=k==='morning'?'m':'e',L=listFor(key),C=counts()[k]||{};
  $('aHead').className='ah '+key;
  $('aTitle').textContent=k==='morning'?'أذكار الصباح':'أذكار المساء';
  $('aSub').textContent=k==='morning'?'وقتها من الفجر إلى طلوع الشمس، وتمتد إلى الضحى':'وقتها من العصر إلى غروب الشمس، وتمتد في أول الليل';
  $('swM').classList.toggle('on',k==='morning');$('swE').classList.toggle('on',k==='evening');
  $('aList').innerHTML=L.map(d=>{const txt=d.q||d.x||d[key],done=(C[d.id]||0)>=d.c;
   return `<article class="card dk${done?' done':''}" data-id="${d.id}" data-c="${d.c}"><div class="t${d.q?' q':''}">${d.t?`<h4>${esc(d.t)}</h4>`:''}${esc(txt)}</div><div class="f"><small>${d.n?esc(d.n):''}</small><button class="cnt" aria-label="عدّ"><em>${ar(Math.min(C[d.id]||0,d.c))}/${ar(d.c)}</em><span>${done?'تمّ ✓':'اضغط للعد'}</span></button></div></article>`}).join('')
   +'<button class="soft" id="aRst" style="justify-self:center;padding:0 18px">إعادة العدّ من البداية</button><p class="note" style="text-align:center">المصدر: حصن المسلم. يتجدّد العدّ تلقائيًا كل يوم.</p>';
  prog(L,C);
}
function prog(L,C){const d=L.filter(x=>(C[x.id]||0)>=x.c).length;$('aProg').textContent=ar(d)+'/'+ar(L.length);$('aPbar').style.width=(L.length?d/L.length*100:0)+'%';if(L.length&&d===L.length)setTr(dkey(),AK==='morning'?'am':'pm',1)}
$('aList').addEventListener('click',e=>{
  if(e.target.id==='aRst'){const s=counts();s[AK]={};st.set('dk',s);drawAdhkar(AK);scrollTo(0,0);return}
  const b=e.target.closest('.cnt');if(!b)return;const card=b.closest('.dk'),id=card.dataset.id,c=+card.dataset.c;
  const s=counts();s[AK]=s[AK]||{};const v=Math.min(c,(s[AK][id]||0)+1);s[AK][id]=v;st.set('dk',s);
  b.querySelector('em').textContent=ar(v)+'/'+ar(c);buzz(12);
  if(v>=c){card.classList.add('done');b.querySelector('span').textContent='تمّ ✓';buzz(40);const nx=card.nextElementSibling;if(nx&&nx.classList.contains('dk'))setTimeout(()=>nx.scrollIntoView({behavior:'smooth',block:'center'}),250)}
  prog(listFor(AK==='morning'?'m':'e'),s[AK]);
});

/* ============ Tasbeeh ============ */
const DH=['سُبْحَانَ اللَّه','الْحَمْدُ لِلَّه','اللَّهُ أَكْبَر','لَا إِلَهَ إِلَّا اللَّه','أَسْتَغْفِرُ اللَّه','سُبْحَانَ اللَّهِ وَبِحَمْدِه','لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّه','اللَّهُمَّ صَلِّ عَلَى مُحَمَّد'];
const AFTER=[[0,33],[1,33],[2,34]];
let T={d:0,goal:33,n:0,rounds:0,after:-1,style:'counter',...st.get('ts',{})};
const NB=33;
(function drawBeads(){
  const cx=160,cy=168,R=128,gap=34,out=[];
  out.push(`<defs><radialGradient id="bG" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#2f7d74"/><stop offset=".55" stop-color="#0b4f4a"/><stop offset="1" stop-color="#012b28"/></radialGradient><radialGradient id="bY" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#fff3c9"/><stop offset=".5" stop-color="#E3B65A"/><stop offset="1" stop-color="#9a6f1c"/></radialGradient></defs>`);
  const pts=[];for(let i=0;i<NB;i++){const ang=(90+gap/2+i*(360-gap)/(NB-1))*Math.PI/180;pts.push([cx+R*Math.cos(ang),cy+R*Math.sin(ang)])}
  out.push(`<path d="M${pts.map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L')}" fill="none" stroke="#b8a27a" stroke-width="2"/>`);
  out.push(`<path d="M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}L${cx} ${cy+R+26}L${pts[NB-1][0].toFixed(1)} ${pts[NB-1][1].toFixed(1)}" fill="none" stroke="#b8a27a" stroke-width="2"/>`);
  out.push(`<g stroke="#9a6f1c" stroke-width="2.4" stroke-linecap="round">${[-8,-4,0,4,8].map(x=>`<path d="M${cx} ${cy+R+50}Q${cx+x*1.4} ${cy+R+80} ${cx+x*2.2} ${cy+R+104}"/>`).join('')}</g>`);
  out.push(`<ellipse cx="${cx}" cy="${cy+R+36}" rx="12" ry="20" fill="url(#bY)"/>`);
  pts.forEach((p,i)=>out.push(`<circle class="bead" data-b="${i}" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="11.5" fill="url(#bG)" style="transform-origin:${p[0].toFixed(1)}px ${p[1].toFixed(1)}px"/>`));
  $('tBeadSvg').innerHTML=out.join('');
})();
function tsDay(){const s=st.get('tsd',{});return s.day===dkey()?s:{day:dkey(),n:0}}
function drawTasbeeh(){
  $('tDh').innerHTML=DH.map((d,i)=>`<button class="chip${i===T.d?' on':''}" data-d="${i}">${d}</button>`).join('');
  $('tTg').innerHTML=[33,99,100,1000,0].map(g=>`<button class="chip${g===T.goal?' on':''}" data-g="${g}">${g?ar(g):'بدون حد'}</button>`).join('');
  $('tAfter').textContent=T.after>=0?'إنهاء وضع بعد الصلاة':'تسبيح بعد الصلاة (٣٣/٣٣/٣٤)';
  tsUI();
}
function tsUI(hit){
  const beads=T.style==='beads';$('tBeads').hidden=!beads;$('tTap').hidden=beads;
  $('tSt').querySelectorAll('[data-st]').forEach(b=>{const on=b.dataset.st===(beads?'beads':'counter');b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
  const k=T.n===0?0:((T.n-1)%NB)+1;
  $('tBeadSvg').querySelectorAll('.bead').forEach((c,i)=>{c.setAttribute('fill',i<k?'url(#bY)':'url(#bG)');c.classList.remove('hit')});
  if(hit&&k){const c=$('tBeadSvg').querySelector(`[data-b="${k-1}"]`);if(c){void c.getBBox();c.classList.add('hit')}}
  $('tbCount').textContent=ar(T.n);$('tbText').textContent=DH[T.d];
  $('tbGoal').textContent=T.after>=0?`بعد الصلاة · ${ar(T.after+1)} من ٣`:(T.goal?'الهدف '+ar(T.goal):'عدّ مفتوح')+' · السبحة ٣٣ خرزة';
  $('tCount').textContent=ar(T.n);$('tText').textContent=DH[T.d];
  $('tGoal').textContent=T.after>=0?`بعد الصلاة · ${ar(T.after+1)} من ٣`:(T.goal?'الهدف '+ar(T.goal):'عدّ مفتوح');
  $('tRing').setAttribute('stroke-dashoffset',T.goal?289*(1-Math.min(1,T.n/T.goal)):289*(1-(T.n%100)/100));
  $('tsRound').textContent=ar(T.rounds);$('tsToday').textContent=ar(tsDay().n);$('tsAll').textContent=ar(st.get('tsAll',0));
}
const saveT=()=>st.set('ts',T);
function tsCount(){
  T.n++;const d=tsDay();d.n++;st.set('tsd',d);st.set('tsAll',st.get('tsAll',0)+1);if(d.n>=100)setTr(dkey(),'tasb',1);
  if(T.goal&&T.n>=T.goal){T.rounds++;buzz([60,40,60]);
    if(T.after>=0){T.after++;if(T.after>=AFTER.length){T.after=-1;T.n=0;T.d=3;T.goal=0;toast('تقبّل الله — اختم بـ «لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير»',6000);drawTasbeeh();saveT();return}
      T.d=AFTER[T.after][0];T.goal=AFTER[T.after][1];T.n=0;drawTasbeeh();saveT();return}
    toast('أتممت '+ar(T.goal)+' — بارك الله فيك');T.n=0;
  }else buzz(10);
  saveT();tsUI(true);
}
$('tTap').addEventListener('click',tsCount);$('tBeads').addEventListener('click',tsCount);
$('tSt').addEventListener('click',e=>{const b=e.target.closest('[data-st]');if(!b)return;T.style=b.dataset.st;saveT();tsUI()});
$('tDh').addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(!b)return;T.d=+b.dataset.d;T.n=0;T.after=-1;saveT();drawTasbeeh()});
$('tTg').addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(!b)return;T.goal=+b.dataset.g;T.after=-1;saveT();drawTasbeeh()});
$('tReset').onclick=()=>{T.n=0;T.rounds=0;saveT();tsUI()};
$('tAfter').onclick=()=>{if(T.after>=0){T.after=-1}else{T.after=0;T.d=0;T.goal=33;T.n=0}saveT();drawTasbeeh()};

/* ============ Worship tracker ============ */
const TR=[['الفرائض',[['fajr','صلاة الفجر'],['dhuhr','صلاة الظهر'],['asr','صلاة العصر'],['maghrib','صلاة المغرب'],['isha','صلاة العشاء']]],
 ['النوافل',[['rawatib','السنن الرواتب','١٢ ركعة في اليوم'],['duha','صلاة الضحى'],['witr','صلاة الوتر'],['qiyam','قيام الليل']]],
 ['القرآن والذكر',[['wird','ورد القرآن','عدد الصفحات','num'],['am','أذكار الصباح','بتتعلّم تلقائيًا لما تخلّصها'],['pm','أذكار المساء','بتتعلّم تلقائيًا لما تخلّصها'],['tasb','التسبيح ١٠٠ مرة','من السبحة الإلكترونية']]],
 ['أعمال أخرى',[['fast','الصيام'],['sadaqa','الصدقة'],['birr','بر الوالدين وصلة الرحم'],['dua','الدعاء']]]];
const TKEYS=TR.flatMap(g=>g[1].map(x=>x[0]));
let trOff=0;
const trAll=()=>st.get('tr',{});
function getTr(k){return trAll()[k]||{}}
function setTr(day,key,val){const a=trAll();a[day]=a[day]||{};if(a[day][key]===val)return;a[day][key]=val;st.set('tr',a)}
const dayAt=o=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+o);return d};
const pct=r=>Math.round(TKEYS.filter(k=>r[k]).length/TKEYS.length*100);
function drawTracker(){
  const d=dayAt(trOff),k=dkey(d),r=getTr(k);
  $('trDay').textContent=trOff===0?'النهارده':trOff===-1?'امبارح':new Intl.DateTimeFormat('ar-EG',{weekday:'long',day:'numeric',month:'long'}).format(d);
  $('trNext').disabled=trOff>=0;$('trNext').style.opacity=trOff>=0?.35:1;
  const p=pct(r);$('trPct').textContent=ar(p)+'٪';$('trRing').setAttribute('stroke-dashoffset',276.5*(1-p/100));
  $('trList').innerHTML=TR.map(([g,items])=>`<div class="card"><h3>${g}</h3>${items.map(([key,t,sub,type])=>type==='num'?
   `<div class="ti"><label style="cursor:default"><input type="checkbox" data-k="${key}"${r[key]?' checked':''} aria-label="${t}"><span>${t}<small>${sub}</small></span></label><div class="stp"><button data-pg="-1" aria-label="صفحة أقل">−</button><b>${ar(r.pages||0)}</b><button data-pg="1" aria-label="صفحة زيادة">+</button></div></div>`:
   `<div class="ti"><label><input type="checkbox" data-k="${key}"${r[key]?' checked':''}><span>${t}${sub?`<small>${sub}</small>`:''}</span></label></div>`).join('')}</div>`).join('');
  // streak: consecutive days with all 5 prayers
  const a=trAll();let s=0;for(let o=0;o>-400;o--){const x=a[dkey(dayAt(o))]||{};const all=['fajr','dhuhr','asr','maghrib','isha'].every(q=>x[q]);if(all)s++;else if(o<0||s>0)break}
  $('trStreak').textContent=s?`محافظ على الصلوات الخمس ${ar(s)} ${s===1?'يوم':s===2?'يومين':'أيام'} ورا بعض`:'علّم على اللي عملته النهارده — ربنا يتقبّل';
  $('trWeek').innerHTML=[-6,-5,-4,-3,-2,-1,0].map(o=>{const dd=dayAt(o),pp=pct(a[dkey(dd)]||{});return `<div class="${o===0?'td':''}"><span>${ar(pp)}٪</span><i style="height:${Math.max(3,pp)}%"></i><span>${new Intl.DateTimeFormat('ar-EG',{weekday:'short'}).format(dd)}</span></div>`}).join('');
}
$('trList').addEventListener('change',e=>{const k=e.target.dataset.k;if(!k)return;setTr(dkey(dayAt(trOff)),k,e.target.checked?1:0);drawTracker()});
$('trList').addEventListener('click',e=>{const b=e.target.closest('[data-pg]');if(!b)return;const day=dkey(dayAt(trOff)),r=getTr(day);const n=Math.max(0,(r.pages||0)+(+b.dataset.pg));setTr(day,'pages',n);setTr(day,'wird',n>0?1:0);drawTracker()});
$('trPrev').onclick=()=>{trOff--;drawTracker()};$('trNext').onclick=()=>{if(trOff<0){trOff++;drawTracker()}};

/* ============ Hijri calendar ============ */
const HM=['محرم','صفر','ربيع الأول','ربيع الآخر','جمادى الأولى','جمادى الآخرة','رجب','شعبان','رمضان','شوال','ذو القعدة','ذو الحجة'];
let HADJ=+st.get('hadj',0);
const hfmt=(()=>{try{return new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn',{day:'numeric',month:'numeric',year:'numeric'})}catch(e){return null}})();
function hp(d){if(!hfmt)return{d:1,m:1,y:1448};const x=new Date(d.getTime()+HADJ*864e5);const p=hfmt.formatToParts(x);const g=t=>parseInt(p.find(z=>z.type===t).value,10);return{d:g('day'),m:g('month'),y:g('year')}}
const hijriStr=(d=new Date())=>{const h=hp(d);return `${ar(h.d)} ${HM[h.m-1]} ${ar(h.y)} هـ`};
const OCC={'1-1':'رأس السنة الهجرية','1-9':'تاسوعاء','1-10':'يوم عاشوراء','9-1':'أول أيام رمضان','9-21':'بداية العشر الأواخر','10-1':'عيد الفطر','12-1':'بداية العشر من ذي الحجة','12-8':'يوم التروية','12-9':'يوم عرفة','12-10':'عيد الأضحى','12-11':'أيام التشريق','12-12':'أيام التشريق','12-13':'أيام التشريق'};
let calC=dayAt(0);
function drawCalendar(){
  let s=new Date(calC);s.setHours(12,0,0,0);let h=hp(s);
  for(let i=0;i<31&&hp(s).d>1;i++)s.setDate(s.getDate()-1);
  h=hp(s);const days=[];const d=new Date(s);
  for(let i=0;i<31;i++){const x=hp(d);if(x.m!==h.m)break;days.push(new Date(d));d.setDate(d.getDate()+1)}
  const tk=dkey();
  $('cTitle').textContent=`${HM[h.m-1]} ${ar(h.y)} هـ`;
  const gf=new Intl.DateTimeFormat('ar-EG',{month:'long',year:'numeric'});
  const g1=gf.format(days[0]),g2=gf.format(days[days.length-1]);
  $('cSub').textContent=(g1===g2?g1:g1+' – '+g2)+` · ${ar(days.length)} يوم`;
  const off=(days[0].getDay()+1)%7;
  const WD=['السبت','الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'];
  $('cGrid').innerHTML=WD.map(w=>`<div class="wd">${w.replace('ال','').slice(0,5)}</div>`).join('')+'<div></div>'.repeat(off)+days.map(dd=>{const x=hp(dd),ok=OCC[x.m+'-'+x.d],wh=x.d>=13&&x.d<=15&&!(x.m===12)&&x.m!==9;
    return `<div class="d${dkey(dd)===tk?' tod':''}${ok?' ev':''}${wh?' wh':''}" title="${ok?esc(ok):wh?'من الأيام البيض':''}"><div class="hd"><b>${ar(x.d)}</b><span>${HM[x.m-1]}</span>${ok?'<i></i>':''}</div><small>${ar(dd.getDate())} ${x.d===1||dd.getDate()===1?new Intl.DateTimeFormat('ar-EG',{month:'short'}).format(dd):''}</small></div>`}).join('');
  const ev=[];days.forEach(dd=>{const x=hp(dd),o=OCC[x.m+'-'+x.d];if(o&&!(o==='أيام التشريق'&&x.d!==11))ev.push([o==='أيام التشريق'?'أيام التشريق (١١–١٣)':o,dd])});
  if(h.m!==9&&h.m!==12){const w=days.filter(dd=>hp(dd).d===13)[0];if(w)ev.push(['الأيام البيض (١٣–١٥) — يُستحب صيامها',w])}
  const df=new Intl.DateTimeFormat('ar-EG',{weekday:'long',day:'numeric',month:'long'});
  $('cOcc').innerHTML=ev.length?ev.map(([t,dd])=>`<div class="card"><b>${esc(t)}</b><span>${df.format(dd)}</span></div>`).join(''):'<div class="card"><b>مفيش مناسبات كبيرة الشهر ده</b><span>صيام الاثنين والخميس مستحب طول السنة</span></div>';
  calC._last=days[days.length-1];calC._first=days[0];
}
$('cPrev').onclick=()=>{const f=new Date(calC._first);f.setDate(f.getDate()-2);calC=f;drawCalendar()};
$('cNext').onclick=()=>{const l=new Date(calC._last);l.setDate(l.getDate()+2);calC=l;drawCalendar()};
$('cToday').onclick=()=>{calC=dayAt(0);drawCalendar()};

/* ============ Prayer times ============ */
const CITIES=[
 ['القاهرة','EG',30.0444,31.2357,'Africa/Cairo'],['الجيزة','EG',30.0131,31.2089,'Africa/Cairo'],['الإسكندرية','EG',31.2001,29.9187,'Africa/Cairo'],['المنصورة','EG',31.0409,31.3785,'Africa/Cairo'],['طنطا','EG',30.7865,31.0004,'Africa/Cairo'],['الزقازيق','EG',30.5877,31.502,'Africa/Cairo'],['بورسعيد','EG',31.2653,32.3019,'Africa/Cairo'],['الإسماعيلية','EG',30.5965,32.2715,'Africa/Cairo'],['السويس','EG',29.9668,32.5498,'Africa/Cairo'],['المنيا','EG',28.0871,30.7618,'Africa/Cairo'],['أسيوط','EG',27.1809,31.1837,'Africa/Cairo'],['سوهاج','EG',26.5591,31.6957,'Africa/Cairo'],['الأقصر','EG',25.6872,32.6396,'Africa/Cairo'],['أسوان','EG',24.0889,32.8998,'Africa/Cairo'],['الغردقة','EG',27.2579,33.8116,'Africa/Cairo'],['شرم الشيخ','EG',27.9158,34.33,'Africa/Cairo'],
 ['مكة المكرمة','SA',21.3891,39.8579,'Asia/Riyadh'],['المدينة المنورة','SA',24.5247,39.5692,'Asia/Riyadh'],['الرياض','SA',24.7136,46.6753,'Asia/Riyadh'],['جدة','SA',21.4858,39.1925,'Asia/Riyadh'],['الدمام','SA',26.4207,50.0888,'Asia/Riyadh'],
 ['دبي','AE',25.2048,55.2708,'Asia/Dubai'],['أبوظبي','AE',24.4539,54.3773,'Asia/Dubai'],['الكويت','KW',29.3759,47.9774,'Asia/Kuwait'],['الدوحة','QA',25.2854,51.531,'Asia/Qatar'],['المنامة','BH',26.2235,50.5876,'Asia/Bahrain'],['مسقط','OM',23.588,58.3829,'Asia/Muscat'],
 ['عمّان','JO',31.9454,35.9284,'Asia/Amman'],['القدس','PS',31.7683,35.2137,'Asia/Jerusalem'],['بيروت','LB',33.8938,35.5018,'Asia/Beirut'],['دمشق','SY',33.5138,36.2765,'Asia/Damascus'],['بغداد','IQ',33.3152,44.3661,'Asia/Baghdad'],
 ['الخرطوم','SD',15.5007,32.5599,'Africa/Khartoum'],['طرابلس','LY',32.8872,13.1913,'Africa/Tripoli'],['تونس','TN',36.8065,10.1815,'Africa/Tunis'],['الجزائر','DZ',36.7538,3.0588,'Africa/Algiers'],['الدار البيضاء','MA',33.5731,-7.5898,'Africa/Casablanca'],
 ['إسطنبول','TR',41.0082,28.9784,'Europe/Istanbul'],['لندن','GB',51.5074,-0.1278,'Europe/London'],['باريس','FR',48.8566,2.3522,'Europe/Paris'],['برلين','DE',52.52,13.405,'Europe/Berlin'],['نيويورك','US',40.7128,-74.006,'America/New_York'],['تورونتو','CA',43.6532,-79.3832,'America/Toronto'],['كوالالمبور','MY',3.139,101.6869,'Asia/Kuala_Lumpur'],['جاكرتا','ID',-6.2088,106.8456,'Asia/Jakarta']];
const METHODS=[['Egyptian','الهيئة المصرية العامة للمساحة'],['UmmAlQura','أم القرى (مكة)'],['MuslimWorldLeague','رابطة العالم الإسلامي'],['Dubai','دبي'],['Kuwait','الكويت'],['Qatar','قطر'],['Turkey','تركيا (ديانت)'],['Karachi','جامعة العلوم الإسلامية بكراتشي'],['NorthAmerica','أمريكا الشمالية (ISNA)'],['MoonsightingCommittee','لجنة رؤية الهلال'],['Singapore','سنغافورة وماليزيا']];
const DEFM={EG:'Egyptian',SA:'UmmAlQura',AE:'Dubai',KW:'Kuwait',QA:'Qatar',TR:'Turkey',US:'NorthAmerica',CA:'NorthAmerica',MY:'Singapore',ID:'Singapore',BH:'UmmAlQura',OM:'UmmAlQura',YE:'UmmAlQura',SD:'Egyptian',LY:'Egyptian',SY:'Egyptian',LB:'Egyptian',PS:'Egyptian',JO:'MuslimWorldLeague',IQ:'MuslimWorldLeague',MA:'MuslimWorldLeague',DZ:'MuslimWorldLeague',TN:'MuslimWorldLeague',PK:'Karachi',IN:'Karachi',BD:'Karachi',GB:'MoonsightingCommittee'};
const devTz=(()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone}catch(e){return 'Africa/Cairo'}})();
let P=st.get('pr',null);
if(!P){let i=CITIES.findIndex(c=>c[4]===devTz);if(i<0)i=0;P={city:String(i),method:DEFM[CITIES[i][1]]||'MuslimWorldLeague',madhab:'Shafi',lat:'',lng:''}}
function cityOpts(){$('pCity').innerHTML='<option value="gps">موقعي الحالي (GPS)'+(P.gps?' — '+esc(P.gps.name):'')+'</option>'+CITIES.map((c,i)=>`<option value="${i}">${c[0]}</option>`).join('')+'<option value="custom">إحداثيات أخرى (توقيت جهازك)</option>';$('pCity').value=P.city}
$('pMethod').innerHTML=METHODS.map(m=>`<option value="${m[0]}">${m[1]}</option>`).join('');
cityOpts();$('pMethod').value=P.method;$('pMadhab').value=P.madhab;$('pLat').value=P.lat||'';$('pLng').value=P.lng||'';
function place(){
  if(P.city==='gps'&&P.gps)return{name:P.gps.name,lat:P.gps.lat,lng:P.gps.lng,tz:devTz};
  if(P.city==='custom'){const la=parseFloat(P.lat),ln=parseFloat(P.lng);if(isFinite(la)&&isFinite(ln)&&Math.abs(la)<=90&&Math.abs(ln)<=180)return{name:`(${la.toFixed(2)}، ${ln.toFixed(2)})`,lat:la,lng:ln,tz:devTz}}
  const c=CITIES[+P.city]||CITIES[0];return{name:c[0],lat:c[2],lng:c[3],tz:c[4]};
}
const NAMES=[['fajr','الفجر'],['sunrise','الشروق'],['dhuhr','الظهر'],['asr','العصر'],['maghrib','المغرب'],['isha','العشاء']];
const PIC={fajr:P_('M12 2v3M5 5l2 2M19 5l-2 2M3 13h18M7 13a5 5 0 0 1 10 0M6 17h12'),sunrise:P_('M3 18h18M6 18a6 6 0 0 1 12 0M12 6v3M5 10l2 2M19 10l-2 2'),dhuhr:'<circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" stroke-width="1.9"/>'+P_('M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2'),asr:'<circle cx="9" cy="10" r="4" fill="none" stroke="currentColor" stroke-width="1.9"/>'+P_('M9 18h11M13 14h7'),maghrib:P_('M3 17h18M7 17a5 5 0 0 1 10 0M12 4v6M9 7l3 3 3-3'),isha:IC.adhkar};
function cityDate(tz,add){const p=new Intl.DateTimeFormat('en-CA',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());const g=t=>+p.find(x=>x.type===t).value;return new Date(g('year'),g('month')-1,g('day')+add)}
function times(pl,add){if(!window.adhan)return null;const prm=adhan.CalculationMethod[P.method]();prm.madhab=adhan.Madhab[P.madhab];return new adhan.PrayerTimes(new adhan.Coordinates(pl.lat,pl.lng),cityDate(pl.tz,add),prm)}
const fmt=(d,tz)=>new Intl.DateTimeFormat('ar-EG',{timeZone:tz,hour:'numeric',minute:'2-digit',hour12:true}).format(d);
function nextPrayer(pl){const now=new Date(),t=times(pl,0);if(!t)return null;for(const [k,n] of NAMES){if(k==='sunrise')continue;if(t[k]>now)return{k,n,at:t[k],t}}const tm=times(pl,1);return{k:'fajr',n:'الفجر',at:tm.fajr,t,tom:true}}
function hms(ms){const s=Math.max(0,Math.floor(ms/1000));return [Math.floor(s/3600),Math.floor(s%3600/60),s%60].map(v=>String(v).padStart(2,'0')).join(':')}
const greg=tz=>new Intl.DateTimeFormat('ar-EG',{timeZone:tz,weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(new Date());
let QD=0;
function qiblaDeg(pl){try{return adhan.Qibla(new adhan.Coordinates(pl.lat,pl.lng))}catch(e){return 0}}
function drawPrayer(){
  const pl=place();$('pCust').hidden=P.city!=='custom';
  const add=+$('pDay').value,t=times(pl,add);
  $('pSub').textContent=`${pl.name} · ${greg(pl.tz)} · ${hijriStr()}`;
  if(!t){$('pTab').innerHTML='<p>جارٍ تحميل أداة الحساب…</p>';return}
  const nx=nextPrayer(pl),now=new Date();
  $('pTab').innerHTML=NAMES.map(([k,n])=>{const isN=add===0&&nx&&!nx.tom&&nx.k===k,past=add===0&&t[k]<now&&!isN;
    return `<div class="pr${isN?' nx':''}${past?' past':''}"><svg viewBox="0 0 24 24">${PIC[k]}</svg><div><b>${n}</b>${isN?`<small>بعد <span id="pCd">${hms(nx.at-now)}</span></small>`:''}</div><time>${fmt(t[k],pl.tz)}</time></div>`}).join('');
}
function drawQibla(){
  const pl=place();QD=qiblaDeg(pl);
  $('qNeedle').setAttribute('transform',`rotate(${QD.toFixed(1)} 120 120)`);
  $('qSub').textContent='من '+pl.name;
  $('qTxt').innerHTML=`القبلة من ${esc(pl.name)}: <b style="color:#fff;font-size:22px">${ar(QD.toFixed(1))}°</b> من الشمال باتجاه عقارب الساعة`;
}
['pCity','pMethod','pMadhab','pDay','pLat','pLng'].forEach(id=>$(id).addEventListener('input',()=>{
  if(id==='pCity'&&$('pCity').value==='gps'){locate(true);return}
  if(id==='pCity'&&$('pCity').value!=='custom'){const c=CITIES[+$('pCity').value];$('pMethod').value=DEFM[c[1]]||'MuslimWorldLeague'}
  P={...P,city:$('pCity').value,method:$('pMethod').value,madhab:$('pMadhab').value,lat:$('pLat').value,lng:$('pLng').value};st.set('pr',P);drawPrayer();reschedule();
}));

/* ---- GPS ---- */
function dist(a,b,c,d){const r=Math.PI/180,x=Math.sin((c-a)*r/2)**2+Math.cos(a*r)*Math.cos(c*r)*Math.sin((d-b)*r/2)**2;return 12742*Math.asin(Math.sqrt(x))}
function getPos(){
  if(NATIVE&&GEO)return GEO.requestPermissions().catch(()=>null).then(()=>GEO.getCurrentPosition({enableHighAccuracy:false,timeout:15000,maximumAge:600000})).then(p=>p.coords);
  return new Promise((ok,no)=>{if(!navigator.geolocation)return no(new Error('none'));navigator.geolocation.getCurrentPosition(p=>ok(p.coords),no,{enableHighAccuracy:false,timeout:15000,maximumAge:600000})});
}
async function reverseName(lat,lng){try{const c=new AbortController();setTimeout(()=>c.abort(),6000);const r=await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=ar`,{signal:c.signal});const j=await r.json();return{name:j.city||j.locality||j.principalSubdivision||'',cc:j.countryCode||''}}catch(e){return null}}
let locating=false;
const gpsLabel=t=>document.querySelectorAll('.gpsTxt').forEach(x=>x.textContent=t);
async function locate(byUser){
  if(locating)return;locating=true;gpsLabel('جارٍ تحديد موقعك…');
  try{
    const c=await getPos();const lat=+c.latitude.toFixed(4),lng=+c.longitude.toFixed(4);
    let best=CITIES[0],bd=1e9;for(const x of CITIES){const d=dist(lat,lng,x[2],x[3]);if(d<bd){bd=d;best=x}}
    const rv=await reverseName(lat,lng);const cc=(rv&&rv.cc)||best[1],name=(rv&&rv.name)||(bd<60?best[0]:'موقعي الحالي');
    P={...P,city:'gps',gps:{lat,lng,name,cc},method:DEFM[cc]||'MuslimWorldLeague'};st.set('pr',P);
    cityOpts();$('pMethod').value=P.method;toast('تم تحديد موقعك: '+name);route();reschedule();
  }catch(e){
    if(P.city==='gps'&&!P.gps){P.city='0';st.set('pr',P)}cityOpts();
    if(byUser)toast(e&&e.code===1?'محتاجين إذن الموقع. فعّله من إعدادات الجهاز للتطبيق.':'تعذّر تحديد الموقع هنا. اختار مدينتك من القايمة.',4500);
  }finally{locating=false;gpsLabel(P.city==='gps'?'تحديث موقعي':'حدّد موقعي تلقائيًا')}
}
document.querySelectorAll('[data-gps]').forEach(b=>b.onclick=()=>locate(true));
gpsLabel(P.city==='gps'?'تحديث موقعي':'حدّد موقعي تلقائيًا');

/* ---- compass ---- */
let cmpOn=false,head=null,cmpEv=null,gotHead=false,okBuzz=false;
function onOri(e){
  let h=null;
  if(typeof e.webkitCompassHeading==='number')h=e.webkitCompassHeading;
  else if((e.absolute||e.type==='deviceorientationabsolute')&&e.alpha!=null)h=360-e.alpha;
  if(h==null)return;
  const so=(screen.orientation&&screen.orientation.angle)||window.orientation||0;h=(h+so+360)%360;gotHead=true;
  if(head==null)head=h;else{const d=((h-head+540)%360)-180;head=(head+d*0.25+360)%360}
  $('dial').style.transform=`rotate(${-head}deg)`;
  const off=((QD-head+540)%360)-180,ok=Math.abs(off)<5;
  $('cmp').classList.toggle('ok',ok);$('cmpT').textContent=ok?'أنت في اتجاه القبلة':'اتجاه القبلة';
  $('cmpS').textContent=ok?'ثبّت الموبايل كده.':`لِف ${off>0?'يمين':'شمال'} ${ar(Math.round(Math.abs(off)))}°`;
  if(ok&&!okBuzz){okBuzz=true;buzz(80)}if(!ok)okBuzz=false;
}
async function startCompass(){
  try{if(typeof DeviceOrientationEvent!=='undefined'&&typeof DeviceOrientationEvent.requestPermission==='function'){const r=await DeviceOrientationEvent.requestPermission();if(r!=='granted')throw 0}}
  catch(e){if(/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)){$('cmpS').textContent='محتاجين إذن الحركة والاتجاه عشان البوصلة تشتغل.';return}}
  cmpEv='ondeviceorientationabsolute' in window?'deviceorientationabsolute':'deviceorientation';
  addEventListener(cmpEv,onOri,true);cmpOn=true;gotHead=false;head=null;$('cmpBtn').textContent='إيقاف البوصلة';
  $('cmpS').textContent='حرّك الموبايل على شكل رقم ٨ لو الاتجاه مش مظبوط.';
  setTimeout(()=>{if(cmpOn&&!gotHead){stopCompass();$('cmpS').textContent='البوصلة مش متاحة على الجهاز أو المتصفح ده. استخدم الزاوية المكتوبة مع بوصلة الموبايل.'}},3500);
}
function stopCompass(){if(cmpEv)removeEventListener(cmpEv,onOri,true);cmpOn=false;head=null;$('dial').style.transform='';$('cmp').classList.remove('ok');$('cmpBtn').textContent='تشغيل البوصلة'}
$('cmpBtn').onclick=()=>cmpOn?stopCompass():startCompass();

/* ============ Alerts: adhan + adhkar reminders ============ */
const PR5=[['fajr','الفجر'],['dhuhr','الظهر'],['asr','العصر'],['maghrib','المغرب'],['isha','العشاء']];
const VOX=[...(window.VOICES||[]),{id:'chime',name:'نغمة هادئة بدل الأذان',b:1},{id:'silent',name:'إشعار بدون صوت (اهتزاز بس)',b:1}];
const DEF_AL={voice:VOX[0].id,fajrVoice:'same',adhan:true,prayers:{fajr:true,dhuhr:true,asr:true,maghrib:true,isha:true},pre:'0',morning:true,mOff:'20',evening:true,eOff:'15'};
let AL={...DEF_AL,...st.get('al',{})};AL.prayers={...DEF_AL.prayers,...(AL.prayers||{})};
if(!VOX.some(v=>v.id===AL.voice))AL.voice=VOX[0].id;
if(AL.fajrVoice!=='same'&&!VOX.some(v=>v.id===AL.fajrVoice))AL.fajrVoice='same';
const saveAL=()=>st.set('al',AL);
const vName=id=>(VOX.find(v=>v.id===id)||{}).name||'';
/* which voice + file is used for an adhan of this kind ('adhan' or 'fajr') */
function voiceOf(kind){const v=kind==='fajr'&&AL.fajrVoice!=='same'?AL.fajrVoice:AL.voice;return{v,fajr:kind==='fajr'}}
function voiceFile(v,fajr){if(v==='silent')return null;if(v==='chime')return 'audio/reminder.mp3';return `audio/voices/${v}${fajr?'_fajr':''}.mp3`}
function buildEvents(days){
  const pl=place(),now=Date.now(),ev=[];
  for(let d=0;d<days;d++){
    const t=times(pl,d);if(!t)break;
    PR5.forEach(([k,n],i)=>{if(AL.adhan&&AL.prayers[k]){
      ev.push({id:1000+d*20+i,at:t[k],kind:k==='fajr'?'fajr':'adhan',title:'حان الآن موعد أذان '+n,body:'حسب توقيت '+pl.name,link:'#prayer'});
      if(+AL.pre>0)ev.push({id:1000+d*20+5+i,at:new Date(t[k]-AL.pre*60000),kind:'pre',title:`باقي ${ar(AL.pre)} دقائق على أذان ${n}`,body:pl.name,link:'#prayer'})}});
    if(AL.morning)ev.push({id:1000+d*20+10,at:AL.mOff==='sunrise'?t.sunrise:new Date(+t.fajr+AL.mOff*60000),kind:'dhikr',title:'أذكار الصباح',body:'أصبحنا وأصبح الملك لله… اضغط لفتح الأذكار',link:'#morning'});
    if(AL.evening)ev.push({id:1000+d*20+11,at:AL.eOff==='maghrib'?new Date(t.maghrib-30*60000):new Date(+t.asr+AL.eOff*60000),kind:'dhikr',title:'أذكار المساء',body:'أمسينا وأمسى الملك لله… اضغط لفتح الأذكار',link:'#evening'});
  }
  return ev.filter(e=>+e.at>now+5000).sort((a,b)=>a.at-b.at);
}
const AUD={dhikr:'audio/reminder.mp3',pre:'audio/reminder.mp3'};
let player=null;
function playFile(f){stopAdhanAudio();if(!f){buzz([300,150,300]);return}try{player=new Audio(f);player.play().catch(()=>{})}catch(e){}}
function playAlert(kind){if(kind==='adhan'||kind==='fajr'){qa.pause();const x=voiceOf(kind);playFile(voiceFile(x.v,x.fajr))}else playFile(AUD[kind])}
function stopAdhanAudio(){if(player){try{player.pause()}catch(e){}player=null}}
function showAlarm(ev,withSound){
  if(ev.kind==='dhikr'||ev.kind==='pre'){toast(ev.title,6000);if(withSound)playAlert(ev.kind);return}
  $('alarmT').textContent=ev.title.replace('حان الآن موعد ','');$('alarmS').textContent=ev.title+' · '+ev.body;$('alarm').hidden=false;
  if(withSound)playAlert(ev.kind);
}
$('alarmX').onclick=()=>{stopAdhanAudio();prevId=null;$('alarm').hidden=true};
let webTimers=[];
function webNotify(ev){try{if('Notification' in window&&Notification.permission==='granted'){const n=new Notification(ev.title,{body:ev.body,tag:'yaqeen-'+ev.id,lang:'ar',dir:'rtl',icon:'icons/icon-192.png'});n.onclick=()=>{focus();location.hash=ev.link}}}catch(e){}}
function scheduleWeb(){webTimers.forEach(clearTimeout);webTimers=[];buildEvents(2).filter(e=>e.at-Date.now()<26*3600e3).forEach(e=>webTimers.push(setTimeout(()=>{webNotify(e);showAlarm(e,true)},e.at-Date.now())))}
let chMade={},lastCount=0,lastDays=0;
function chanFor(kind){
  if(kind==='pre'||kind==='dhikr')return{id:'reminders',name:'تذكير الأذكار',sound:'reminder.mp3',ios:'reminder.caf'};
  const {v,fajr}=voiceOf(kind);
  if(v==='silent')return{id:'adhan_silent',name:'الأذان — بدون صوت',sound:null,ios:undefined};
  if(v==='chime')return{id:'adhan_chime',name:'الأذان — نغمة هادئة',sound:'reminder.mp3',ios:'reminder.caf'};
  const f=`adhan_${v}${fajr?'_fajr':''}`;return{id:f,name:(fajr?'أذان الفجر — ':'الأذان — ')+vName(v),sound:f+'.mp3',ios:f+'.caf'};
}
async function ensureChannel(c){
  if(NV.platform!=='android'||chMade[c.id])return;chMade[c.id]=1;
  const o={id:c.id,name:c.name,description:c.name,importance:c.sound?5:4,visibility:1,vibration:true,lights:true};if(c.sound)o.sound=c.sound;
  try{await LN.createChannel(o)}catch(e){}
}
const YQ=NV.Yaqeen||null;
/* android raw-resource name of the adhan sound for this kind ('' = silent) */
function rawSound(kind){const {v,fajr}=voiceOf(kind);if(v==='silent')return '';if(v==='chime')return 'reminder';return `adhan_${v}${fajr?'_fajr':''}`}
let nativeAdhanCount=0,exactOK=true;
async function scheduleNative(){setTimeout(()=>window.YL&&YL.pushWidget(),500);
  try{const p=await LN.getPending();const ids=(p.notifications||[]).map(n=>n.id).filter(id=>id>=1000&&id<=2999);if(ids.length)await LN.cancel({notifications:ids.map(id=>({id}))})}catch(e){}
  const all=buildEvents(31);
  // Android: the adhan itself is an alarm played by Yaqeen's own service (full sound + stop button)
  const useNative=!!YQ&&NV.platform==='android';
  const adhanEv=useNative?all.filter(e=>(e.kind==='adhan'||e.kind==='fajr')&&rawSound(e.kind)!==''):[];
  if(useNative){
    const alarms=adhanEv.map((e,k)=>({id:3000+k,at:+e.at,sound:rawSound(e.kind),title:e.title,body:e.body}));
    try{const r=await YQ.scheduleAdhan({alarms});nativeAdhanCount=r.scheduled||0;exactOK=r.exact!==false}catch(e){nativeAdhanCount=0;console.warn(e)}
    if(alarms.length){const last=alarms[alarms.length-1].at;try{await ensureChannel(chanFor('dhikr'));await LN.schedule({notifications:[{id:2999,title:'افتح يقين',body:'علشان مواعيد الأذان تتجدد للشهر الجاي',schedule:{at:new Date(last-3*864e5),allowWhileIdle:true},channelId:chanFor('dhikr').id,smallIcon:'ic_stat_icon',extra:{link:'#prayer'}}]})}catch(e){}}
  }
  const rest=all.filter(e=>!adhanEv.includes(e));
  const perDay=Math.max(1,(AL.adhan&&!useNative?PR5.filter(([k])=>AL.prayers[k]).length:0)+(AL.adhan&&+AL.pre>0?PR5.filter(([k])=>AL.prayers[k]).length:0)+(AL.morning?1:0)+(AL.evening?1:0)+(useNative&&rawSound('adhan')===''&&AL.adhan?5:0));
  const days=Math.max(1,Math.min(7,Math.floor(60/perDay)));lastDays=days;
  const lim=Date.now()+(days+1)*864e5,ev=rest.filter(e=>+e.at<lim).slice(0,60),ios=NV.platform==='ios';
  if(!ev.length){lastCount=nativeAdhanCount;return}
  const C={};for(const k of ['adhan','fajr','pre','dhikr']){C[k]=chanFor(k);await ensureChannel(C[k])}
  await LN.schedule({notifications:ev.map(e=>({id:e.id,title:e.title,body:e.body,schedule:{at:e.at,allowWhileIdle:true},channelId:C[e.kind].id,smallIcon:'ic_stat_icon',sound:ios?C[e.kind].ios:undefined,extra:{link:e.link,kind:e.kind,title:e.title,body:e.body},foreground:true}))});
  lastCount=ev.length+nativeAdhanCount;
}
let resT=null;
function reschedule(){clearTimeout(resT);resT=setTimeout(async()=>{try{if(NATIVE&&LN)await scheduleNative();else scheduleWeb()}catch(e){console.warn(e)}if(view()==='settings')drawSettings()},300)}
function initAlerts(){
  if(NATIVE&&LN){
    try{LN.addListener('localNotificationActionPerformed',a=>{const x=a.notification.extra||{};if(x.link)location.hash=x.link})}catch(e){}
    try{LN.addListener('localNotificationReceived',n=>{const x=n.extra||{};if(x.kind)showAlarm({kind:x.kind,title:x.title||n.title,body:x.body||n.body},false)})}catch(e){}
  }
  addEventListener('pointerdown',()=>{try{const a=new Audio(AUD.dhikr);a.muted=true;a.play().then(()=>a.pause()).catch(()=>{})}catch(e){}},{once:true});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)reschedule()});
  let day=new Date().getDate();setInterval(()=>{const d=new Date().getDate();if(d!==day){day=d;reschedule();if(view()==='home')drawHome()}},60000);
  reschedule();
}
async function permState(){if(NATIVE&&LN){try{return (await LN.checkPermissions()).display}catch(e){return 'unknown'}}try{return 'Notification' in window?Notification.permission:'unsupported'}catch(e){return 'unsupported'}}

/* ============ Theme ============ */
let THEME=st.get('theme','light');
function applyTheme(){const r=document.documentElement;if(THEME==='auto')delete r.dataset.theme;else r.dataset.theme=THEME;const m=document.querySelector('meta[name=theme-color]');if(m)m.content='#023B38'}
applyTheme();
/* ============ Settings ============ */
$('sRec').innerHTML=RECITERS.map((r,i)=>`<option value="${i}">${esc(recName(i))}</option>`).join('');
async function drawSettings(){
  $('sAyd').checked=st.get('aydOn',true);
  $('sAdhan').checked=AL.adhan;$('gAdhan').classList.toggle('off',!AL.adhan);
  $('sPrayers').innerHTML=PR5.map(([k,n])=>`<div class="row"><div><b>${n}</b></div><label class="sw2"><input type="checkbox" data-p="${k}"${AL.prayers[k]?' checked':''} aria-label="أذان ${n}"><i></i></label></div>`).join('');
  $('sPre').value=AL.pre;$('sMorning').checked=AL.morning;$('sMOff').value=AL.mOff;$('sEvening').checked=AL.evening;$('sEOff').value=AL.eOff;
  drawVoices();
  $('sRec').value=PL.r;$('sHadj').value=String(HADJ);$('sTheme').value=THEME;
  const ps=await permState(),pl=place();
  const permTxt={granted:'مسموح ✓',denied:'مرفوض — فعّله من إعدادات الجهاز',default:'لسه ما اتسمحش',prompt:'لسه ما اتسمحش','prompt-with-rationale':'لسه ما اتسمحش',unsupported:'غير متاح هنا'}[ps]||ps;
  $('sPerm').hidden=ps==='granted'||ps==='unsupported';
  let ns=null;if(YQ){try{ns=await YQ.status()}catch(e){}}
  $('gAndroid').hidden=!YQ;$('gLog').hidden=!YQ;$('gUnlock').hidden=false;
  $('sUnlock').checked=!!st.get('unlockDhikr',false);$('uNote').textContent=YQ?'كل مرة تفتح قفل الموبايل هيظهرلك ذكر قصير في الإشعارات.':'الميزة دي بتشتغل في تطبيق أندرويد بس.';$('sUnlock').disabled=!YQ;
  if(ns){$('aVol').textContent=ns.alarmVol===0?'صوت المنبّه على الصفر — يقين هيعلّيه وقت الأذان بس ويرجّعه بعده':'صوت المنبّه شغال ✓';$('aVol').style.color='';
    try{const L=await YQ.getLog();const arr=JSON.parse(L.log||'[]');const RS={played:'اشتغل ✓','played:raised':'اشتغل ✓ (علّينا صوت المنبّه وقت الأذان)','played:muted':'اشتغل بس صوت المنبّه صفر',call:'ما اشتغلش علشان كنت في مكالمة',nosound:'إشعار بس (اخترت بدون صوت)'};
      $('aLog').innerHTML=arr.length?arr.slice(0,6).map(x=>{const r=RS[x.r]||(x.r.startsWith('fallback')?'الموبايل منع مشغّل الأذان — اشتغل كإشعار بصوت':'حصل خطأ');return `<li><b>${new Intl.DateTimeFormat('ar-EG',{weekday:'short',day:'numeric',month:'short',hour:'numeric',minute:'2-digit'}).format(new Date(x.t))}</b> · ${esc((x.title||'').replace('حان الآن موعد ',''))} — ${r}</li>`}).join(''):'<li>لسه ما فيش أذان اتسجّل</li>';
      $('aPend').textContent=`أذان متجدول لـ ${ar(L.pending)} صلاة قدام`}catch(e){}
    $('aExact').textContent=ns.exact?'مسموح ✓':'مش مسموح — الأذان ممكن يتأخر';$('aExactB').hidden=!!ns.exact;$('aBat').textContent=ns.battery?'بلا قيود ✓':'التطبيق ممكن يتقفل في الخلفية';$('aBatB').hidden=!!ns.battery;
    const oem=/xiaomi|redmi|poco|honor|huawei|oppo|realme|oneplus|vivo/.test(ns.maker);$('aOem').hidden=!oem;$('aOemT').textContent=({xiaomi:'شاومي',redmi:'شاومي',poco:'شاومي',honor:'هونر',huawei:'هواوي',oppo:'أوبو',realme:'ريلمي',oneplus:'ون بلس',vivo:'فيفو'})[ns.maker.split(' ')[0]]||ns.maker}
  const nx=buildEvents(2)[0];
  $('sStat').innerHTML=`الموقع: <b>${esc(pl.name)}</b> · الإشعارات: <b>${permTxt}</b><br>`+
   (NATIVE?`التنبيهات مجدولة لـ ${ar(lastDays)} أيام قدام (${ar(lastCount)} تنبيه) وبتشتغل والتطبيق مقفول، وبتتجدد كل ما تفتح التطبيق.`:'أنت على نسخة المتصفح: الأذان والتنبيهات بتشتغل طول ما الصفحة مفتوحة. عشان تشتغل والتطبيق مقفول استخدم تطبيق الموبايل.')+
   (nx?`<br>التنبيه الجاي: <b>${esc(nx.title)}</b> الساعة ${fmt(nx.at,pl.tz)}`:'');
}
$('sAdhan').onchange=e=>{AL.adhan=e.target.checked;saveAL();reschedule();drawSettings()};
$('sPrayers').addEventListener('change',e=>{const k=e.target.dataset.p;if(!k)return;AL.prayers[k]=e.target.checked;saveAL();reschedule()});
[['sPre','pre'],['sMOff','mOff'],['sEOff','eOff']].forEach(([id,k])=>$(id).onchange=e=>{AL[k]=e.target.value;saveAL();reschedule()});
[['sMorning','morning'],['sEvening','evening']].forEach(([id,k])=>$(id).onchange=e=>{AL[k]=e.target.checked;saveAL();reschedule()});
$('sRec').onchange=e=>{PL.r=+e.target.value;st.set('rec',PL.r)};
$('sTheme').onchange=e=>{THEME=e.target.value;st.set('theme',THEME);applyTheme()};
$('sHadj').onchange=e=>{HADJ=+e.target.value;st.set('hadj',HADJ);toast('تم تعديل التاريخ الهجري')};
$('sPerm').onclick=async()=>{
  try{if(NATIVE&&LN){await LN.requestPermissions();if(NV.platform==='android'){try{const x=await LN.checkExactNotificationSetting();if(x.exact_alarm!=='granted')await LN.changeExactNotificationSetting()}catch(e){}}}
      else if('Notification' in window)await Notification.requestPermission();else toast('الإشعارات مش متاحة في المتصفح ده.')}catch(e){toast('تعذّر طلب الإذن هنا.')}
  reschedule();drawSettings();
};
const UNLOCK=['سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ','لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ','أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ','اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ','لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ','سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ','حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ، عَلَيْهِ تَوَكَّلْتُ، وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ','لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ','رَبِّ اغْفِرْ لِي وَتُبْ عَلَيَّ إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيمُ','يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ','سُبْحَانَ اللَّهِ وَبِحَمْدِهِ: عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ','رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا','اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ','رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ','اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ'];
async function applyUnlock(on){if(!YQ)return;try{if(on&&LN){try{await LN.requestPermissions()}catch(e){}}await YQ.setDhikrOnUnlock({enabled:on,items:UNLOCK})}catch(e){toast('تعذّر تشغيل الميزة: '+e.message)}}
$('sUnlock').onchange=async e=>{st.set('unlockDhikr',e.target.checked);await applyUnlock(e.target.checked);toast(e.target.checked?'هيظهرلك ذكر كل ما تفتح القفل':'اتقفل ذكر فتح القفل')};
$('aExactB').onclick=async()=>{if(YQ){await YQ.openExactAlarmSettings();}};
$('aBatB').onclick=async()=>{if(YQ){await YQ.openBatterySettings();}};
$('aOemB').onclick=async()=>{if(YQ){const r=await YQ.openAutostart();if(r.opened==='details')toast('دوّر على «التشغيل التلقائي» أو «البطارية» وخليه مسموح');}};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&view()==='settings')drawSettings()});
$('sResched').onclick=()=>{reschedule();toast('تم تحديث مواعيد التنبيهات')};
$('tAdhan').onclick=async()=>{
  if(YQ){const snd=rawSound('adhan');if(!snd){toast('اخترت «إشعار بدون صوت»، فمفيش أذان يتسمع');return}
    try{await YQ.testAdhan({sound:snd,title:'تجربة الأذان',body:vName(AL.voice)+' — اضغط «إيقاف الأذان» من الإشعار'});toast('الأذان شغال — تقدر توقفه من الإشعار')}catch(e){toast('تعذّر تشغيل الأذان: '+e.message)}return}
  showAlarm({kind:'adhan',title:'تجربة تنبيه الأذان',body:vName(AL.voice)+' · اضغط إيقاف للإغلاق'},true)};
let prevId=null;
function drawVoices(){
  $('sVoices').innerHTML=VOX.map(v=>`<div class="vo${v.id===AL.voice?' on':''}"><label><input type="radio" name="voice" value="${esc(v.id)}"${v.id===AL.voice?' checked':''}>${esc(v.name)}</label>${v.id==='silent'?'':`<button data-pv="${esc(v.id)}" class="${prevId===v.id?'on':''}" aria-label="اسمع ${esc(v.name)}">${prevId===v.id?PAUSEI:PLAYI}</button>`}</div>`).join('');
  $('sFajrV').innerHTML='<option value="same">نفس المؤذن (أذان الفجر الخاص بيه)</option>'+VOX.filter(v=>v.id!=='silent'||true).map(v=>`<option value="${esc(v.id)}">${esc(v.name)}</option>`).join('');
  $('sFajrV').value=AL.fajrVoice;
}
$('sVoices').addEventListener('change',e=>{if(e.target.name!=='voice')return;AL.voice=e.target.value;saveAL();reschedule();drawVoices();toast('المؤذن: '+vName(AL.voice))});
$('sVoices').addEventListener('click',e=>{const b=e.target.closest('[data-pv]');if(!b)return;const id=b.dataset.pv;
  if(prevId===id){stopAdhanAudio();prevId=null;drawVoices();return}
  qa.pause();playFile(voiceFile(id,false));prevId=id;drawVoices();if(player)player.onended=()=>{prevId=null;drawVoices()}});
$('sFajrV').onchange=e=>{AL.fajrVoice=e.target.value;saveAL();reschedule();const f=voiceOf('fajr');qa.pause();playFile(voiceFile(f.v,true));toast('أذان الفجر: '+vName(f.v))};

/* ============ Home ============ */
async function homeWarn(){if(!YQ){$('hWarn').hidden=true;return}try{const ns=await YQ.status();const bad=!ns.exact||!ns.battery;
  if(!ns.battery&&AL.adhan&&!st.get('askedBat',false)){st.set('askedBat',true);setTimeout(()=>{if(!document.hidden)YQ.openBatterySettings().catch(()=>{})},3500)}$('hWarn').hidden=!bad||!AL.adhan;
  $('hWarnT').textContent=!ns.exact?'الأذان ممكن ما يشتغلش في ميعاده — محتاج إذن «المنبّهات الدقيقة»':'الموبايل ممكن يقفل الأذان علشان توفير البطارية — دوسي «سماح»'}catch(e){}}
function drawHome(){homeWarn();
  const pl=place();$('hCity').textContent='الصلاة القادمة · '+pl.name;
  $('hHijri').textContent=hijriStr();$('hGreg').textContent=greg(pl.tz);
  const nx=nextPrayer(pl);
  if(nx){$('hNext').textContent=nx.n+' · '+fmt(nx.at,pl.tz);$('hCd').textContent=hms(nx.at-new Date());
    $('hStrip').innerHTML=NAMES.map(([k,n])=>`<div class="${!nx.tom&&nx.k===k?'nx':''}"><b>${fmt(nx.t[k],pl.tz).replace(/\s?[صم]$/,'')}</b><span>${n}</span></div>`).join('')}
  $('tdTr').textContent=ar(pct(getTr(dkey())))+'٪';$('tdTs').textContent=ar(tsDay().n);
  const last=st.get('last',null);
  if(last){$('tdQ').href='#page-'+(last.p||pageOf(last.s,last.a));$('tdQt').textContent='سورة '+META[last.s-1][0];$('tdQs').textContent='علامة القراءة · الآية '+ar(last.a+1)}
  if(window.YL){YL.drawHomeLearn();YL.drawHomeAyd()}
}
let lastNx=null;
setInterval(()=>{
  const v=view();if(v!=='home'&&v!=='prayer')return;
  const nx=nextPrayer(place());if(!nx)return;
  const key=nx.k+(nx.tom?'t':'');if(lastNx&&lastNx!==key){lastNx=key;v==='home'?drawHome():drawPrayer();return}lastNx=key;
  const s=hms(nx.at-new Date());if(v==='home')$('hCd').textContent=s;else{const c=$('pCd');if(c)c.textContent=s}
},1000);

/* ============ Router ============ */
function adhkarDefault(){const t=times(place(),0);if(!t)return 'morning';const n=new Date();return n>=t.fajr&&n<t.asr?'morning':'evening'}
function view(){const h=location.hash.slice(1);if(/^(surah|page)-\d+$/.test(h))return 'surah';if(/^tafsir-\d+$/.test(h))return 'tafsirs';if(h==='morning'||h==='evening'||h==='adhkar')return 'adhkar';if(/^lesson-\d+$/.test(h))return 'lesson';return ['quran','listen','prayer','qibla','tasbeeh','tafsir','notes','tracker','calendar','contact','learn','quiz','settings'].includes(h)?h:'home'}
function route(){
  const h=location.hash.slice(1),v=view();
  if(h==='adhkar'){location.replace('#'+adhkarDefault());return}
  document.querySelectorAll('[data-view]').forEach(s=>s.hidden=s.dataset.view!==v);
  const nk=v==='surah'?'quran':v==='tafsirs'||v==='notes'?'tafsir':v==='lesson'||v==='quiz'?'learn':v;
  document.querySelectorAll('.tnav a,.bnav a').forEach(a=>a.classList.toggle('on',a.dataset.k===nk));
  if(v!=='surah')$('aBar').hidden=true;
  if(v!=='qibla'&&cmpOn)stopCompass();
  $('sheet').hidden=true;
  const D={home:drawHome,quran:()=>{drawGrid($('sIn').value);drawContinue()},listen:drawListen,prayer:drawPrayer,qibla:drawQibla,tasbeeh:drawTasbeeh,tafsir:drawTafsirIndex,notes:()=>{drawNotes();loadQ().then(drawNotes).catch(()=>{})},tracker:drawTracker,calendar:drawCalendar,contact:drawContact,learn:()=>window.YL&&YL.drawLearn(),quiz:()=>window.YL&&YL.drawQuiz(),settings:drawSettings};
  if(v==='adhkar')drawAdhkar(h);
  else if(v==='surah'){const n=parseInt(h.split('-')[1],10)||1;if(h.startsWith('surah-')){openSurahRoute(Math.min(114,Math.max(1,n)));return}renderPage(Math.min(604,Math.max(1,n)))}
  else if(v==='lesson'){if(window.YL)YL.openLesson((parseInt(h.slice(7))||1)-1)}
  else if(v==='tafsirs')openTafsir(Math.min(114,Math.max(1,parseInt(h.slice(7))||1)));
  else D[v]&&D[v]();
  if(v!=='surah')scrollTo(0,0);
  syncPlayUI();
}
/* ===== contact & suggestions ===== */
const CONTACT={whatsapp:'',email:''};   // صاحبة التطبيق: رقم واتساب بالصيغة الدولية من غير + (مثال 2010xxxxxxx) والإيميل
const SITE='https://yaqeenapp.github.io/yaqeen/';
let ctT='اقتراح';
$('ctType').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;ctT=b.dataset.t;
  $('ctType').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));$('ctInfo').hidden=ctT!=='مشكلة'});
async function ctText(){const n=$('ctName').value.trim(),m=$('ctMsg').value.trim();
  let t=`يقين — ${ctT}\n${n?'الاسم: '+n+'\n':''}\n${m}`;
  if(ctT==='مشكلة'){let d=`\n\n— الجهاز: ${navigator.userAgent.match(/Android [\d.]+|iPhone OS [\d_]+|Windows NT [\d.]+|Mac OS X [\d_]+/)?.[0]||'غير معروف'}`;
    if(YQ){try{const s=await YQ.status();d+=` · ${s.maker} · SDK ${s.sdk} · منبّهات دقيقة ${s.exact?'✓':'✗'} · بطارية ${s.battery?'✓':'✗'}`;
      const L=JSON.parse((await YQ.getLog()).log||'[]').slice(0,3).map(x=>x.r).join('، ');if(L)d+=`\n— آخر أذان: ${L}`}catch(e){}}
    t+=d+(NV.isNative?' · التطبيق':' · الموقع')}
  return t}
function drawContact(){
  const b=[];
  if(CONTACT.whatsapp)b.push(`<button class="wa" id="ctWa">${'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.2 1.4z"/></svg>'}إرسال على واتساب</button>`);
  if(CONTACT.email)b.push(`<button class="ml" id="ctMl"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18v12H3zM3 7l9 6 9-6"/></svg>إرسال بالإيميل</button>`);
  $('ctBtns').innerHTML=b.join('')||'<p class="note">طريقة التواصل هتتضاف قريب.</p>';
  const need=()=>{if(!$('ctMsg').value.trim()){toast('اكتب الرسالة الأول');$('ctMsg').focus();return false}return true};
  if($('ctWa'))$('ctWa').onclick=async()=>{if(!need())return;open('https://wa.me/'+CONTACT.whatsapp+'?text='+encodeURIComponent(await ctText()),'_blank')};
  if($('ctMl'))$('ctMl').onclick=async()=>{if(!need())return;location.href='mailto:'+CONTACT.email+'?subject='+encodeURIComponent('يقين — '+ctT)+'&body='+encodeURIComponent(await ctText())};
  $('ctShareWa').href='https://wa.me/?text='+encodeURIComponent('يقين — رحلة قلب مطمئن 🤍\nقرآن وأذكار ومواقيت الصلاة والأذان، صدقة جارية\n'+SITE);
}
$('ctCopy').onclick=async()=>{try{await navigator.clipboard.writeText(SITE);toast('تم نسخ رابط يقين')}catch(e){toast(SITE)}};
$('sAyd').onchange=e=>{st.set('aydOn',e.target.checked);if(e.target.checked&&window.YL)YL.showAyd(true)};
addEventListener('hashchange',route);
route();
loadQ().catch(()=>{});
initAlerts();
if(YQ&&st.get('unlockDhikr',false))applyUnlock(true);
if(!st.get('askedGps',false)){st.set('askedGps',true);setTimeout(()=>locate(false),600)}
const SANDBOX=/claude\.ai|claudeusercontent/.test(location.host)||location.protocol!=='https:';
if('serviceWorker' in navigator&&!NATIVE&&!SANDBOX){try{
  const had=!!navigator.serviceWorker.controller;let reloaded=false;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!reloaded){reloaded=true;location.reload()}});
  navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{r.update().catch(()=>{});document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update().catch(()=>{})})}).catch(()=>{});
}catch(e){}}
window.claude?.hot?.snapshot?.(()=>({q:$('sIn').value}));
window.claude?.hot?.ready?.(d=>{if(d&&d.q){$('sIn').value=d.q;if(view()==='quran')drawGrid(d.q)}});

/* يقين — آية اليوم، اختبر معلوماتك، دروس قصيرة كل يوم، وبيانات الويدجت
   يعتمد على الدوال العامة في app.js: $, st, ar, esc, toast, META, loadQ, Q, pageOf, juzOf, getTafsir, playOneAyah, startMemo, dkey, place, times */
(function(){
'use strict';
const dayNum=(d=new Date())=>Math.floor((d-new Date(d.getFullYear(),0,1))/864e5)+d.getFullYear()*366;
const seeded=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const shuffle=(a,r)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=(a,r)=>a[Math.floor(r()*a.length)];
const sName=s=>META[s-1][0],sCount=s=>META[s-1][2];
const addDays=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};

/* ================= آية اليوم ================= */
// آيات قصيرة مطمئنة — [سورة, آية] (ترقيم المصحف)
const AYD=[[13,28],[94,5],[94,6],[2,152],[2,186],[65,3],[39,53],[40,60],[14,7],[3,139],[2,153],[12,87],[20,46],[93,3],[93,5],[2,286],[16,128],[29,69],[33,41],[2,45],[47,7],[49,10],[2,201],[7,23],[14,40],[25,74],[26,80],[87,14],[3,8],[20,25],[55,13],[2,216],[57,4],[50,16],[8,46],[2,155],[3,200],[11,115],[17,80],[21,87],[28,24],[39,10],[42,19],[64,11],[65,2],[73,8],[3,173],[9,51],[35,2],[6,162]];
function aydRef(off=0){const[s,a]=AYD[dayNum(addDays(new Date(),off))%AYD.length];return{s,a:a-1}}
async function aydText(s,a){const q=await loadQ();return q[s-1][3][a]}
async function showAyd(force){
  if(!force&&(!st.get('aydOn',true)||st.get('aydSeen','')===dkey()))return;
  const{s,a}=aydRef();let t;try{t=await aydText(s,a)}catch(e){return}
  $('aydT').textContent=t;$('aydR').textContent=`سورة ${sName(s)} · الآية ${ar(a+1)}`;
  $('aydGo').href='#page-'+pageOf(s,a);$('aydGo').onclick=()=>{flashAyah(s,a);closeAyd()};
  $('aydSh').onclick=()=>shareText(`${t}\n﴿${sName(s)}: ${ar(a+1)}﴾\n\nمن تطبيق يقين — صدقة جارية\n${SITE_URL}`);
  $('aydOv').hidden=false;document.body.classList.add('noscroll');st.set('aydSeen',dkey());
}
function closeAyd(){$('aydOv').hidden=true;document.body.classList.remove('noscroll')}
function flashAyah(s,a){try{flash={s,a}}catch(e){}}
const SITE_URL='https://yaqeenapp.github.io/yaqeen/';
async function shareText(text){
  try{if(navigator.share){await navigator.share({text});return}}catch(e){if(e&&e.name==='AbortError')return}
  open('https://wa.me/?text='+encodeURIComponent(text),'_blank');
}
$('aydX').onclick=closeAyd;
$('aydOv').addEventListener('click',e=>{if(e.target.id==='aydOv'||e.target.classList.contains('aydbg'))closeAyd()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('aydOv').hidden)closeAyd()});
async function drawHomeAyd(){const{s,a}=aydRef();try{const t=await aydText(s,a);$('hAyah').textContent=t;$('hAyahRef').textContent=`سورة ${sName(s)} · ${ar(a+1)}`}catch(e){}}

/* ================= بنك الأسئلة ================= */
// مكية/مدنية: السور المتفق عليها فقط
const MEDINAN=[2,3,4,5,8,9,24,33,47,48,49,57,58,59,60,61,62,63,65,66];
const MECCAN=[6,7,10,11,12,17,18,19,20,21,23,25,26,27,28,29,30,31,32,34,35,36,37,38,39,40,41,42,43,44,45,46,50,51,52,53,54,56,67,68,69,70,71,72,73,74,75,78,79,80,81,82,84,85,86,87,88,89,90,91,92,93,94,95,96,101,103,104,105,106,108,109,111];
const FAMOUS=[1,18,36,55,56,67,112,113,114,2,3,19,12,78,87,93,94,97,103,108,110];
const FIXED=[
  {q:'كم عدد سور القرآن الكريم؟',a:'١١٤ سورة',w:['١١٢ سورة','١١٦ سورة','١٢٠ سورة']},
  {q:'كم عدد أجزاء القرآن الكريم؟',a:'٣٠ جزءًا',w:['٢٠ جزءًا','٦٠ جزءًا','٢٤ جزءًا']},
  {q:'ما أطول سورة في القرآن الكريم؟',a:'سورة البقرة',w:['سورة آل عمران','سورة النساء','سورة الأعراف']},
  {q:'ما السورة الوحيدة التي لا تبدأ بالبسملة؟',a:'سورة التوبة',w:['سورة الأنفال','سورة الفاتحة','سورة النمل']},
  {q:'ما السورة التي ذُكرت فيها البسملة مرتين؟',a:'سورة النمل',w:['سورة التوبة','سورة الفاتحة','سورة يس']},
  {q:'ما أعظم آية في كتاب الله كما أخبر النبي ﷺ؟',a:'آية الكرسي',w:['آخر آية في البقرة','أول آية في الفاتحة','آية النور']},
  {q:'أيّ سورة أخبر النبي ﷺ أنها تعدل ثلث القرآن؟',a:'سورة الإخلاص',w:['سورة الفاتحة','سورة الكافرون','سورة الملك']},
  {q:'في أي شهر أُنزل القرآن الكريم؟',a:'شهر رمضان',w:['شهر شعبان','شهر رجب','شهر ذي الحجة'],x:'﴿شَهْرُ رَمَضَانَ الَّذِي أُنزِلَ فِيهِ الْقُرْآنُ﴾ البقرة ١٨٥'},
  {q:'ليلة القدر خير من…؟',a:'ألف شهر',w:['مائة شهر','سبعين شهرًا','ألف يوم'],x:'﴿لَيْلَةُ الْقَدْرِ خَيْرٌ مِّنْ أَلْفِ شَهْرٍ﴾ القدر ٣'},
  {q:'ما السورة التي تُسمّى «أمّ الكتاب»؟',a:'سورة الفاتحة',w:['سورة البقرة','سورة الإخلاص','سورة يس']},
  {q:'كم عدد أركان الإسلام؟',a:'خمسة',w:['ستة','أربعة','سبعة']},
  {q:'كم عدد أركان الإيمان؟',a:'ستة',w:['خمسة','أربعة','سبعة']},
  {q:'كم عدد ركعات صلاة الفجر (الفريضة)؟',a:'ركعتان',w:['ثلاث ركعات','أربع ركعات','ركعة واحدة']},
  {q:'كم عدد ركعات صلاة المغرب؟',a:'ثلاث ركعات',w:['ركعتان','أربع ركعات','خمس ركعات']},
  {q:'كم عدد ركعات صلاة الظهر؟',a:'أربع ركعات',w:['ركعتان','ثلاث ركعات','خمس ركعات']},
  {q:'كم عدد ركعات صلاة العشاء؟',a:'أربع ركعات',w:['ركعتان','ثلاث ركعات','خمس ركعات']},
  {q:'كم عدد الصلوات المفروضة في اليوم والليلة؟',a:'خمس صلوات',w:['ثلاث صلوات','ست صلوات','سبع صلوات']},
  {q:'ما فضل صيام يوم عرفة لغير الحاج؟',a:'يكفّر السنة الماضية والسنة الباقية',w:['يكفّر السنة التي قبله فقط','يعدل صيام شهر','يعدل حجة']},
  {q:'ما فضل صيام يوم عاشوراء؟',a:'يكفّر السنة التي قبله',w:['يكفّر سنتين','يعدل صيام الدهر','يعدل عمرة']},
  {q:'في أي شهر يكون يوم عاشوراء؟',a:'شهر المحرم',w:['شهر رمضان','شهر ذي الحجة','شهر صفر']},
  {q:'يوم عرفة هو اليوم… من ذي الحجة',a:'التاسع',w:['العاشر','الثامن','الحادي عشر']},
];
const MATCH=[
  {q:'طابق الصيام بفضله أو حكمه:',items:['صيام رمضان','صيام يوم عرفة','صيام يوم عاشوراء','صيام الاثنين والخميس'],
   ans:['ركن من أركان الإسلام','يكفّر السنة الماضية والباقية','يكفّر السنة التي قبله','تُعرض فيهما الأعمال على الله']},
  {q:'طابق الصلاة بعدد ركعاتها:',items:['الفجر','المغرب','الظهر'],ans:['ركعتان','ثلاث ركعات','أربع ركعات']},
];

function qComplete(r,s){
  // أكمل الآية — من نص المصحف نفسه
  const V=Q[s-1][3];const cand=V.map((v,i)=>[v,i]).filter(([v])=>v.split(' ').length>=6);if(!cand.length)return null;
  const[v,i]=pick(cand,r),w=v.split(' '),cut=Math.max(3,Math.min(w.length-3,Math.floor(w.length/2)));
  const rest=w.slice(cut,cut+6).join(' ')+(w.length>cut+6?' …':'');
  const others=[];for(const[ov]of shuffle(cand,r)){if(ov===v)continue;const ow=ov.split(' ');const k=Math.min(ow.length-3,Math.floor(ow.length/2));const t=ow.slice(k,k+6).join(' ')+(ow.length>k+6?' …':'');if(t!==rest&&!others.includes(t))others.push(t);if(others.length===3)break}
  if(others.length<3){for(const x of shuffle(FAMOUS,r)){if(x===s)continue;const ov=Q[x-1][3][0];const ow=ov.split(' ');if(ow.length<4)continue;const t=ow.slice(1,7).join(' ');if(!others.includes(t))others.push(t);if(others.length===3)break}}
  return{t:'mc',q:`أكمل الآية من سورة ${sName(s)}:`,qa:w.slice(0,cut).join(' ')+' …',a:rest,w:others,x:`الآية ${ar(i+1)} من سورة ${sName(s)}`,ref:[s,i]};
}
function qCount(r,s){const n=sCount(s),set=new Set([n]);const opts=[];
  for(const d of shuffle([-3,-2,-1,1,2,3,4,5,-4,6],r)){const v=n+d;if(v>2&&!set.has(v)){set.add(v);opts.push(v)}if(opts.length===3)break}
  return{t:'mc',q:`كم عدد آيات سورة ${sName(s)}؟`,a:ar(n)+' آية',w:opts.map(v=>ar(v)+' آية')}}
function qType(r){const med=r()<.4,s=pick(med?MEDINAN:MECCAN,r);
  return{t:'mc',q:`سورة ${sName(s)}…`,a:med?'مدنية':'مكية',w:[med?'مكية':'مدنية']}}
function qNext(r){const s=1+Math.floor(r()*113),n=s+1,w=new Set();
  for(const d of shuffle([2,3,-1,4,5,-2],r)){const v=s+d;if(v>=1&&v<=114&&v!==n&&v!==s)w.add(v);if(w.size===3)break}
  return{t:'mc',q:`ما السورة التي تأتي بعد سورة ${sName(s)} في ترتيب المصحف؟`,a:'سورة '+sName(n),w:[...w].map(v=>'سورة '+sName(v))}}
function qJuz(r){const s=pick(FAMOUS.concat([7,10,17,24,29,36,48,57,67,78]),r),j=juzOf(s,0),w=new Set();
  for(const d of shuffle([-2,-1,1,2,3,-3],r)){const v=j+d;if(v>=1&&v<=30)w.add(v);if(w.size===3)break}
  return{t:'mc',q:`في أي جزء تبدأ سورة ${sName(s)}؟`,a:'الجزء '+ar(j),w:[...w].map(v=>'الجزء '+ar(v))}}
function qStart(r){const s=pick([1,36,55,56,67,78,87,93,94,97,103,108,110,112,113,114,18,19],r),w=new Set();
  for(const x of shuffle([1,36,55,56,67,78,87,93,94,97,103,108,110,112,113,114,18,19,20,50],r)){if(x!==s)w.add(x);if(w.size===3)break}
  return{t:'mc',q:'ما السورة التي أولها:',qa:Q[s-1][3][0].split(' ').slice(0,8).join(' '),a:'سورة '+sName(s),w:[...w].map(v=>'سورة '+sName(v))}}
function qFixed(r){const f=pick(FIXED,r);return{t:'mc',q:f.q,a:f.a,w:f.w,x:f.x}}
function qMatchCount(r){const ss=[],seen=new Set();for(const s of shuffle(FAMOUS,r)){const n=sCount(s);if(!seen.has(n)){seen.add(n);ss.push(s)}if(ss.length===4)break}
  return{t:'match',q:'طابق السورة بعدد آياتها:',items:ss.map(s=>'سورة '+sName(s)),ans:ss.map(s=>ar(sCount(s))+' آية')}}
function qMatchFixed(r){const m=pick(MATCH,r);return{t:'match',q:m.q,items:m.items,ans:m.ans}}
function makeQuiz(seed,n=5){
  const r=seeded(seed),out=[],gens=[()=>qComplete(r,pick(FAMOUS.concat([2,36,67,78,18]),r)),()=>qFixed(r),()=>qCount(r,pick(FAMOUS,r)),()=>qType(r),()=>qNext(r),()=>qJuz(r),()=>qStart(r),()=>qComplete(r,pick(FAMOUS,r)),()=>qFixed(r)];
  const order=shuffle(gens,r);let k=0;const sig=new Set();
  while(out.length<n&&k<40){const q=order[k%order.length]();k++;if(!q)continue;const key=q.q+(q.qa||'');if(sig.has(key))continue;sig.add(key);out.push(q)}
  out.splice(Math.min(3,out.length),0,r()<.5?qMatchCount(r):qMatchFixed(r));
  return out.slice(0,n+1);
}

/* ================= شاشة الاختبار ================= */
let QZ=null;
function qs(){return st.get('quiz',{done:0,right:0,total:0,best:0,days:{}})}
async function drawQuiz(){
  $('qzRun').hidden=true;$('qzHome').hidden=false;
  const s=qs(),today=s.days[dkey()];
  $('qzStats').innerHTML=`<div><b>${ar(s.done)}</b><span>اختبار خلّصته</span></div><div><b>${ar(s.total?Math.round(s.right/s.total*100):0)}٪</b><span>نسبة الإجابات الصحيحة</span></div><div><b>${ar(s.best)}</b><span>أعلى نتيجة</span></div>`;
  $('qzDayT').textContent=today!=null?`خلّصتيه النهارده: ${ar(today)} من ٦ — تقدر تعيده`:'٦ أسئلة جديدة كل يوم';
}
async function startQuiz(daily){
  try{await loadQ()}catch(e){toast('محتاج تحميل المصحف الأول');return}
  const seed=daily?dayNum()*7+13:Math.floor(Math.random()*1e9);
  QZ={list:makeQuiz(seed),i:0,right:0,daily,ans:null};
  $('qzHome').hidden=true;$('qzRun').hidden=false;scrollTo(0,0);drawQ();
}
function drawQ(){
  const q=QZ.list[QZ.i],N=QZ.list.length;QZ.ans=null;
  $('qzN').textContent=`سؤال ${ar(QZ.i+1)} من ${ar(N)}`;$('qzBar').style.width=((QZ.i)/N*100)+'%';
  $('qzQ').textContent=q.q;$('qzQa').hidden=!q.qa;$('qzQa').textContent=q.qa||'';
  $('qzNext').hidden=true;$('qzX').textContent='';
  if(q.t==='mc'){
    const r=seeded(QZ.i*31+7),opts=shuffle([q.a,...q.w],r);q._o=opts;
    $('qzO').innerHTML=opts.map((o,i)=>`<button class="qo" data-i="${i}"><span class="qt">${esc(o)}</span><i></i></button>`).join('');
    $('qzO').className='qzo'+(q.qa&&q.q.startsWith('أكمل')?' qv':'');
  }else{
    const r=seeded(QZ.i*17+3),ans=shuffle(q.ans.map((a,i)=>[a,i]),r);q._a=ans;q._pick={};
    $('qzQa').hidden=false;$('qzQa').innerHTML='<ol class="mi">'+q.items.map(x=>`<li>${esc(x)}</li>`).join('')+'</ol><small>دوس على الإجابات بالترتيب: الأول للبند ١، وبعده للبند ٢…</small>';
    $('qzO').className='qzo mt';
    $('qzO').innerHTML=ans.map(([a],k)=>`<button class="qo" data-k="${k}"><b class="nb"></b><span class="qt">${esc(a)}</span><i></i></button>`).join('');
  }
}
$('qzO').addEventListener('click',e=>{const b=e.target.closest('.qo');if(!b||!QZ)return;const q=QZ.list[QZ.i];if(QZ.ans)return;
  if(q.t==='mc'){const o=q._o[+b.dataset.i],ok=o===q.a;QZ.ans=true;if(ok)QZ.right++;
    $('qzO').querySelectorAll('.qo').forEach((x,i)=>{const isA=q._o[i]===q.a;x.classList.toggle('ok',isA);if(x===b&&!ok)x.classList.add('bad');x.querySelector('i').textContent=isA?'✓':(x===b?'✗':'');
      if(x===b)x.insertAdjacentHTML('beforeend',`<small class="tag">${ok?'إجابة صحيحة!':'إجابتك'}</small>`)});
    $('qzX').textContent=ok?(q.x||''):'الإجابة الصحيحة: '+q.a+(q.x?' — '+q.x:'');finishQ();
  }else{
    const k=+b.dataset.k,P=q._pick;
    const have=Object.entries(P).find(([,v])=>v===k);
    if(have){delete P[have[0]]}else{const next=[...Array(q.items.length).keys()].find(i=>P[i]==null);if(next==null)return;P[next]=k}
    $('qzO').querySelectorAll('.qo').forEach((x,kk)=>{const e2=Object.entries(P).find(([,v])=>v===kk);x.querySelector('.nb').textContent=e2?ar(+e2[0]+1):'';x.classList.toggle('on',!!e2)});
    if(Object.keys(P).length===q.items.length){QZ.ans=true;let all=true;
      $('qzO').querySelectorAll('.qo').forEach((x,kk)=>{const it=+Object.entries(P).find(([,v])=>v===kk)[0],ok=q._a[kk][1]===it;if(!ok)all=false;
        x.classList.add(ok?'ok':'bad');x.querySelector('i').textContent=ok?'✓':'✗';if(!ok)x.insertAdjacentHTML('beforeend',`<small class="tag">الصح: البند ${ar(q._a[kk][1]+1)}</small>`)});
      if(all)QZ.right++;$('qzX').textContent=all?'ممتاز! كل التوصيلات صح':'بصّ على التصحيح تحت كل إجابة';finishQ()}
  }});
function finishQ(){$('qzNext').hidden=false;$('qzNext').textContent=QZ.i+1<QZ.list.length?'التالي':'النتيجة';if(navigator.vibrate)try{navigator.vibrate(15)}catch(e){}}
$('qzNext').onclick=()=>{if(QZ.i+1<QZ.list.length){QZ.i++;drawQ();scrollTo(0,0)}else showResult()};
function showResult(){const N=QZ.list.length,s=qs();s.done++;s.right+=QZ.right;s.total+=N;s.best=Math.max(s.best,QZ.right);if(QZ.daily)s.days[dkey()]=QZ.right;
  const keys=Object.keys(s.days);if(keys.length>60)keys.slice(0,keys.length-60).forEach(k=>delete s.days[k]);st.set('quiz',s);
  $('qzBar').style.width='100%';$('qzN').textContent='النتيجة';$('qzQa').hidden=true;$('qzX').textContent='';
  const p=QZ.right/N;$('qzQ').textContent=`${ar(QZ.right)} من ${ar(N)} — ${p===1?'ما شاء الله! العلامة الكاملة':p>=.66?'أحسنت، بارك الله فيك':p>=.34?'كويس، كمّل وهتتحسن':'ولا يهمك، جرّب تاني وهتتعلم'}`;
  $('qzO').className='qzo';$('qzO').innerHTML=`<button class="qbtn" id="qzAgain">اختبار جديد</button><button class="qbtn sec" id="qzBack">رجوع</button>`;
  $('qzNext').hidden=true;$('qzAgain').onclick=()=>startQuiz(false);$('qzBack').onclick=()=>{QZ=null;drawQuiz()};
}
$('qzDay').onclick=()=>startQuiz(true);$('qzRand').onclick=()=>startQuiz(false);
$('qzClose').onclick=()=>{QZ=null;drawQuiz()};

/* ================= دروس قصيرة كل يوم: رحلة جزء عمّ ================= */
const PATH=[1,114,113,112,111,110,109,108,107,106,105,104,103,102,101,100,99,98,97,96,95,94,93,92,91,90,89,88,87,86,85,84,83,82,81,80,79,78];
const mins=s=>Math.max(5,Math.round(sCount(s)*0.6+4));
function ls(){return st.get('lessons',{done:{},days:[]})}
function lessonState(k){const L=ls(),s=PATH[k];if(L.done[s])return 'done';if(k===0)return 'open';
  const prev=L.done[PATH[k-1]];if(!prev)return 'locked';return prev===dkey()?'tomorrow':'open'}
function streak(){const L=ls(),set=new Set(L.days);let n=0,d=new Date();if(!set.has(dkey(d)))d=addDays(d,-1);while(set.has(dkey(d))){n++;d=addDays(d,-1)}return n}
function todayLesson(){for(let k=0;k<PATH.length;k++){const x=lessonState(k);if(x!=='done')return{k,state:x}}return null}
function drawLearn(){
  const L=ls(),n=Object.keys(L.done).length,t=todayLesson();
  $('lnStreak').textContent=ar(streak());$('lnProg').textContent=`${ar(n)} من ${ar(PATH.length)} درس`;$('lnBar').style.width=(n/PATH.length*100)+'%';
  $('lnList').innerHTML=PATH.map((s,k)=>{const x=lessonState(k);
    return `<a class="ln ${x}" ${x==='open'||x==='done'?`href="#lesson-${k+1}"`:''}><span class="lnd">${x==='done'?'✓':ar(k+1)}</span><span class="lnt"><b>اليوم ${ar(k+1)}: سورة ${esc(sName(s))}</b><small>${x==='locked'?'🔒 يتفتح بعد الدرس اللي قبله':x==='tomorrow'?'🔒 يتفتح بكرة إن شاء الله':x==='done'?'خلّصته — تقدر تراجعه':`${ar(sCount(s))} آيات · حوالي ${ar(mins(s))} دقيقة`}</small></span></a>`}).join('');
  if(t){const a=document.querySelector(`#lnList .ln:nth-child(${t.k+1})`);if(a)a.classList.add('cur')}
}
async function openLesson(k){
  const s=PATH[k];if(s==null){location.replace('#learn');return}
  const x=lessonState(k);if(x==='locked'||x==='tomorrow'){toast(x==='tomorrow'?'الدرس ده هيتفتح بكرة إن شاء الله':'خلّص الدرس اللي قبله الأول');location.replace('#learn');return}
  $('lsT').textContent=`اليوم ${ar(k+1)}: سورة ${sName(s)}`;$('lsM').textContent=`${ar(sCount(s))} آيات · حوالي ${ar(mins(s))} دقيقة · ${META[s-1][1]==='k'?'مكية':'مدنية'}`;
  $('lsBody').innerHTML='<div class="loading">جارٍ التحميل…</div>';$('lsQ').innerHTML='';$('lsDone').hidden=true;
  let q;try{q=await loadQ()}catch(e){$('lsBody').innerHTML='<div class="loading">تعذّر تحميل المصحف</div>';return}
  const V=q[s-1][3];
  $('lsBody').innerHTML=`<div class="lsa q">${s!==1&&s!==9?'<div class="basm">بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ</div>':''}${V.map((v,i)=>`<span class="ay" data-s="${s}" data-i="${i}">${esc(v)}<span class="an">${ar(i+1)}</span></span> `).join('')}</div>
    <div class="lsbtns"><button class="qbtn" id="lsPlay">▶ اسمع السورة</button><a class="qbtn sec" href="#page-${pageOf(s,0)}">افتحها في المصحف</a></div>
    <h3>المعنى — التفسير الميسر</h3><div id="lsTf" class="lstf"><div class="loading">جارٍ تحميل التفسير…</div></div>`;
  $('lsPlay').onclick=()=>startMemo(s,0,V.length-1);
  $('lsBody').querySelectorAll('.ay').forEach(el=>el.onclick=()=>playOneAyah(s,+el.dataset.i));
  getTafsir(s).then(tf=>{$('lsTf').innerHTML=tf.map((t,i)=>`<p><b>${ar(i+1)}</b> ${esc(t)}</p>`).join('')}).catch(()=>{$('lsTf').innerHTML=`<p class="note">${TFERR}</p>`});
  // سؤالين من السورة نفسها
  const r=seeded(s*101),qs2=[qComplete(r,s),qCount(r,s)].filter(Boolean);
  let right=0,answered=0;
  $('lsQ').innerHTML='<h3>سؤالين سريعين</h3>'+qs2.map((qq,n)=>{const o=shuffle([qq.a,...qq.w],seeded(s*7+n));qq._o=o;
    return `<div class="card lsqq" data-n="${n}"><p><b>${esc(qq.q)}</b>${qq.qa?`<br><span class="q">${esc(qq.qa)}</span>`:''}</p><div class="qzo${qq.qa?' qv':''}">${o.map((x,i)=>`<button class="qo" data-i="${i}"><span class="qt">${esc(x)}</span><i></i></button>`).join('')}</div></div>`}).join('');
  $('lsQ').querySelectorAll('.lsqq').forEach(c=>c.addEventListener('click',e=>{const b=e.target.closest('.qo');if(!b||c.dataset.ok)return;const qq=qs2[+c.dataset.n],o=qq._o[+b.dataset.i],ok=o===qq.a;c.dataset.ok=1;answered++;if(ok)right++;
    c.querySelectorAll('.qo').forEach((x,i)=>{const isA=qq._o[i]===qq.a;x.classList.toggle('ok',isA);if(x===b&&!ok)x.classList.add('bad');x.querySelector('i').textContent=isA?'✓':(x===b?'✗':'')});
    if(answered===qs2.length){$('lsDone').hidden=false;$('lsDoneT').textContent=`جاوبت ${ar(right)} من ${ar(qs2.length)} صح`}}));
  const L=ls();if(L.done[s]){$('lsDone').hidden=false;$('lsDoneT').textContent='خلّصت الدرس ده قبل كده';}
  $('lsFin').onclick=()=>{const L2=ls();const first=!L2.done[s];L2.done[s]=L2.done[s]||dkey();if(!L2.days.includes(dkey()))L2.days.push(dkey());if(L2.days.length>400)L2.days=L2.days.slice(-400);st.set('lessons',L2);
    toast(first?`أحسنت! ⚡ استمرارك ${ar(streak())} يوم — الدرس الجاي بكرة إن شاء الله`:'تمت المراجعة');location.hash='#learn'};
}
function drawHomeLearn(){const t=todayLesson(),n=streak();
  $('hLnS').textContent=ar(n);
  if(!t){$('hLnT').textContent='خلّصت رحلة جزء عمّ كلها! ما شاء الله';$('hLn').href='#learn';return}
  const s=PATH[t.k];$('hLnT').textContent=t.state==='tomorrow'?'درس بكرة: سورة '+sName(s):`اليوم ${ar(t.k+1)}: سورة ${sName(s)}`;
  $('hLnM').textContent=t.state==='tomorrow'?'خلّصت درس النهارده 👍':`حوالي ${ar(mins(s))} دقيقة`;$('hLn').href=t.state==='open'?`#lesson-${t.k+1}`:'#learn';
  const qd=qs().days[dkey()];$('hQzM').textContent=qd!=null?`نتيجتك النهارده ${ar(qd)} من ٦`:'٦ أسئلة جديدة النهارده';
}

/* ================= بيانات الويدجت (أندرويد) ================= */
async function pushWidget(){
  const Y=window.Native&&window.Native.Yaqeen;if(!Y||!Y.setWidgetData)return;
  try{
    const pl=place(),days=[];const K=['fajr','sunrise','dhuhr','asr','maghrib','isha'];
    for(let d=0;d<31;d++){const t=times(pl,d);if(!t)break;days.push(K.map(k=>+t[k]))}
    const q=await loadQ(),ay=[];
    for(let d=0;d<31;d++){const{s,a}=aydRef(d);ay.push({t:q[s-1][3][a],r:`سورة ${sName(s)} · ${ar(a+1)}`,p:pageOf(s,a)})}
    await Y.setWidgetData({data:JSON.stringify({city:pl.name,tz:pl.tz||'',start:dkey(),days,ayahs:ay,names:['الفجر','الشروق','الظهر','العصر','المغرب','العشاء']})});
  }catch(e){console.warn('widget',e)}
}

window.YL={drawLearn,openLesson,drawQuiz,showAyd,drawHomeAyd,drawHomeLearn,pushWidget};
// لو الصفحة اتفتحت على قسم من الأقسام دي قبل ما الملف يتحمّل
if(/^#(learn|quiz|lesson-\d+)$/.test(location.hash))route();
if(view()==='home'){drawHomeLearn();drawHomeAyd()}
setTimeout(async()=>{const Y=window.Native&&window.Native.Yaqeen;
  if(Y&&Y.takeLink){try{const r=await Y.takeLink();if(r&&r.link){location.hash=r.link;return}}catch(e){}}
  if(view()==='home'&&!/[?&]noayd/.test(location.search))showAyd()},600);
setTimeout(pushWidget,2500);
})();

}
