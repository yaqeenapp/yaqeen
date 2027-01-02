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

/* يقين — مشاهد رمزية لقصص القرآن
   القاعدة: لا يُرسم أي إنسان ولا نبي ولا مَلَك، ولا أي تجسيد لله عز وجل. المشاهد أماكن وأشياء وحيوانات ذكرها القرآن فقط. */
const SC=(()=>{
let uid=0;
const G={sand:'#e8c98f',dune:'#d9b377',dune2:'#c99f5e',rock:'#a7825a',rock2:'#8b6a47',sea:'#2f6f93',sea2:'#3f86ad',foam:'#d8ecf4',green:'#4f8a5b',green2:'#6aa56f',trunk:'#7a5230',gold:'#e3b65a',dark:'#1d2430'};
const T=(x,y,s,inner,flip)=>`<g transform="translate(${x} ${y}) scale(${flip?-s:s} ${s})">${inner}</g>`;
function sky(kind){const id='k'+(++uid);const c={day:['#9cc3e8','#f3e6cf'],dusk:['#f1b27a','#f8e3c4'],night:['#0e1f36','#2c4668'],storm:['#4b5563','#9aa5b1'],dawn:['#b7cde6','#f6ddc2']}[kind]||['#9cc3e8','#f3e6cf'];
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient></defs><rect width="360" height="200" fill="url(#${id})"/>`}
const sun=(x,y,r=18,c='#fbd46d')=>`<circle cx="${x}" cy="${y}" r="${r*1.7}" fill="${c}" opacity=".25"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const moon=(x,y,r=13)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#f6e7b5"/><circle cx="${x+r*.45}" cy="${y-r*.25}" r="${r*.88}" fill="#13263f"/>`;
function stars(n,seed=3,yMax=110){let s=seed,o='';const r=()=>(s=(s*9301+49297)%233280)/233280;for(let i=0;i<n;i++)o+=`<circle cx="${(r()*350+5).toFixed(0)}" cy="${(r()*yMax+5).toFixed(0)}" r="${(r()*1.1+.5).toFixed(1)}" fill="#fff" opacity="${(r()*.5+.5).toFixed(2)}"/>`;return o}
const dunes=(y=150,c=G.dune,c2=G.dune2)=>`<path d="M0 ${y} Q60 ${y-22} 130 ${y-4} T260 ${y-10} T360 ${y-2} V200 H0Z" fill="${c2}"/><path d="M0 ${y+14} Q90 ${y-6} 180 ${y+12} T360 ${y+6} V200 H0Z" fill="${c}"/>`;
const ground=(y=160,c=G.sand)=>`<rect y="${y}" width="360" height="${200-y}" fill="${c}"/>`;
const mountains=(y=150,c='#9b8466',c2='#7d6a52')=>`<path d="M0 ${y} L50 ${y-55} L95 ${y-20} L140 ${y-70} L200 ${y-15} L250 ${y-60} L300 ${y-25} L360 ${y-50} V${y+10} H0Z" fill="${c2}"/><path d="M0 ${y+4} L70 ${y-30} L130 ${y-4} L190 ${y-42} L260 ${y-2} L330 ${y-34} L360 ${y-18} V${y+12} H0Z" fill="${c}"/>`;
const waves=(y,c=G.sea,amp=8)=>{let d=`M0 ${y}`;for(let x=0;x<=360;x+=30)d+=` Q${x+15} ${y-amp} ${x+30} ${y}`;return `<path d="${d} V200 H0Z" fill="${c}"/>`};
const palm=(x,y,s=1)=>T(x,y,s,`<path d="M0 0 Q-4 -30 4 -62" stroke="${G.trunk}" stroke-width="6" fill="none" stroke-linecap="round"/>${[[-38,-52],[-30,-74],[6,-84],[34,-72],[40,-50]].map(([a,b])=>`<path d="M4 -62 Q${(a/2).toFixed(0)} ${b-6} ${a} ${b}" stroke="${G.green}" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('')}<circle cx="2" cy="-58" r="4" fill="#8a4b22"/><circle cx="8" cy="-57" r="4" fill="#9a5628"/>`);
const tree=(x,y,s=1,c=G.green)=>T(x,y,s,`<rect x="-4" y="-40" width="8" height="40" fill="${G.trunk}"/><circle cx="0" cy="-52" r="24" fill="${c}"/><circle cx="-16" cy="-42" r="14" fill="${c}"/><circle cx="16" cy="-42" r="14" fill="${c}"/>`);
const camel=(x,y,s=1,flip,c='#b07a45')=>T(x,y,s,`<path d="M-28 -18 Q-26 -30 -14 -30 Q-10 -46 0 -38 Q6 -50 14 -36 Q18 -30 22 -36 L26 -48 Q30 -52 34 -48 L35 -42 L30 -41 L27 -28 Q25 -18 20 -17 L20 0 L16 0 L15 -16 L-14 -16 L-15 0 L-19 0 L-20 -16 Q-27 -15 -28 -18Z" fill="${c}"/>`,flip);
const elephant=(x,y,s=1,flip)=>T(x,y,s,`<ellipse cx="0" cy="-30" rx="34" ry="22" fill="#8d8f96"/><circle cx="30" cy="-38" r="15" fill="#8d8f96"/><path d="M40 -34 Q52 -20 44 -4" stroke="#8d8f96" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M26 -46 Q14 -40 20 -28" fill="#7c7e86"/><rect x="-26" y="-14" width="10" height="14" fill="#7c7e86"/><rect x="-8" y="-14" width="10" height="14" fill="#7c7e86"/><rect x="12" y="-14" width="10" height="14" fill="#7c7e86"/><circle cx="34" cy="-41" r="1.8" fill="#222"/>`,flip);
const bird=(x,y,s=1,c='#3a2f2a')=>T(x,y,s,`<path d="M-10 0 Q-5 -7 0 0 Q5 -7 10 0 Q5 -3 0 2 Q-5 -3 -10 0Z" fill="${c}"/>`);
const pebble=(x,y,r=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#6b4f3a"/>`;
const fire=(x,y,s=1)=>T(x,y,s,`<path d="M-14 0 Q-18 -20 -6 -34 Q-6 -22 0 -20 Q-2 -36 8 -46 Q8 -30 16 -22 Q20 -10 14 0Z" fill="#e8590c"/><path d="M-7 0 Q-9 -12 -2 -20 Q0 -12 4 -12 Q4 -22 9 -28 Q12 -16 10 0Z" fill="#fcc419"/>`);
const cave=(x,y,s=1,c=G.rock)=>T(x,y,s,`<path d="M-90 0 Q-70 -80 0 -90 Q70 -80 90 0Z" fill="${c}"/><path d="M-60 -10 Q-50 -60 0 -66 Q50 -60 60 -10Z" fill="${G.rock2}" opacity=".5"/><path d="M-26 0 Q-24 -40 0 -44 Q24 -40 26 0Z" fill="#1a1410"/>`);
const dog=(x,y,s=1)=>T(x,y,s,`<path d="M-22 0 Q-24 -10 -12 -12 L10 -12 Q14 -20 22 -18 L28 -12 Q30 -8 26 -6 L20 -6 L20 0Z" fill="#6b4a2f"/><path d="M20 -18 L24 -26 L26 -17Z" fill="#5a3e27"/><path d="M-22 -4 L-32 -8" stroke="#6b4a2f" stroke-width="3" stroke-linecap="round"/><path d="M14 0 L34 0" stroke="#6b4a2f" stroke-width="4" stroke-linecap="round"/>`);
const well=(x,y,s=1)=>T(x,y,s,`<rect x="-26" y="-24" width="52" height="24" fill="#a58b6c"/><ellipse cx="0" cy="-24" rx="26" ry="7" fill="#7d6a52"/><ellipse cx="0" cy="-24" rx="20" ry="4.5" fill="#1d1a16"/><path d="M-22 -24 V-60 M22 -24 V-60 M-26 -60 H26" stroke="${G.trunk}" stroke-width="4"/><path d="M0 -60 V-38" stroke="#c9a46a" stroke-width="1.5"/><path d="M-6 -38 H6 L4 -30 H-4Z" fill="#7a5230"/>${[-20,-6,8].map(v=>`<path d="M-26 ${-24+8+v/4} H26" stroke="#8d7558" stroke-width="1" opacity=".5"/>`).join('')}`);
const cow=(x,y,s=1,w=1,c='#c98f4f',flip)=>T(x,y,s,`<rect x="${-22*w}" y="-30" width="${44*w}" height="${20*Math.min(1.2,w)}" rx="${9*w}" fill="${c}"/><path d="M${22*w-2} -28 L${22*w+12} -30 L${22*w+14} -20 L${22*w+4} -16Z" fill="${c}"/><path d="M${22*w+8} -30 l-4 -6 M${22*w+12} -30 l4 -6" stroke="#f0e6d2" stroke-width="2"/>${[-18*w,-9*w,8*w,17*w].map(v=>`<rect x="${v}" y="-12" width="4" height="12" fill="${c}"/>`).join('')}<path d="M${-22*w} -24 q-6 4 -4 12" stroke="${c}" stroke-width="2" fill="none"/>`,flip);
const ear=(x,y,s=1,c='#d9a441')=>T(x,y,s,`<path d="M0 0 V-34" stroke="${c==='#d9a441'?'#b98a2e':'#4f8a5b'}" stroke-width="2"/>${[0,1,2,3,4].map(i=>`<ellipse cx="-3" cy="${-30+i*5}" rx="3" ry="4.5" fill="${c}" transform="rotate(-25 -3 ${-30+i*5})"/><ellipse cx="3" cy="${-28+i*5}" rx="3" ry="4.5" fill="${c}" transform="rotate(25 3 ${-28+i*5})"/>`).join('')}`);
const column=(x,y,h=90,c='#d8c3a0')=>`<rect x="${x-9}" y="${y-h}" width="18" height="${h}" fill="${c}"/><rect x="${x-14}" y="${y-h-8}" width="28" height="8" fill="#c4ab83"/><rect x="${x-13}" y="${y-6}" width="26" height="6" fill="#c4ab83"/>${[-4,2].map(d=>`<path d="M${x+d} ${y-h} V${y}" stroke="#bda47c" stroke-width="1.5"/>`).join('')}`;
const rockHouses=(x,y,s=1)=>T(x,y,s,`<path d="M-80 0 L-70 -90 L-20 -110 L40 -100 L80 -70 L90 0Z" fill="#b27a55"/>${[[-50,-40],[-10,-60],[30,-38],[-20,-20],[55,-18]].map(([a,b])=>`<path d="M${a-9} ${b+20} V${b} Q${a} ${b-12} ${a+9} ${b} V${b+20}Z" fill="#5b3a27"/><rect x="${a-13}" y="${b+20}" width="26" height="3" fill="#8e5d40"/>`).join('')}`);
const tent=(x,y,s=1,c='#d9c7a3')=>T(x,y,s,`<path d="M-24 0 L0 -30 L24 0Z" fill="${c}"/><path d="M0 -30 L-5 0 H5Z" fill="#8d7558"/><path d="M0 -30 V-38" stroke="#5a4633" stroke-width="2"/>`);
const kaaba=(x,y,s=1)=>T(x,y,s,`<path d="M-30 0 V-46 L0 -54 V-8Z" fill="#15120f"/><path d="M0 -8 V-54 L26 -48 V-4Z" fill="#26221d"/><path d="M-30 -36 L0 -44 L26 -38" stroke="${G.gold}" stroke-width="4" fill="none"/><path d="M-16 -4 V-18 H-8 V-6Z" fill="#b8892c"/>`);
const mosque=(x,y,s=1,c='#24344f')=>T(x,y,s,`<rect x="-40" y="-34" width="80" height="34" fill="${c}"/><path d="M-26 -34 Q-26 -70 0 -74 Q26 -70 26 -34Z" fill="${c}"/><path d="M0 -74 V-84" stroke="${c}" stroke-width="2"/><rect x="50" y="-90" width="10" height="90" fill="${c}"/><path d="M48 -90 L55 -104 L62 -90Z" fill="${c}"/>${[-28,-12,4,20].map(v=>`<path d="M${v} 0 V-14 Q${v+4} -20 ${v+8} -14 V0Z" fill="#f6d98a" opacity=".8"/>`).join('')}`);
const ark=(x,y,s=1)=>T(x,y,s,`<path d="M-80 -20 L80 -20 Q70 6 40 10 L-40 10 Q-70 6 -80 -20Z" fill="#8a5a33"/><path d="M-78 -14 H78" stroke="#6b4423" stroke-width="3"/><rect x="-40" y="-52" width="80" height="32" fill="#a06d40"/><path d="M-46 -52 L0 -70 L46 -52Z" fill="#6b4423"/>${[-28,-8,12].map(v=>`<rect x="${v}" y="-44" width="12" height="10" fill="#3d2a1a"/>`).join('')}`);
const boat=(x,y,s=1,hole)=>T(x,y,s,`<path d="M-40 -10 H40 Q30 8 0 10 Q-30 8 -40 -10Z" fill="#8a5a33"/><path d="M0 -10 V-58" stroke="#5a3b22" stroke-width="3"/><path d="M2 -56 L30 -18 H2Z" fill="#efe2c4"/>${hole?'<path d="M-14 -4 l4 -3 l3 4 l-3 4Z" fill="#1d1a16"/><path d="M-12 2 q-2 6 2 10" stroke="#9fd3ea" stroke-width="2" fill="none"/>':''}`);
const whale=(x,y,s=1)=>T(x,y,s,`<path d="M-70 0 Q-60 -40 0 -40 Q50 -40 70 -10 L96 -34 L90 0 L96 30 L70 8 Q40 30 -10 26 Q-60 24 -70 0Z" fill="#35506b"/><path d="M-60 6 Q-20 22 40 14" stroke="#8fb3c9" stroke-width="3" fill="none"/><circle cx="-44" cy="-10" r="3" fill="#0b1520"/>`);
const ant=(x,y,s=1)=>T(x,y,s,`<ellipse cx="-8" cy="-4" rx="4" ry="3" fill="#2b1d14"/><ellipse cx="0" cy="-4" rx="3" ry="2.5" fill="#2b1d14"/><ellipse cx="8" cy="-5" rx="5" ry="3.5" fill="#2b1d14"/><path d="M-2 -2 l-4 5 M0 -2 l0 5 M2 -2 l4 5 M-9 -6 l-4 -4" stroke="#2b1d14" stroke-width="1"/>`);
const hoopoe=(x,y,s=1)=>T(x,y,s,`<ellipse cx="0" cy="-14" rx="16" ry="10" fill="#d98c4a"/><circle cx="14" cy="-22" r="7" fill="#d98c4a"/><path d="M14 -28 L8 -42 L16 -32 L18 -44 L20 -30 L26 -40 L20 -26Z" fill="#c2692c"/><path d="M20 -22 L34 -18 L20 -19Z" fill="#3a2a1f"/><path d="M-14 -16 L-30 -10 L-14 -8Z" fill="#2b2b2b"/><path d="M-10 -18 H6 M-10 -14 H6 M-10 -10 H6" stroke="#fff" stroke-width="1.6"/><path d="M-2 -4 V4 M4 -4 V4" stroke="#6b4a2f" stroke-width="2"/><circle cx="16" cy="-23" r="1.3" fill="#111"/>`);
const throne=(x,y,s=1)=>T(x,y,s,`<rect x="-26" y="-84" width="52" height="60" rx="8" fill="${G.gold}"/><rect x="-18" y="-76" width="36" height="46" rx="5" fill="#a0221e"/><rect x="-32" y="-30" width="64" height="14" rx="4" fill="#c99a3c"/><rect x="-30" y="-16" width="8" height="16" fill="#b8892c"/><rect x="22" y="-16" width="8" height="16" fill="#b8892c"/><circle cx="0" cy="-90" r="7" fill="${G.gold}"/>`);
const basket=(x,y,s=1)=>T(x,y,s,`<path d="M-26 -8 Q0 14 26 -8Z" fill="#b5884d"/><path d="M-26 -8 H26" stroke="#8d6533" stroke-width="3"/>${[-16,-6,4,14].map(v=>`<path d="M${v} -8 q2 8 0 12" stroke="#8d6533" stroke-width="1.5" fill="none"/>`).join('')}<path d="M-20 -8 Q0 -16 20 -8" fill="#efe2c4"/>`);
const reeds=(x,y,n=5)=>{let o='';for(let i=0;i<n;i++){const xx=x+i*7;o+=`<path d="M${xx} ${y} Q${xx+3} ${y-30} ${xx-2} ${y-46-i%3*6}" stroke="#5f8a45" stroke-width="3" fill="none"/>`}return o};
const damWall=(x,y,broken)=>`<rect x="${x-70}" y="${y-44}" width="140" height="44" fill="#9d8a72"/>${[0,1,2].map(r=>[0,1,2,3,4,5,6].map(c=>`<rect x="${x-70+c*20+(r%2?10:0)}" y="${y-44+r*15}" width="19" height="14" fill="none" stroke="#7f6e58" stroke-width="1"/>`).join('')).join('')}${broken?`<path d="M${x-6} ${y-44} l8 14 l-6 10 l10 20" stroke="#3a2f24" stroke-width="3" fill="none"/><path d="M${x} ${y-10} Q${x+30} ${y+10} ${x+90} ${y+30} L${x+120} ${y+40} L${x-30} ${y+40} Q${x-10} ${y+10} ${x} ${y-10}Z" fill="${G.sea2}" opacity=".9"/>`:''}`;
const crow=(x,y,s=1)=>T(x,y,s,`<ellipse cx="0" cy="-12" rx="14" ry="9" fill="#151515"/><circle cx="12" cy="-20" r="6" fill="#151515"/><path d="M17 -20 L26 -17 L17 -16Z" fill="#333"/><path d="M-12 -14 L-24 -8 L-12 -8Z" fill="#151515"/><path d="M-2 -4 V2 M4 -4 V2" stroke="#333" stroke-width="2"/><ellipse cx="30" cy="2" rx="12" ry="3" fill="#6b4f3a"/>`);
const ram=(x,y,s=1)=>T(x,y,s,`${[[-20,-24],[-8,-30],[6,-28],[-14,-14],[2,-16],[14,-20]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="11" fill="#f1ece1"/>`).join('')}<ellipse cx="26" cy="-28" rx="9" ry="11" fill="#e6dfd0"/><path d="M22 -36 q-10 -10 -2 -16 q8 -4 8 6 q0 6 -6 4" stroke="#9c7a4d" stroke-width="4" fill="none"/>${[-18,-8,6,16].map(v=>`<rect x="${v}" y="-8" width="4" height="10" fill="#5a4633"/>`).join('')}<circle cx="29" cy="-29" r="1.4" fill="#222"/>`);
const table=(x,y,s=1)=>T(x,y,s,`<rect x="-50" y="-34" width="100" height="8" rx="3" fill="#8a5a33"/><rect x="-44" y="-26" width="6" height="26" fill="#6b4423"/><rect x="38" y="-26" width="6" height="26" fill="#6b4423"/><ellipse cx="-22" cy="-38" rx="14" ry="5" fill="#efe2c4"/><ellipse cx="8" cy="-38" rx="12" ry="5" fill="#efe2c4"/><circle cx="-22" cy="-42" r="5" fill="#d9a441"/><circle cx="8" cy="-42" r="4" fill="#c0392b"/><circle cx="32" cy="-40" r="6" fill="#d9a441"/>`);
const mihrab=(x,y,s=1)=>T(x,y,s,`<path d="M-50 0 V-80 Q-50 -120 0 -126 Q50 -120 50 -80 V0Z" fill="#d7c29d"/><path d="M-34 0 V-74 Q-34 -104 0 -108 Q34 -104 34 -74 V0Z" fill="#7a5d3a"/><path d="M-34 -74 Q-34 -104 0 -108 Q34 -104 34 -74" stroke="${G.gold}" stroke-width="3" fill="none"/><path d="M-22 -8 Q0 8 22 -8Z" fill="#b5884d"/>${[[-10,-14,'#7b3f8f'],[0,-16,'#c0392b'],[10,-14,'#e3a72f'],[-4,-22,'#6aa56f'],[6,-22,'#7b3f8f']].map(([a,b,c])=>`<circle cx="${a}" cy="${b}" r="5" fill="${c}"/>`).join('')}`);
const wall=(x,y,w=90,h=54,lean=0)=>`<g transform="rotate(${lean} ${x} ${y})">${[0,1,2,3].map(r=>[0,1,2,3,4].map(c=>`<rect x="${x-w/2+c*(w/5)+(r%2?w/10:0)}" y="${y-h+r*(h/4)}" width="${w/5-2}" height="${h/4-2}" fill="#c6a57d"/>`).join('')).join('')}</g>`;
const calf=(x,y,s=1)=>T(x,y,s,`<rect x="-30" y="-22" width="60" height="30" fill="#8b6a47"/><path d="M-22 -30 H24 Q30 -30 30 -24 V-46 Q30 -52 24 -50 L14 -46 Q16 -56 24 -60 L30 -56 L36 -62 L40 -52 L34 -44 L30 -30 H-22 Q-28 -30 -28 -36 V-40 Q-28 -46 -22 -46 H10 L16 -40 L24 -46" fill="none"/><ellipse cx="-2" cy="-38" rx="26" ry="12" fill="#e8b93f"/><circle cx="24" cy="-46" r="9" fill="#e8b93f"/><path d="M20 -54 l-4 -6 M28 -54 l4 -6" stroke="#c99a2e" stroke-width="2.5"/>${[-22,-10,6,16].map(v=>`<rect x="${v}" y="-30" width="5" height="10" fill="#d4a530"/>`).join('')}`);
const shirt=(x,y,s=1)=>T(x,y,s,`<path d="M-14 -60 L-40 -50 L-50 -26 L-34 -20 L-28 -34 L-28 0 L28 0 L28 -34 L34 -20 L50 -26 L40 -50 L14 -60 Q0 -50 -14 -60Z" fill="#f4efe3" stroke="#d5c8ad" stroke-width="2"/>`);
const woodRope=(x,y,s=1)=>T(x,y,s,`${[-18,-10,-2,6,14].map((v,i)=>`<rect x="${v}" y="${-46+i%2*4}" width="7" height="46" rx="3" fill="#8a5a33" transform="rotate(${(i-2)*5} ${v} 0)"/>`).join('')}<path d="M-24 -30 Q0 -22 24 -30 M-24 -14 Q0 -6 24 -14" stroke="#c9a46a" stroke-width="4" fill="none"/><path d="M24 -14 Q40 -4 36 12 Q30 24 44 30" stroke="#c9a46a" stroke-width="3" fill="none"/>`);
const rain=(n=40,c='#c9dbe8')=>{let o='';for(let i=0;i<n;i++){const x=(i*37)%360,y=(i*53)%150;o+=`<path d="M${x} ${y} l-5 14" stroke="${c}" stroke-width="1.6" opacity=".8"/>`}return o};
const town=(x,y,s=1)=>T(x,y,s,[[-50,26],[-20,38],[12,30],[40,22]].map(([a,h])=>`<rect x="${a}" y="${-h}" width="26" height="${h}" fill="#b89a74"/><rect x="${a+9}" y="${-12}" width="8" height="12" fill="#5b4633"/>`).join(''));
const snake=(x,y,s=1)=>T(x,y,s,`<path d="M-50 0 Q-30 -24 -10 -6 Q10 12 30 -8 Q44 -22 56 -14" stroke="#6b8e3a" stroke-width="10" fill="none" stroke-linecap="round"/><ellipse cx="60" cy="-16" rx="9" ry="6" fill="#5f7f33"/><circle cx="63" cy="-18" r="1.5" fill="#111"/><path d="M68 -15 l8 -2 m-8 2 l8 3" stroke="#c0392b" stroke-width="1.4"/>`);
const cloud=(x,y,s=1,c='#ffffff',o=.9)=>T(x,y,s,`<g fill="${c}" opacity="${o}"><circle cx="-24" cy="0" r="16"/><circle cx="0" cy="-10" r="22"/><circle cx="26" cy="0" r="16"/><rect x="-24" y="0" width="50" height="14" rx="7"/></g>`);
const tablets=(x,y,s=1)=>T(x,y,s,`<path d="M-44 0 V-70 Q-44 -90 -24 -90 Q-4 -90 -4 -70 V0Z" fill="#b9ad98" stroke="#8d8270" stroke-width="2"/><path d="M4 0 V-70 Q4 -90 24 -90 Q44 -90 44 -70 V0Z" fill="#c4b8a3" stroke="#8d8270" stroke-width="2"/>`);
const stoneBlock=(x,y,w=24,h=16,c='#a7a29a')=>`<rect x="${x}" y="${y-h}" width="${w}" height="${h}" fill="${c}" stroke="#7e7a73" stroke-width="1"/>`;
const axe=(x,y,s=1)=>T(x,y,s,`<path d="M0 0 L26 -40" stroke="#6b4423" stroke-width="4"/><path d="M20 -44 Q34 -52 38 -36 L26 -32Z" fill="#8d9096"/>`);
const scale=(x,y,s=1)=>T(x,y,s,`<path d="M0 0 V-70 M-44 -64 H44" stroke="#8a6416" stroke-width="3"/><path d="M-44 -64 L-58 -34 M-44 -64 L-30 -34 M44 -64 L30 -34 M44 -64 L58 -34" stroke="#8a6416" stroke-width="1.5"/><path d="M-60 -34 Q-44 -22 -28 -34Z M28 -34 Q44 -22 60 -34Z" fill="${G.gold}"/><path d="M-14 0 H14" stroke="#8a6416" stroke-width="5"/>`);
const fish=(x,y,s=1,c='#5b8fb0')=>T(x,y,s,`<path d="M-14 0 Q0 -8 12 0 Q0 8 -14 0Z M12 0 L20 -6 L20 6Z" fill="${c}"/><circle cx="-8" cy="-1" r="1" fill="#111"/>`);
const horse=(x,y,s=1,c='#7a4a2b',flip)=>T(x,y,s,`<path d="M-30 -30 Q-28 -40 -10 -40 L16 -40 Q24 -40 28 -50 L34 -62 Q40 -66 44 -60 L46 -48 Q44 -42 38 -42 L32 -30 Q28 -24 22 -24 L22 0 L18 0 L16 -22 L-16 -22 L-18 0 L-22 0 L-24 -24 Q-32 -24 -30 -30Z" fill="${c}"/><path d="M-30 -32 Q-44 -30 -42 -10" stroke="${c}" stroke-width="4" fill="none"/><path d="M26 -52 Q20 -44 18 -38" stroke="#3d2414" stroke-width="3" fill="none"/>`,flip);
const sheep=(x,y,s=1)=>T(x,y,s,`${[[-10,-14],[0,-18],[10,-14],[-4,-8],[6,-8]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="8" fill="#f1ece1"/>`).join('')}<ellipse cx="18" cy="-16" rx="5" ry="6" fill="#3a3430"/>${[-10,-2,6,12].map(v=>`<rect x="${v}" y="-4" width="2.5" height="6" fill="#3a3430"/>`).join('')}`);
const bee=(x,y,s=1)=>T(x,y,s,`<ellipse cx="0" cy="0" rx="7" ry="5" fill="#e3a72f"/><path d="M-2 -5 V5 M2 -5 V5" stroke="#222" stroke-width="1.6"/><ellipse cx="-2" cy="-7" rx="4" ry="3" fill="#fff" opacity=".8"/><ellipse cx="3" cy="-7" rx="4" ry="3" fill="#fff" opacity=".8"/>`);
const web=(x,y,r=60)=>{let o='';for(let i=0;i<8;i++){const a=i*Math.PI/4;o+=`<path d="M${x} ${y} L${(x+r*Math.cos(a)).toFixed(1)} ${(y+r*Math.sin(a)).toFixed(1)}" stroke="#e9eef2" stroke-width="1" opacity=".8"/>`}for(const k of[.25,.5,.75,1]){let d='';for(let i=0;i<=8;i++){const a=i*Math.PI/4;d+=(i?'L':'M')+(x+r*k*Math.cos(a)).toFixed(1)+' '+(y+r*k*Math.sin(a)).toFixed(1)}o+=`<path d="${d}" stroke="#e9eef2" stroke-width="1" fill="none" opacity=".8"/>`}return o+`<circle cx="${x+8}" cy="${y+6}" r="4" fill="#2b2b2b"/>`};
const sack=(x,y,s=1)=>T(x,y,s,`<path d="M-16 0 Q-22 -26 -10 -34 L-6 -40 H6 L10 -34 Q22 -26 16 0Z" fill="#c8a46a" stroke="#9c7c48" stroke-width="1.5"/><path d="M-7 -38 H7" stroke="#7a5d3a" stroke-width="2.5"/>`);
const cup=(x,y,s=1)=>T(x,y,s,`<path d="M-12 -30 H12 Q12 -12 0 -10 Q-12 -12 -12 -30Z" fill="${G.gold}"/><rect x="-2" y="-10" width="4" height="8" fill="#c99a2e"/><rect x="-9" y="-2" width="18" height="3" fill="#c99a2e"/>`);
const tower=(x,y,s=1)=>T(x,y,s,`<path d="M-30 0 L-20 -150 H20 L30 0Z" fill="#b3805a"/>${[0,1,2,3,4,5,6,7,8].map(r=>`<path d="M${-30+r*1.1} ${-r*16} H${30-r*1.1}" stroke="#8e5d40" stroke-width="1.5"/>`).join('')}<rect x="-24" y="-162" width="48" height="12" fill="#8e5d40"/><rect x="-6" y="-24" width="12" height="24" fill="#5b3a27"/>`);
const frog=(x,y,s=1)=>T(x,y,s,`<ellipse cx="0" cy="-5" rx="9" ry="6" fill="#5f8a3a"/><circle cx="-5" cy="-11" r="3" fill="#6fa044"/><circle cx="5" cy="-11" r="3" fill="#6fa044"/><circle cx="-5" cy="-11" r="1" fill="#111"/><circle cx="5" cy="-11" r="1" fill="#111"/>`);
const locust=(x,y,s=1)=>T(x,y,s,`<ellipse cx="0" cy="0" rx="9" ry="2.6" fill="#8a7a2e"/><path d="M-2 -1 L-12 -8 M2 -1 L10 -9" stroke="#c9b458" stroke-width="2"/>`);
const gourd=(x,y,s=1)=>T(x,y,s,`<path d="M-60 0 Q-20 -60 40 -50 Q70 -40 80 -10" stroke="#4f7a32" stroke-width="4" fill="none"/>${[[-40,-30],[-14,-46],[14,-52],[42,-46],[66,-28]].map(([a,b])=>`<path d="M${a} ${b} q-18 -8 -22 8 q14 10 22 -8Z" fill="#5f9a3c"/><path d="M${a} ${b} q18 -10 24 6 q-14 12 -24 -6Z" fill="#6aa56f"/>`).join('')}<ellipse cx="0" cy="-20" rx="12" ry="8" fill="#e3b65a"/>`);
const donkeyBones=(x,y,s=1)=>T(x,y,s,`<path d="M-40 0 Q-30 -8 -10 -6 T30 -4" stroke="#efe6d2" stroke-width="3" fill="none"/>${[-30,-20,-10,0,10,20].map(v=>`<path d="M${v} -6 q4 -12 0 -20" stroke="#efe6d2" stroke-width="2.5" fill="none"/>`).join('')}<ellipse cx="42" cy="-10" rx="12" ry="7" fill="#efe6d2"/><circle cx="46" cy="-12" r="2" fill="#6b5a45"/>`);
const jar=(x,y,s=1)=>T(x,y,s,`<path d="M-12 0 Q-18 -20 -8 -30 V-36 H8 V-30 Q18 -20 12 0Z" fill="#b5703d"/><path d="M-8 -36 H8" stroke="#8a4f26" stroke-width="3"/>`);
const clayBird=(x,y,s=1)=>T(x,y,s,`<path d="M-16 0 Q-10 -14 6 -12 L18 -18 L14 -8 Q12 2 -4 2Z" fill="#b5804d"/><circle cx="8" cy="-10" r="1.4" fill="#3a2a1f"/><path d="M-16 0 L-26 -4 L-18 4Z" fill="#a06d3d"/>`);
const fallenPalm=(x,y,s=1,r=0)=>T(x,y,s,`<g transform="rotate(${r})"><rect x="-40" y="-6" width="80" height="10" rx="5" fill="#6b4a2f"/>${[-30,-16,-2,12,26].map(v=>`<path d="M${v} -6 v10" stroke="#4d331f" stroke-width="1.5"/>`).join('')}</g>`);
const garden=(x,y,s=1,burnt)=>T(x,y,s,[-60,-30,0,30,60].map((v,i)=>tree(v,0,.7+(i%2)*.15,burnt?'#2b2622':'#4f8a5b')).join(''));
const sceneBox=(inner,alt)=>`<svg viewBox="0 0 360 200" role="img" aria-label="${alt}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;

/* id: [العنوان, [[سورة,آية], ...], المشهد] — الآية الأولى هي الآية التي تظهر تحت الرسمة */
const S={
 adam:['الجنة والشجرة',[[2,35],[7,19],[20,120]],()=>sky('day')+ground(158,'#8fbf77')+tree(70,160,1.1,'#5f9a5c')+tree(300,162,.9,'#5f9a5c')+tree(185,162,1.6,'#3f7d4a')+`<circle cx="176" cy="92" r="4" fill="#c0392b"/><circle cx="196" cy="100" r="4" fill="#c0392b"/>`+`<path d="M0 178 Q180 166 360 180" stroke="${G.sea2}" stroke-width="6" fill="none" opacity=".7"/>`],
 cow:['بقرة بني إسرائيل',[[2,69],[2,67]],()=>sky('day')+ground(150,'#cdb77f')+mountains(150,'#b9a27d','#a08a68')+cow(180,170,1.6,1.05,'#e0b53a')+`<path d="M0 150 H360" stroke="#b39c6c"/>`],
 talut:['النهر وجيش طالوت',[[2,249]],()=>sky('day')+ground(140,'#cdb77f')+`<path d="M0 158 Q120 146 200 160 T360 154 V178 Q240 172 160 182 T0 176Z" fill="${G.sea2}"/>`+tent(60,140,1)+tent(110,138,.8)+tent(280,142,1)+`<path d="M160 140 V100 M200 140 V96" stroke="#5a4633" stroke-width="2"/><path d="M160 100 l18 6 l-18 6Z M200 96 l18 6 l-18 6Z" fill="#8a1f1f"/>`],
 birds4:['الطير الأربعة على الجبال',[[2,260]],()=>sky('dawn')+mountains(170,'#a08a6a','#8b765a')+bird(50,108,2.2)+bird(140,92,2.2)+bird(250,104,2.2)+bird(328,116,2.2)+`<circle cx="180" cy="40" r="3" fill="#fff" opacity=".7"/>`],
 mihrab:['رزق مريم في المحراب',[[3,37]],()=>`<rect width="360" height="200" fill="#efe3c8"/><rect y="170" width="360" height="30" fill="#c7ad84"/>`+mihrab(180,172,1.15)+`<circle cx="60" cy="60" r="3" fill="${G.gold}"/><circle cx="300" cy="60" r="3" fill="${G.gold}"/>`],
 crow:['الغراب يبحث في الأرض',[[5,31]],()=>sky('dusk')+dunes(150,'#c8a56a','#b48f55')+crow(170,176,2)],
 table:['المائدة من السماء',[[5,114],[5,112]],()=>sky('dawn')+`<path d="M180 0 L120 130 H240Z" fill="#fff6d8" opacity=".28"/><path d="M180 0 L150 130 H210Z" fill="#fff6d8" opacity=".3"/>`+ground(165,'#cdb77f')+table(180,170,1.5)],
 ibrahimSky:['الكوكب والقمر والشمس',[[6,76],[6,77],[6,78]],()=>sky('night')+stars(40,7)+`<circle cx="70" cy="40" r="4" fill="#fff"/>`+moon(180,56,16)+`<path d="M250 200 A70 70 0 0 1 390 200Z" fill="#f2b04f" opacity=".85"/>`+`<path d="M0 170 H360 V200 H0Z" fill="#0a1626"/>`],
 naqa:['ناقة الله وسقياها',[[91,13],[7,73],[11,64],[26,155],[54,27]],()=>sky('day')+rockHouses(290,160,.9)+ground(158,'#d9b377')+`<ellipse cx="90" cy="172" rx="40" ry="8" fill="${G.sea2}"/>`+camel(150,176,1.8,true,'#c8955a')],
 ruins:['إرم ذات العماد وثمود',[[89,7],[89,6],[89,9]],()=>sky('dusk')+dunes(160)+column(60,170,110)+column(110,170,120)+column(160,170,100)+`<rect x="40" y="52" width="140" height="10" fill="#c4ab83"/>`+rockHouses(285,170,.95)],
 ark:['سفينة نوح في الموج',[[11,42],[11,37],[11,44],[54,11],[23,27],[29,14],[26,119]],()=>sky('storm')+rain(50)+waves(150,'#2c5c79',14)+ark(180,142,1.3)+waves(170,G.sea,10)+waves(188,'#244c66',8)],
 sea:['البحر ينفلق',[[26,63],[20,77],[2,50],[10,90],[44,24]],()=>sky('dawn')+`<path d="M0 60 Q70 50 140 64 L150 200 H0Z" fill="${G.sea}"/><path d="M360 60 Q290 50 220 64 L210 200 H360Z" fill="${G.sea}"/><path d="M140 64 Q130 130 150 200 M220 64 Q230 130 210 200" stroke="${G.foam}" stroke-width="5" fill="none"/><path d="M150 200 Q160 120 180 90 Q200 120 210 200Z" fill="#d9c08a"/>`+`<path d="M0 90 Q70 80 140 94 M360 90 Q290 80 220 94 M0 130 Q70 120 135 134 M360 130 Q290 120 225 134" stroke="${G.sea2}" stroke-width="4" fill="none"/>`],
 whale:['الحوت في ظلمات البحر',[[37,142],[21,87],[68,48],[37,145]],()=>`<rect width="360" height="200" fill="#0d2438"/>`+waves(40,'#123451',6)+waves(70,'#0f2d46',6)+whale(170,120,1.3)+`<circle cx="60" cy="160" r="3" fill="#8fb3c9" opacity=".6"/><circle cx="300" cy="90" r="2" fill="#8fb3c9" opacity=".6"/><circle cx="280" cy="150" r="3" fill="#8fb3c9" opacity=".5"/>`],
 fireCool:['النار بردًا وسلامًا',[[21,69],[29,24],[37,97]],()=>sky('dusk')+ground(160,'#cdb77f')+fire(120,170,2.4)+`<path d="M180 180 Q200 130 240 150" stroke="#9fd3ea" stroke-width="4" fill="none" opacity=".8"/>`+tree(260,172,.8,'#6aa56f')+`<path d="M220 172 q8 -16 16 0 M300 172 q8 -16 16 0" fill="#8fbf77"/>`+palm(320,172,.6)],
 stars11:['أحد عشر كوكبًا والشمس والقمر',[[12,4]],()=>sky('night')+[...Array(11)].map((_,i)=>{const a=Math.PI*(0.1+0.8*i/10);return `<path d="M${180-140*Math.cos(a)} ${150-120*Math.sin(a)} l3 6 l7 1 l-5 5 l1 7 l-6 -3 l-6 3 l1 -7 l-5 -5 l7 -1Z" fill="#f6e7b5"/>`}).join('')+sun(150,150,14,'#f5b94a')+moon(212,150,12)+`<rect y="176" width="360" height="24" fill="#0a1626"/>`],
 well:['غيابة الجب',[[12,10],[12,19],[12,15]],()=>sky('day')+dunes(150)+well(180,176,1.5)+camel(320,150,.55,true)+camel(290,152,.5,true)],
 cows7:['سبع بقرات سمان وسبع عجاف',[[12,43],[12,46]],()=>`<rect width="360" height="200" fill="#ecdcbc"/><rect y="94" width="360" height="3" fill="#c7ad84"/>`+[0,1,2,3,4,5,6].map(i=>cow(28+i*48,88,.62,1.15,'#c98f4f')).join('')+[0,1,2,3,4,5,6].map(i=>cow(28+i*48,140,.62,.6,'#a89174')).join('')+[0,1,2,3,4,5,6].map(i=>ear(20+i*12,196,.9)).join('')+[0,1,2,3,4,5,6].map(i=>ear(256+i*12,196,.9,'#b8a17a')).join('')],
 shirt:['القميص',[[12,93],[12,96]],()=>`<rect width="360" height="200" fill="#e9dcc3"/><circle cx="180" cy="100" r="80" fill="#fff8e6"/>`+shirt(180,148,1.5)],
 cave:['أصحاب الكهف وكلبهم',[[18,18],[18,9],[18,17],[18,25]],()=>sky('night')+stars(30,11,80)+moon(300,40,12)+cave(170,180,1.5)+ground(178,'#6b5a45')+dog(178,186,1.7)],
 gardens:['الجنتان',[[18,32],[18,33]],()=>sky('day')+ground(150,'#8fbf77')+`<path d="M160 150 Q170 175 150 200 H210 Q190 175 200 150Z" fill="${G.sea2}"/>`+palm(40,170,.8)+palm(100,168,.9)+tree(70,190,.7)+palm(260,168,.9)+palm(320,170,.8)+tree(290,190,.7)+[20,50,80,110,250,280,310,340].map(v=>`<path d="M${v} 190 q6 -14 12 0" fill="#7a4fa0"/>`).join('')],
 khidr:['السفينة والجدار',[[18,71],[18,77],[18,79],[18,82]],()=>sky('day')+waves(140,G.sea2,6)+boat(90,150,1.1,true)+ground(150,G.sand).replace('y="150" width="360"','x="190" y="120" width="170"')+wall(280,120,110,60,-6)],
 barrier:['السدّ من زُبَر الحديد',[[18,96],[18,94],[18,97]],()=>sky('dusk')+`<path d="M0 200 L0 60 L70 30 L130 80 L130 200Z" fill="#8b765a"/><path d="M360 200 L360 60 L290 30 L230 80 L230 200Z" fill="#8b765a"/>`+`<rect x="128" y="70" width="104" height="130" fill="#5a5f66"/>`+[0,1,2,3,4,5].map(r=>`<path d="M128 ${80+r*20} H232" stroke="#3f444a" stroke-width="2"/>`).join('')+`<rect x="128" y="64" width="104" height="10" fill="#d9822b" opacity=".9"/><rect x="128" y="64" width="104" height="4" fill="#fcc419"/>`],
 sunsetSpring:['مغرب الشمس',[[18,86]],()=>sky('dusk')+sun(180,150,26,'#f08a3a')+`<rect y="150" width="360" height="50" fill="#4a3b2a"/><ellipse cx="180" cy="160" rx="120" ry="12" fill="#6e5333"/>`+reeds(40,160,4)+reeds(300,160,4)],
 palm:['النخلة والجدول',[[19,25],[19,24],[19,23]],()=>sky('day')+dunes(150)+`<path d="M0 185 Q120 170 200 186 T360 180" stroke="${G.sea2}" stroke-width="8" fill="none"/>`+palm(180,176,1.7)+[0,1,2,3].map(i=>`<circle cx="${170+i*8}" cy="${130+i*12}" r="3.5" fill="#9a5628"/>`).join('')],
 tuwa:['النار في الوادي المقدس طوى',[[20,10],[79,16],[28,29],[27,7]],()=>sky('night')+stars(35,5,90)+mountains(170,'#3d3a44','#2c2a33')+fire(250,150,.9)+`<circle cx="250" cy="140" r="26" fill="#fcc419" opacity=".15"/>`+ground(168,'#2a2620')],
 basket:['التابوت في اليم',[[28,7],[20,39]],()=>sky('day')+`<rect y="120" width="360" height="80" fill="${G.sea2}"/>`+waves(125,G.sea,4)+reeds(20,150,6)+reeds(300,150,6)+basket(170,148,1.6)+palm(80,122,.6)+palm(270,122,.5)],
 calf:['العجل الذهبي',[[20,88],[7,148],[2,51]],()=>sky('dusk')+dunes(160)+calf(180,160,1.6)],
 ants:['وادي النمل',[[27,18]],()=>sky('day')+ground(110,'#d2b27a')+[...Array(18)].map((_,i)=>ant(30+(i*53)%300,130+(i*29)%60,1.5)).join('')+`<ellipse cx="180" cy="190" rx="30" ry="8" fill="#7a5d3a"/>`],
 hoopoe:['الهدهد وعرش سبأ',[[27,23],[27,20],[27,22],[27,38]],()=>sky('day')+ground(160,'#cdb77f')+throne(250,162,1.2)+palm(60,162,.7)+hoopoe(120,120,1.5)],
 saba:['سيل العرم',[[34,16],[34,15]],()=>sky('storm')+mountains(150,'#8b765a','#6f5d47')+damWall(160,150,true)+ground(190,'#8fbf77')+tree(300,190,.6,'#6aa56f')],
 ram:['الفداء',[[37,107]],()=>sky('dawn')+mountains(160,'#b9a27d','#a08a68')+ground(160,'#cdb77f')+ram(180,176,1.7)],
 lut:['قرية قوم لوط',[[11,82],[15,74],[26,173]],()=>sky('storm')+[...Array(18)].map((_,i)=>pebble((i*43)%350+6,(i*29)%120+10,3)).join('')+ground(160,'#5b4a3a')+`<g transform="translate(180 110) scale(1 -1)">`+town(0,0,1.3)+`</g>`],
 qarun:['الخسف بقارون وداره',[[28,81],[28,76]],()=>sky('storm')+`<path d="M0 150 H360 V200 H0Z" fill="#6b5640"/><path d="M110 150 L140 200 H230 L260 150Z" fill="#2b2119"/>`+`<g transform="rotate(8 180 160)"><rect x="140" y="110" width="80" height="60" fill="${G.gold}"/><path d="M134 110 L180 86 L226 110Z" fill="#b8892c"/><rect x="170" y="140" width="20" height="30" fill="#7a5a12"/></g>`],
 ahzab:['الريح على الأحزاب',[[33,9]],()=>sky('storm')+ground(160,'#cdb77f')+tent(70,162,1.3,'#cbb892')+`<g transform="rotate(-18 190 160)">`+tent(190,162,1.3,'#cbb892')+`</g>`+tent(300,162,1.1,'#cbb892')+[20,60,100,140].map(v=>`<path d="M0 ${v} Q120 ${v-14} 360 ${v+6}" stroke="#e2e6ea" stroke-width="2" fill="none" opacity=".7"/>`).join('')],
 hijra:['الغار',[[9,40]],()=>sky('night')+stars(40,21,90)+moon(70,40,12)+cave(200,190,1.3,'#5c4a3a')+ground(188,'#3d3128')],
 isra:['الإسراء ليلًا',[[17,1]],()=>sky('night')+stars(60,13,120)+moon(290,44,14)+ground(176,'#0a1626')+mosque(120,176,1)+mosque(250,176,.8,'#1c2a42')],
 fil:['أصحاب الفيل والطير الأبابيل',[[105,3],[105,1],[105,4]],()=>sky('day')+dunes(155)+elephant(110,170,1.3)+elephant(200,176,.9)+kaaba(310,166,.8)+[[60,40],[120,30],[180,46],[240,34],[300,48],[90,70],[210,72]].map(([a,b])=>bird(a,b,1.2)+pebble(a,b+12,1.8)).join('')+[[70,80],[130,70],[190,92],[250,86]].map(([a,b])=>pebble(a,b,1.8)).join('')],
 caravan:['رحلة الشتاء والصيف',[[106,2],[106,3]],()=>sky('day')+`<path d="M0 0 H180 V200 H0Z" fill="#c7d7e6" opacity=".6"/>`+mountains(140,'#b0bccb','#95a4b6')+`<path d="M40 88 l10 -12 l10 12Z M150 80 l10 -12 l10 12Z" fill="#fff"/>`+sun(300,40,16)+dunes(160)+camel(80,180,.7,true)+camel(130,182,.7,true)+camel(180,184,.7,true)+camel(230,182,.7,true)+kaaba(320,178,.6)],
 masad:['حبل من مسد والحطب',[[111,5],[111,4]],()=>`<rect width="360" height="200" fill="#ece0c8"/>`+fire(120,172,1.6)+woodRope(220,176,1.5)+ground(176,'#c7ad84')],
 ukhdud:['أصحاب الأخدود',[[85,4],[85,5]],()=>sky('night')+stars(30,17,80)+ground(120,'#3a2f26')+`<path d="M30 150 Q180 130 330 150 Q180 170 30 150Z" fill="#1a120d"/>`+[60,110,160,210,260,300].map(v=>fire(v,152,.7)).join('')],
 nuhSurah:['الطوفان',[[71,25],[71,26]],()=>sky('storm')+rain(60)+waves(120,'#2c5c79',12)+waves(150,G.sea,10)+waves(178,'#244c66',8)],
 staffSnake:['العصا تصير حية',[[20,20],[7,107],[26,32],[27,10],[28,31]],()=>sky('dusk')+dunes(160)+snake(170,170,1.6)],
 springs12:['اثنتا عشرة عينًا من الحجر',[[2,60],[7,160]],()=>sky('day')+ground(160,'#cdb77f')+`<path d="M120 160 Q110 100 150 80 Q200 64 240 90 Q270 120 250 160Z" fill="#9b8466"/>`+[...Array(12)].map((_,i)=>{const a=Math.PI*(1.05+0.9*i/11),x0=185+55*Math.cos(a),y0=120+40*Math.sin(a);return `<path d="M${x0.toFixed(0)} ${y0.toFixed(0)} Q${(x0+(x0-185)*.6).toFixed(0)} ${(y0-10).toFixed(0)} ${(185+140*Math.cos(a)).toFixed(0)} ${(168).toFixed(0)}" stroke="${G.sea2}" stroke-width="3" fill="none"/>`}).join('')],
 manna:['الغمام والمن والسلوى',[[2,57],[7,160],[20,80]],()=>sky('day')+cloud(90,40,1.6)+cloud(200,30,1.9)+cloud(300,46,1.4)+dunes(160)+[...Array(24)].map((_,i)=>`<circle cx="${(i*47)%350+5}" cy="${(i*31)%50+80}" r="2.2" fill="#fffaf0"/>`).join('')+bird(80,130,1.3,'#9c7a4d')+bird(150,120,1.3,'#9c7a4d')+bird(250,128,1.3,'#9c7a4d')+bird(310,112,1.3,'#9c7a4d')],
 mountainAbove:['الجبل فوقهم كأنه ظُلّة',[[7,171],[2,63],[2,93],[4,154]],()=>sky('storm')+`<path d="M60 80 L110 30 L160 60 L210 20 L270 70 L300 80 Q180 96 60 80Z" fill="#7d6a52"/>`+`<ellipse cx="180" cy="176" rx="130" ry="10" fill="#000" opacity=".18"/>`+ground(170,'#cdb77f')],
 tower:['صرح فرعون',[[40,36],[28,38]],()=>sky('dusk')+dunes(176)+tower(180,180,.95)],
 plagues:['الطوفان والجراد والقُمّل والضفادع والدم',[[7,133]],()=>sky('storm')+rain(30)+`<rect y="150" width="360" height="50" fill="#7a2a22"/>`+waves(150,'#8a3327',4)+[...Array(14)].map((_,i)=>locust((i*53)%340+10,(i*23)%90+20,1)).join('')+frog(60,196,1.2)+frog(150,194,1.2)+frog(280,196,1.2)],
 tablets:['الألواح',[[7,145],[7,154],[7,150]],()=>sky('dawn')+mountains(170,'#a08a6a','#8b765a')+ground(170,'#cdb77f')+tablets(180,172,1.2)],
 kaabaBuild:['رفع القواعد من البيت',[[2,127],[22,26]],()=>sky('day')+mountains(150,'#a68a66','#8b765a')+ground(150,'#d9b377')+[0,1,2].map(r=>[0,1,2,3,4].map(c=>stoneBlock(130+c*22+(r%2?11:0),170-r*16,22,16)).join('')).join('')+stoneBlock(150,122,24,16,'#b4ada3')+stoneBlock(190,122,24,16,'#b4ada3')],
 idols:['الأصنام المكسّرة',[[21,58],[37,93]],()=>`<rect width="360" height="200" fill="#d9cdb4"/><rect y="160" width="360" height="40" fill="#b8a888"/>`+stoneBlock(60,170,26,34,'#9a958d')+`<path d="M110 170 l14 -8 l8 8Z M140 170 l10 -14 l12 14Z" fill="#8d8880"/>`+stoneBlock(200,172,60,110,'#a29c92')+axe(230,110,1)+`<path d="M280 170 l16 -10 l10 10Z" fill="#8d8880"/>`],
 guestsCalf:['العجل الحنيذ للضيوف',[[11,69],[51,26]],()=>`<rect width="360" height="200" fill="#ecdcbc"/>`+tent(180,150,4,'#d9c7a3')+`<ellipse cx="180" cy="180" rx="80" ry="12" fill="#efe2c4"/><ellipse cx="180" cy="172" rx="46" ry="14" fill="#9a5a2a"/><path d="M150 166 q30 -14 60 0" stroke="#7a4420" stroke-width="3" fill="none"/>`],
 wind:['الريح مسخّرة لسليمان',[[34,12],[21,81],[38,36]],()=>sky('day')+mountains(170,'#b9a27d','#a08a68')+ground(170,'#cdb77f')+[30,55,80,105,130].map(v=>`<path d="M0 ${v} Q120 ${v-18} 240 ${v} T380 ${v-6}" stroke="#ffffff" stroke-width="3" fill="none" opacity=".75"/>`).join('')+cloud(300,40,.9)],
 staffTermite:['منسأة سليمان ودابة الأرض',[[34,14]],()=>`<rect width="360" height="200" fill="#e6d8bd"/><rect y="176" width="360" height="24" fill="#b8a888"/><path d="M180 176 L196 40" stroke="#8a5a33" stroke-width="7"/>`+[...Array(6)].map((_,i)=>`<ellipse cx="${182+i*2.2}" cy="${160-i*18}" rx="3.5" ry="2" fill="#d7c29d"/>`).join('')+`<path d="M184 168 q6 -4 10 0" stroke="#6b4a2f" stroke-width="2" fill="none"/>`],
 glassPalace:['الصرح الممرّد من قوارير',[[27,44]],()=>`<rect width="360" height="200" fill="#efe3c8"/><rect y="110" width="360" height="90" fill="#7fb6cf"/><rect y="110" width="360" height="90" fill="#ffffff" opacity=".35"/>`+[0,1,2,3,4,5,6].map(i=>`<path d="M${i*60} 110 L${i*60-40} 200" stroke="#ffffff" stroke-width="1.5" opacity=".7"/>`).join('')+fish(90,160,1.4)+fish(230,176,1.2,'#3f7f9a')+fish(300,140,1)+column(30,110,80)+column(330,110,80)],
 iron:['الحديد يلين لداود',[[34,10],[21,80],[34,11]],()=>`<rect width="360" height="200" fill="#2e2a2a"/>`+fire(90,170,1.8)+`<rect x="160" y="130" width="90" height="30" rx="4" fill="#5a5f66"/><rect x="190" y="160" width="30" height="30" fill="#4a4f55"/>`+`<g transform="translate(205 108)">`+[...Array(5)].map((_,r)=>[...Array(7)].map((_,c)=>`<circle cx="${c*8-24}" cy="${r*6}" r="3" fill="none" stroke="#c0c6cc" stroke-width="1.4"/>`).join('')).join('')+`</g>`],
 mountainsBirds:['الجبال والطير تسبّح مع داود',[[34,10],[38,18],[21,79]],()=>sky('dawn')+mountains(170,'#a08a6a','#8b765a')+[[60,70],[100,52],[150,64],[200,46],[250,60],[300,50],[130,90],[230,86]].map(([a,b])=>bird(a,b,1.6)).join('')],
 aadWind:['الريح العاتية على عاد',[[69,7],[69,6],[46,24],[54,20],[41,16]],()=>sky('storm')+cloud(120,40,2.2,'#4b5563',1)+cloud(260,34,2,'#374151',1)+dunes(160,'#c8a56a','#b48f55')+fallenPalm(90,172,1,-6)+fallenPalm(200,178,1.1,4)+fallenPalm(300,170,.9,-10)+[70,100,130].map(v=>`<path d="M0 ${v} Q180 ${v-20} 360 ${v+4}" stroke="#d6c7a4" stroke-width="2.5" fill="none" opacity=".8"/>`).join('')],
 madyan:['مدين: الكيل والميزان',[[7,85],[11,84],[26,181]],()=>`<rect width="360" height="200" fill="#ecdcbc"/><rect y="170" width="360" height="30" fill="#c7ad84"/>`+scale(180,172,1.5)+sack(70,174,1.1)+sack(300,174,1.1)],
 zulla:['يوم الظُّلّة',[[26,189]],()=>sky('dusk')+cloud(180,70,4.2,'#3b3f47',1)+ground(160,'#b48f55')+town(180,160,1)+`<rect y="90" width="360" height="70" fill="#000" opacity=".12"/>`],
 sabbathFish:['أصحاب السبت والحيتان',[[7,163],[2,65]],()=>sky('day')+`<rect y="100" width="360" height="100" fill="${G.sea2}"/>`+waves(104,G.sea,5)+[[50,120],[110,112],[170,124],[230,114],[290,122],[80,150],[200,150],[300,160]].map(([a,b])=>fish(a,b,1.3)).join('')+`<path d="M0 100 H60 V120 H0Z" fill="#d9b377"/>`],
 burntGarden:['أصحاب الجنة أصبحت كالصريم',[[68,20],[68,19],[68,17]],()=>sky('dawn')+ground(160,'#5b4a3a')+garden(180,170,1.2,true)+`<path d="M0 160 H360" stroke="#2b2622" stroke-width="3"/>`],
 yasinTown:['أصحاب القرية',[[36,13],[36,14]],()=>sky('day')+mountains(150,'#b9a27d','#a08a68')+ground(150,'#cdb77f')+town(180,160,1.4)+palm(50,160,.6)+palm(320,160,.6)],
 donkeyBones:['الذي مرّ على قرية',[[2,259]],()=>sky('day')+ground(150,'#cdb77f')+`<path d="M220 150 l10 -40 l30 -6 l6 46Z M270 150 l4 -30 l24 4 l0 26Z" fill="#a58b6c"/>`+donkeyBones(110,176,1.5)+jar(40,176,1)+`<ellipse cx="70" cy="174" rx="12" ry="4" fill="#d9a441"/>`],
 clayBirds:['الطير من الطين',[[3,49],[5,110]],()=>sky('day')+ground(160,'#b48f55')+clayBird(110,176,1.5)+clayBird(170,180,1.3)+bird(250,90,1.8)+bird(290,60,1.4)],
 ayyubSpring:['مغتسلٌ باردٌ وشراب',[[38,42]],()=>sky('day')+ground(150,'#cdb77f')+`<path d="M180 150 Q170 110 160 90 M180 150 Q180 104 184 80 M180 150 Q190 110 204 92" stroke="#9fd3ea" stroke-width="5" fill="none"/><ellipse cx="180" cy="166" rx="70" ry="14" fill="${G.sea2}"/>`+palm(60,160,.6)+palm(310,160,.6)],
 badrRain:['ماء من السماء يوم بدر',[[8,11]],()=>sky('storm')+rain(70,'#dde8f0')+dunes(160,'#cdb77f','#b89d66')],
 qadr:['سلامٌ هي حتى مطلع الفجر',[[97,5],[97,3],[97,1]],()=>sky('night')+stars(70,19,120)+moon(80,44,11)+`<path d="M0 170 Q180 130 360 170 V200 H0Z" fill="#f2b04f" opacity=".5"/>`+`<path d="M0 180 H360 V200 H0Z" fill="#0a1626"/>`+mosque(250,182,.7,'#13203a')],
 spider:['بيت العنكبوت',[[29,41]],()=>`<rect width="360" height="200" fill="#2a3340"/>`+web(180,96,80)],
 bee:['النحل',[[16,68],[16,69]],()=>sky('day')+ground(160,'#8fbf77')+tree(70,162,1)+`<path d="M280 40 Q300 40 300 56 Q300 80 280 84 Q260 80 260 56 Q260 40 280 40Z" fill="#c99a3c"/>`+[48,58,68,78].map(v=>`<path d="M262 ${v} H298" stroke="#a87c2a" stroke-width="2"/>`).join('')+[[140,120],[180,100],[220,130],[250,100],[120,160],[200,166]].map(([a,b])=>bee(a,b,1.2)).join('')+[100,160,220,300].map(v=>`<circle cx="${v}" cy="182" r="6" fill="#e06c9f"/><circle cx="${v}" cy="182" r="2.5" fill="#f6d365"/>`).join('')],
 cup:['السقاية في رحل أخيه',[[12,70],[12,72]],()=>`<rect width="360" height="200" fill="#ecdcbc"/><rect y="176" width="360" height="24" fill="#c7ad84"/>`+sack(90,180,1.4)+sack(150,180,1.2)+sack(270,180,1.4)+cup(210,176,1.3)+camel(330,176,.5,true)],
 horses:['الصافنات الجياد',[[38,31]],()=>sky('dusk')+ground(160,'#cdb77f')+horse(90,176,1,'#7a4a2b')+horse(200,178,1.1,'#2e2320')+horse(300,176,.9,'#b07a45')],
 sheepField:['الحرث والغنم',[[21,78]],()=>sky('night')+stars(30,23,70)+moon(300,40,11)+ground(140,'#4f7a32')+[...Array(12)].map((_,i)=>ear(20+i*30,150,.9,'#7fae5a')).join('')+sheep(80,180,1.4)+sheep(170,186,1.4)+sheep(260,182,1.4)],
 gourd:['شجرة من يقطين',[[37,146],[37,145]],()=>sky('day')+`<rect y="120" width="360" height="80" fill="${G.sea2}"/>`+`<path d="M0 150 Q180 130 360 150 V200 H0Z" fill="#e8d4a2"/>`+gourd(180,170,1.4)],
 madyanWell:['ماء مدين',[[28,23],[28,24]],()=>sky('day')+dunes(150)+well(120,176,1.2)+sheep(210,180,1)+sheep(250,184,1)+sheep(290,180,1)+tree(330,170,.6)],
 sunrise:['مطلع الشمس',[[18,90]],()=>sky('dawn')+`<path d="M0 160 H360 V200 H0Z" fill="#cdb77f"/>`+sun(180,160,30,'#f5b94a')+`<path d="M0 160 H360" stroke="#b39c6c" stroke-width="2"/>`],
 moonSplit:['انشقاق القمر',[[54,1]],()=>sky('night')+stars(60,29,120)+`<path d="M160 50 A36 36 0 0 0 160 122Z" fill="#f6e7b5"/><path d="M200 50 A36 36 0 0 1 200 122Z" fill="#f6e7b5"/>`+mountains(176,'#2c2a33','#1f1d24')],
};
const ORDER=Object.keys(S);
function render(id){const s=S[id];if(!s)return '';if((window.STORY_IMG||[]).includes(id))return `<img src="stories/${id}.webp" alt="${s[0]}" width="1200" height="675" loading="lazy" decoding="async">`;return sceneBox(s[2](),s[0])}
return{S,ORDER,render};
})();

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

/* ================= دروس قصيرة كل يوم: جزء عمّ ثم صفحة كل يوم حتى الختم ================= */
const JA=[1,114,113,112,111,110,109,108,107,106,105,104,103,102,101,100,99,98,97,96,95,94,93,92,91,90,89,88,87,86,85,84,83,82,81,80,79,78];
// جزء عمّ سورةً سورة، ثم الصفحات ٢–٥٨١ (الفاتحة صفحة ١ وجزء عمّ من ٥٨٢ مغطّيين فوق)
const PATH=JA.map(s=>({k:String(s),s})).concat(Array.from({length:580},(_,i)=>({k:'p'+(i+2),p:i+2})));
const itemAyahs=it=>it.s?Array.from({length:sCount(it.s)},(_,i)=>[it.s,i]):ayahsOf(it.p);
const mins=it=>{const n=it.s?sCount(it.s):ayahsOf(it.p).length;return Math.max(5,Math.round(n*(it.s?0.6:0.5)+4))};
function itemTitle(it){if(it.s)return 'سورة '+sName(it.s);
  const L=ayahsOf(it.p),ss=[...new Set(L.map(x=>x[0]))];
  const part=ss.map(s=>{const a=L.filter(x=>x[0]===s);return `${sName(s)} ${ar(a[0][1]+1)}–${ar(a[a.length-1][1]+1)}`}).join(' · ');
  return `صفحة ${ar(it.p)}: ${part}`}
let STIDX=null;
function storyIndex(){if(STIDX)return STIDX;STIDX={};
  for(const id of SC.ORDER){const[t,refs]=SC.S[id];
    for(const[s,a]of refs){if(s>META.length||a>sCount(s))continue;const p=pageOf(s,a-1),key=JA.includes(s)&&(s===1||p>=582)?String(s):'p'+p;
      const L=STIDX[key]||(STIDX[key]=[]);if(!L.some(x=>x.id===id))L.push({id,t,ref:[s,a-1]})}}
  return STIDX}
const storiesOf=it=>storyIndex()[it.k]||[];
function ls(){return st.get('lessons',{done:{},days:[]})}
function lessonState(k){const L=ls(),it=PATH[k];if(L.done[it.k])return 'done';if(k===0)return 'open';
  const prev=L.done[PATH[k-1].k];if(!prev)return 'locked';return prev===dkey()?'tomorrow':'open'}
function streak(){const L=ls(),set=new Set(L.days);let n=0,d=new Date();if(!set.has(dkey(d)))d=addDays(d,-1);while(set.has(dkey(d))){n++;d=addDays(d,-1)}return n}
function todayLesson(){const L=ls();for(let k=0;k<PATH.length;k++){if(!L.done[PATH[k].k])return{k,state:lessonState(k)}}return null}
function drawLearn(){
  const L=ls(),n=PATH.filter(x=>L.done[x.k]).length,t=todayLesson();
  $('lnStreak').textContent=ar(streak());$('lnProg').textContent=`${ar(n)} من ${ar(PATH.length)} درس`;$('lnBar').style.width=(n/PATH.length*100)+'%';
  let lastJ=0,h='<div class="lnh">رحلة جزء عمّ</div>';
  PATH.forEach((it,k)=>{
    if(it.p){const j=juzOf(...ayahsOf(it.p)[0]);if(j!==lastJ){lastJ=j;h+=`<div class="lnh">الجزء ${ar(j)}${j===1?' — صفحة كل يوم':''}</div>`}}
    const x=t&&t.k===k?t.state:(L.done[it.k]?'done':(t&&k<t.k?'open':'locked'));const sto=storiesOf(it);
    h+=`<a class="ln ${x}${t&&t.k===k?' cur':''}" ${x==='open'||x==='done'?`href="#lesson-${k+1}"`:''}><span class="lnd">${x==='done'?'✓':ar(k+1)}</span><span class="lnt"><b>اليوم ${ar(k+1)}: ${esc(itemTitle(it))}</b><small>${x==='locked'?'🔒 يتفتح بعد الدرس اللي قبله':x==='tomorrow'?'🔒 يتفتح بكرة إن شاء الله':x==='done'?'خلّصته — تقدر تراجعه':`حوالي ${ar(mins(it))} دقيقة`}${sto.length?` · 📖 ${esc(sto.map(z=>z.t).join('، '))}`:''}</small></span></a>`});
  $('lnList').innerHTML=h;
  const c=$('lnList').querySelector('.ln.cur');if(c&&t&&t.k>3)setTimeout(()=>c.scrollIntoView({block:'center'}),50);
}
/* مشغّل الدرس: يقرأ الآيات بالترتيب من غير تكرار */
const LA=new Audio();LA.preload='auto';let LQ=[],LI=0;
function lpHL(){document.querySelectorAll('.lsa .ay.playing').forEach(x=>x.classList.remove('playing'));const q=LQ[LI];if(!q)return;
  const el=document.querySelector(`.lsa .ay[data-s="${q[0]}"][data-i="${q[1]}"]`);if(el){el.classList.add('playing');el.scrollIntoView({block:'center',behavior:'smooth'})}}
function lpBtn(){const b=$('lsPlay');if(b)b.textContent=LQ.length?'■ إيقاف':'▶ اسمع الدرس'}
function lpPlay(list){lpStop();try{qa.pause()}catch(e){}try{if(M.on)stopMemo()}catch(e){}LQ=list;LI=0;lpGo()}
function lpGo(){if(LI>=LQ.length){lpStop();return}const[s,i]=LQ[LI];LA.src=ayahUrl(MS.rec,s,i);LA.play().catch(()=>{toast('تعذّر تشغيل الصوت — اتأكد من النت');lpStop()});lpHL();lpBtn()}
function lpStop(){LA.pause();LQ=[];LI=0;lpHL();lpBtn()}
LA.addEventListener('ended',()=>{LI++;lpGo()});
addEventListener('hashchange',()=>{if(view()!=='lesson'&&LQ.length)lpStop()});
function qCompleteFrom(r,cands,label){
  cands=cands.filter(([s,i])=>Q[s-1][3][i].split(' ').length>=6);if(!cands.length)return null;
  const[s,i]=pick(cands,r),w=Q[s-1][3][i].split(' '),cut=Math.max(3,Math.min(w.length-3,Math.floor(w.length/2)));
  const end=(ws,k)=>ws.slice(k,k+6).join(' ')+(ws.length>k+6?' …':'');const rest=end(w,cut),others=[];
  const pool=shuffle(Array.from({length:sCount(s)},(_,x)=>[s,x]).concat(cands),r);
  for(const[ss,ii]of pool){const ow=Q[ss-1][3][ii].split(' ');if(ow.length<6)continue;const t=end(ow,Math.min(ow.length-3,Math.floor(ow.length/2)));if(t!==rest&&!others.includes(t))others.push(t);if(others.length===3)break}
  if(others.length<3)return null;
  return{t:'mc',q:label||`أكمل الآية من سورة ${sName(s)}:`,qa:w.slice(0,cut).join(' ')+' …',a:rest,w:others,key:s+':'+i};
}
async function openLesson(k){
  const it=PATH[k];if(!it){location.replace('#learn');return}
  const x=lessonState(k);if(x==='locked'||x==='tomorrow'){toast(x==='tomorrow'?'الدرس ده هيتفتح بكرة إن شاء الله':'خلّص الدرس اللي قبله الأول');location.replace('#learn');return}
  lpStop();
  $('lsT').textContent=`اليوم ${ar(k+1)}: ${itemTitle(it)}`;
  const ss0=it.s?[it.s]:[...new Set(ayahsOf(it.p).map(z=>z[0]))];
  $('lsM').textContent=`${(n=>ar(n)+(n>=3&&n<=10?' آيات':' آية'))(it.s?sCount(it.s):ayahsOf(it.p).length)} · حوالي ${ar(mins(it))} دقيقة · ${ss0.map(s=>META[s-1][1]==='k'?'مكية':'مدنية').filter((v,i,a)=>a.indexOf(v)===i).join(' و')}`;
  $('lsBody').innerHTML='<div class="loading">جارٍ التحميل…</div>';$('lsQ').innerHTML='';$('lsDone').hidden=true;
  let q;try{q=await loadQ()}catch(e){$('lsBody').innerHTML='<div class="loading">تعذّر تحميل المصحف</div>';return}
  const list=itemAyahs(it);let html='',open=false;
  for(const[s,a]of list){
    if(a===0){if(open){html+='</div>';open=false}html+=`<div class="sname"><span>سورة ${esc(sName(s))}</span></div>${s!==1&&s!==9?'<div class="basm">بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ</div>':''}`}
    if(!open){html+='<div class="text">';open=true}
    html+=`<span class="ay" data-s="${s}" data-i="${a}">${esc(q[s-1][3][a])}<span class="an">${ar(a+1)}</span></span> `}
  if(open)html+='</div>';
  $('lsBody').innerHTML=`<div class="lsa q mushaf">${html}</div>
    <div class="lsbtns"><button class="qbtn" id="lsPlay">▶ اسمع الدرس</button><a class="qbtn sec" href="#page-${it.p||pageOf(it.s,0)}">افتحها في المصحف</a></div>
    <div id="lsStory"></div>
    <h3>المعنى — التفسير الميسر</h3><div id="lsTf" class="lstf"><div class="loading">جارٍ تحميل التفسير…</div></div>`;
  $('lsPlay').onclick=()=>{if(LQ.length)lpStop();else lpPlay(list)};
  $('lsBody').querySelectorAll('.ay').forEach(el=>el.onclick=()=>lpPlay([[+el.dataset.s,+el.dataset.i]]));
  // القصص: رسومات رمزية بلا أشخاص
  const sto=storiesOf(it);
  if(sto.length)$('lsStory').innerHTML='<h3>📖 من قصص القرآن</h3>'+sto.map(z=>`<figure class="story">${SC.render(z.id)}<figcaption><b>${esc(z.t)}</b><span class="q">${esc(q[z.ref[0]-1][3][z.ref[1]])}</span><small>سورة ${esc(sName(z.ref[0]))} · الآية ${ar(z.ref[1]+1)}</small></figcaption></figure>`).join('')+'<p class="note">الصور رمزية للمكان والأحداث فقط، بدون تصوير للأنبياء أو الملائكة أو الناس.</p>';
  Promise.all(ss0.map(s=>getTafsir(s).then(tf=>[s,tf]))).then(rs=>{const M2=new Map(rs);
    $('lsTf').innerHTML=list.map(([s,a])=>`<p><b>${ss0.length>1?esc(sName(s))+' ':''}${ar(a+1)}</b> ${esc((M2.get(s)||[])[a]||'')}</p>`).join('')}).catch(()=>{$('lsTf').innerHTML=`<p class="note">${TFERR}</p>`});
  // سؤالين من الدرس نفسه
  const r=seeded(k*101+7);let qs2=[];
  const a1=qCompleteFrom(r,list);if(a1)qs2.push(a1);
  const a2=qCompleteFrom(r,list.filter(([s,i])=>!a1||a1.key!==s+':'+i));if(a2)qs2.push(a2);
  if(qs2.length<2)qs2.push(qCount(r,ss0[0]));
  let right=0,answered=0;
  $('lsQ').innerHTML='<h3>سؤالين سريعين</h3>'+qs2.map((qq,n)=>{const o=shuffle([qq.a,...qq.w],seeded(k*7+n));qq._o=o;
    return `<div class="card lsqq" data-n="${n}"><p><b>${esc(qq.q)}</b>${qq.qa?`<br><span class="q">${esc(qq.qa)}</span>`:''}</p><div class="qzo${qq.qa?' qv':''}">${o.map((x2,i)=>`<button class="qo" data-i="${i}"><span class="qt">${esc(x2)}</span><i></i></button>`).join('')}</div></div>`}).join('');
  $('lsQ').querySelectorAll('.lsqq').forEach(c=>c.addEventListener('click',e=>{const b=e.target.closest('.qo');if(!b||c.dataset.ok)return;const qq=qs2[+c.dataset.n],o=qq._o[+b.dataset.i],ok=o===qq.a;c.dataset.ok=1;answered++;if(ok)right++;
    c.querySelectorAll('.qo').forEach((x2,i)=>{const isA=qq._o[i]===qq.a;x2.classList.toggle('ok',isA);if(x2===b&&!ok)x2.classList.add('bad');x2.querySelector('i').textContent=isA?'✓':(x2===b?'✗':'')});
    if(answered===qs2.length){$('lsDone').hidden=false;$('lsDoneT').textContent=`جاوبت ${ar(right)} من ${ar(qs2.length)} صح`}}));
  const L=ls();if(L.done[it.k]){$('lsDone').hidden=false;$('lsDoneT').textContent='خلّصت الدرس ده قبل كده';}
  $('lsFin').onclick=()=>{const L2=ls();const first=!L2.done[it.k];L2.done[it.k]=L2.done[it.k]||dkey();if(!L2.days.includes(dkey()))L2.days.push(dkey());if(L2.days.length>400)L2.days=L2.days.slice(-400);st.set('lessons',L2);
    lpStop();toast(first?`أحسنت! ⚡ استمرارك ${ar(streak())} يوم — الدرس الجاي بكرة إن شاء الله`:'تمت المراجعة');location.hash='#learn'};
}
function drawHomeLearn(){const t=todayLesson(),n=streak();
  $('hLnS').textContent=ar(n);
  if(!t){$('hLnT').textContent='ختمت القرآن في رحلة يقين! ما شاء الله';$('hLn').href='#learn';$('hLnM').textContent='';return}
  const it=PATH[t.k];$('hLnT').textContent=t.state==='tomorrow'?'درس بكرة: '+itemTitle(it):`اليوم ${ar(t.k+1)}: ${itemTitle(it)}`;
  $('hLnM').textContent=t.state==='tomorrow'?'خلّصت درس النهارده 👍':`حوالي ${ar(mins(it))} دقيقة`+(storiesOf(it).length?' · 📖 فيه قصة':'');$('hLn').href=t.state==='open'?`#lesson-${t.k+1}`:'#learn';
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
