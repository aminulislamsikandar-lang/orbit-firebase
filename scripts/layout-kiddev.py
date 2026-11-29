"""Fit check of "Kid for developer" in a real Chromium (Playwright for Python): opens every Bolo chip (topics, Saath me bolo, games) inside the frame at 4 phone
sizes and prints the scale the frame used and how many px the middle area still scrolls (0 = nothing to scroll, every button reachable).
Run from the repo folder:   pip install playwright   then   python -m playwright install chromium   then   python scripts/layout-kiddev.py
"""
import re
idx=open('public/index.html',encoding='utf-8').read()
css="\n".join(re.findall(r'<style[^>]*>(.*?)</style>',idx,flags=re.S))
scripts=['bolo-core.js','bolorec-core.js','bolorec.js','saath-core.js','saath.js','swarsaath-core.js','swarsaath.js','abcsaath-core.js','abcsaath.js','byanjanpic-core.js','byanjanpic.js','byanjan-video.js','bolo.js','kidlink.js','kiddev-asm.js','kiddev-fx.js','kiddev.js','abcgames.js','abclevels.js','numcore.js','numgames.js','numlevels.js','numcount.js','sunogame.js','swarborno.js','jahaz-game.js']
from playwright.sync_api import sync_playwright
out=[]
with sync_playwright() as p:
    b=p.chromium.launch()
    for (w,h) in [(320,568),(360,640),(390,844),(412,915)]:
        ctx=b.new_context(viewport={'width':w,'height':h},device_scale_factor=2)
        pg=ctx.new_page(); errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)[:120]))
        pg.set_content('<!doctype html><html><head><meta charset="utf-8"><style>'+css+'</style></head><body class="kidmode"><div id="app"></div></body></html>')
        pg.evaluate("window.VIEW='bolo';window.api=async()=>({});window.USER={uid:'u'};")
        for sc in scripts:
            try: pg.add_script_tag(path='public/'+sc)
            except Exception as e: errs.append(sc)
        pg.evaluate("""()=>{window.draw=()=>{const a=document.getElementById('app');a.innerHTML=KIDDEV.html();
          ['ABC','ABCLV','NUMG','NUMLV','NUMCT','SUNO','SWAR'].forEach(k=>{if(window[k]&&window[k].mount)try{window[k].mount(a)}catch(e){}})};draw()}""")
        modes=pg.evaluate("[...document.querySelectorAll('#kdIn [data-bl=mode]')].map(b=>b.dataset.v)")
        def meas(label):
            pg.wait_for_timeout(700)
            r=pg.evaluate("""()=>{const m=document.querySelector('#kdMid'),i=document.querySelector('#kdIn');return {scroll:m.scrollHeight-m.clientHeight,scale:KIDDEV.scale(),mid:m.clientHeight}}""")
            out.append((w,h,label,r))
        meas('(first screen)')
        for m in modes:
            pg.evaluate("m=>document.querySelector('#kdIn [data-bl=mode][data-v=\"'+m+'\"]').click()",m); meas(m)
        if errs: print(w,h,'page errors:',errs[:3])
        ctx.close()
    b.close()
for (w,h,l,r) in out:
    print(f"{w}x{h:<4} {l:16} scale={round(r['scale']*100):>3}%  scroll={r['scroll']:>5}px  {'fits' if r['scroll']<=1 else 'SCROLLS'}")
