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
