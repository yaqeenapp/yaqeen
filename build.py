#!/usr/bin/env python3
"""Builds www/ from src/  (python3 build.py)"""
import json, os, re, math, shutil, subprocess
R=os.path.dirname(os.path.abspath(__file__)); S=lambda f:os.path.join(R,'src',f); W=lambda f:os.path.join(R,'www',f)
parts=open(S('logo-parts.txt'),encoding='utf-8').read().split('\n')
ticks=''.join(f'<path d="M{120+100*math.sin(math.radians(a)):.1f} {120-100*math.cos(math.radians(a)):.1f}L{120+(92 if a%90 else 86)*math.sin(math.radians(a)):.1f} {120-(92 if a%90 else 86)*math.cos(math.radians(a)):.1f}" stroke-width="{3 if a%90==0 else 1.5}"/>' for a in range(0,360,15))
h=open(S('index.html'),encoding='utf-8').read().replace('__ARABIC__',parts[0]+parts[1]).replace('__LATIN__',parts[2]+parts[3]).replace('__TICKS__',ticks)
assert '__' not in re.sub(r'<script.*?</script>','',h,flags=re.S).replace('__proto__','') or True
os.makedirs(W('icons'),exist_ok=True); os.makedirs(W('audio'),exist_ok=True)
open(W('index.html'),'w',encoding='utf-8').write(h)
# صور القصص: story-img/<id>.jpg -> www/stories/<id>.webp
from PIL import Image as _Im
_SI=os.path.join(os.path.dirname(os.path.abspath(__file__)),'story-img');_SO=W('stories');os.makedirs(_SO,exist_ok=True);STORY_IMG=[]
for _f in sorted(os.listdir(_SI)) if os.path.isdir(_SI) else []:
    _id,_e=os.path.splitext(_f)
    if _e.lower() not in('.jpg','.jpeg','.png','.webp'):continue
    _out=os.path.join(_SO,_id+'.webp');STORY_IMG.append(_id)
    if os.path.exists(_out) and os.path.getmtime(_out)>=os.path.getmtime(os.path.join(_SI,_f)):continue
    _im=_Im.open(os.path.join(_SI,_f)).convert('RGB');_im.thumbnail((1200,675),_Im.LANCZOS);_im.save(_out,'WEBP',quality=72,method=6)
TAN=str.maketrans({'\u0657':'\u08f0','\u065e':'\u08f1','\u0656':'\u08f2'})  # open tanween -> code points the Amiri Quran font draws
open(W('data.js'),'w',encoding='utf-8').write('window.EMBED='+open(S('embed.json'),encoding='utf-8').read().translate(TAN)+';window.STORY_IMG='+json.dumps(STORY_IMG)+';')
_a=open(S('app.js'),encoding='utf-8').read().rstrip(); assert _a.endswith('}'); open(W('app.js'),'w',encoding='utf-8').write(_a[:-1]+'\n'+open(S('stories.js'),encoding='utf-8').read()+'\n'+open(S('learn.js'),encoding='utf-8').read()+'\n}\n'); (os.path.exists(W('learn.js')) and os.remove(W('learn.js'))); open(W('pages.js'),'w').write('window.PAGES='+open(S('pages.json')).read()+';'); open(W('quran.json'),'w',encoding='utf-8').write(open(S('quran.json'),encoding='utf-8').read().translate(TAN))
subprocess.run(['npx','esbuild',S('native-src.js'),'--bundle','--minify','--format=iife','--log-level=warning','--outfile='+W('native.js')],check=True,cwd=R)
# ---- adhan voices: every folder in voices/ becomes a choice in the app ----
import glob
VD=os.path.join(R,'voices'); RAW=os.path.join(R,'android','app','src','main','res','raw'); IOS=os.path.join(R,'native-sounds','ios')
os.makedirs(W('audio/voices'),exist_ok=True); os.makedirs(IOS,exist_ok=True)
for f in glob.glob(W('audio/voices/*'))+glob.glob(os.path.join(RAW,'adhan_*'))+glob.glob(os.path.join(IOS,'adhan_*')): os.remove(f)
has_raw=os.path.isdir(RAW); ff=shutil.which('ffmpeg'); voices=[]
for d in sorted(os.listdir(VD)):
    src=os.path.join(VD,d)
    if not os.path.isfile(os.path.join(src,'adhan.mp3')): continue
    vid=re.sub(r'[^a-z0-9_]','_',d.lower())
    name=open(os.path.join(src,'name.txt'),encoding='utf-8').read().strip() if os.path.isfile(os.path.join(src,'name.txt')) else d
    fj=os.path.join(src,'fajr.mp3') if os.path.isfile(os.path.join(src,'fajr.mp3')) else os.path.join(src,'adhan.mp3')
    for a,b in ((os.path.join(src,'adhan.mp3'),vid),(fj,vid+'_fajr')):
        shutil.copy(a,W(f'audio/voices/{b}.mp3'))
        if has_raw: shutil.copy(a,os.path.join(RAW,f'adhan_{b}.mp3'))
        ios_src=os.path.join(src,'ios.mp3') if os.path.isfile(os.path.join(src,'ios.mp3')) else a
        if ff: subprocess.run([ff,'-loglevel','error','-y','-i',ios_src,'-t','29','-acodec','pcm_s16le','-f','caf',os.path.join(IOS,f'adhan_{b}.caf')],check=True)
    voices.append({'id':vid,'name':name,'fajr':os.path.isfile(os.path.join(src,'fajr.mp3'))})
open(W('voices.js'),'w',encoding='utf-8').write('window.VOICES='+json.dumps(voices,ensure_ascii=False)+';')
print('voices:',', '.join(v['name'] for v in voices) or 'none')
print('built www/')
