"""Fit check of the REAL Bolo topics and games inside the "Kid for developer" frame, in a real Chromium (Playwright for Python).

It loads the real scripts of public/ (Bolo, the saath screens, the six games, kiddev.js) in a stand-in page with the real CSS of public/index.html (no login,
so it is close to, but not exactly, the live app), opens every topic, its Saath me bolo and every game at 4 phone sizes, and prints how many px the middle area
needs to scroll. The bottom bar is always inside the screen; "SCROLLS" means that screen still has its OLD tall layout and needs a redesign.
Run from the repo folder:   pip install playwright   then   python -m playwright install chromium   then   python scripts/layout-kiddev-real.py
"""
import re, json
from playwright.sync_api import sync_playwright
idx=open('public/index.html',encoding='utf-8').read()
css="\n".join(re.findall(r'<style[^>]*>(.*?)</style>',idx,flags=re.S))
scripts=['bolo-core.js','bolorec-core.js','bolorec.js','saath-core.js','saath.js','swarsaath-core.js','swarsaath.js','abcsaath-core.js','abcsaath.js','byanjanpic-core.js','byanjanpic.js','byanjan-video.js','bolo.js','kiddev.js','abcgames.js','abclevels.js','numcore.js','numgames.js','numlevels.js','numcount.js','sunogame.js','swarborno.js']
sizes=[(320,568),(360,640),(390,844),(412,915)]
out=[]
with sync_playwright() as p:
    b=p.chromium.launch()
    for (w,h) in sizes:
        ctx=b.new_context(viewport={'width':w,'height':h},device_scale_factor=2)
        pg=ctx.new_page(); errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)[:120]))
        pg.set_content('<!doctype html><html><head><meta charset="utf-8"><style>'+css+'</style></head><body class="kidmode"><div id="app"></div></body></html>')
        pg.evaluate("window.VIEW='bolo';window.api=async()=>({});window.USER={uid:'u'};")
        for sc in scripts[:13]: pg.add_script_tag(path='public/'+sc)
        pg.add_script_tag(path='public/kiddev.js')
        for sc in scripts[14:]: pg.add_script_tag(path='public/'+sc)
        pg.evaluate("""()=>{window.draw=()=>{const a=document.getElementById('app');a.innerHTML=KIDDEV.html();
          ['ABC','ABCLV','NUMG','NUMLV','NUMCT','SUNO','SWAR'].forEach(k=>{if(window[k]&&window[k].mount)try{window[k].mount(a)}catch(e){}})};draw()}""")
        def meas(label):
            pg.wait_for_timeout(120)
            r=pg.evaluate("""()=>{const m=document.querySelector('#kdMid'),bot=document.querySelector('#kdBot');return {scroll:m.scrollHeight-m.clientHeight,mid:m.clientHeight,bar:Math.round(bot.getBoundingClientRect().bottom),H:innerHeight}}""")
            out.append((w,h,label,r))
        for label,sel in [('A se Z','[data-v=alpha]'),('Table','[data-v=table]'),('Poem','[data-v=poem]'),('byanjan','[data-v=byanjan]'),('swar','[data-v=swar]')]:
            pg.click('.kd-t'+sel); meas(label)
            if label in('alpha','A se Z','byanjan','swar'):
                pg.click('#kdBot .btn[aria-pressed=false]'); meas(label+' + saath')
            pg.click('[data-act=kdhome]')
        pg.click('.kd-t[data-v=games]')
        for g in ['abc','abclv','numg','numlv','numct','suno']:
            pg.click('[data-act=kdgame][data-v='+g+']'); meas('game '+g); pg.click('.kd-top [data-act=kdgames]')
        if errs: print(w,h,'page errors:',errs[:3])
        ctx.close()
    b.close()
cur=None
for (w,h,l,r) in out:
    print(f"{w}x{h:<4} {l:16} scroll={r['scroll']:>5}px  mid={r['mid']:>4}px  bar_bottom={r['bar']}/{r['H']}  {'fits' if r['scroll']<=0 else 'SCROLLS'}")
