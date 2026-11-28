"""Layout check for the "Kid for developer" page (public/kiddev.js) in a REAL Chromium (Playwright for Python).

For each phone size it draws the home screen, all six topic frames and the developer panel and checks: the middle area needs no scroll, the bottom bar is
inside the screen, no sideways scroll, no cut-off text, every button is at least 44 px. It uses the real CSS of public/index.html.
Run from the repo folder:   pip install playwright   then   python -m playwright install chromium   then   python scripts/layout-kiddev.py
(Landscape 568x320 is only listed for information: the plan is to lock Kid screens to portrait.)
"""
import re, json, sys
from playwright.sync_api import sync_playwright
idx=open('public/index.html',encoding='utf-8').read()
css="\n".join(re.findall(r'<style[^>]*>(.*?)</style>',idx,flags=re.S))
sizes=[(320,568),(360,640),(390,844),(412,915),(768,1024),(568,320)]
rows=[]
with sync_playwright() as p:
    b=p.chromium.launch()
    for (w,h) in sizes:
        pg=b.new_page(viewport={'width':w,'height':h},device_scale_factor=2)
        pg.set_content('<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><style>'+css+'</style></head><body><div id="app"></div></body></html>')
        pg.add_script_tag(path='public/kiddev.js')
        pg.evaluate("window.draw=()=>{document.getElementById('app').innerHTML=KIDDEV.html()};draw()")
        def meas(label):
            r=pg.evaluate("""()=>{const q=s=>document.querySelector(s),mid=q('#kdMid'),bot=q('#kdBot'),br=bot.getBoundingClientRect(),H=innerHeight;
              const btns=[...document.querySelectorAll('#kd button')].map(x=>x.getBoundingClientRect());
              return {scroll:mid.scrollHeight-mid.clientHeight,botBottom:Math.round(br.bottom),H,minTap:Math.round(Math.min(...btns.map(r=>Math.min(r.width,r.height)))),
                      hscroll:document.documentElement.scrollWidth-innerWidth,
                      cut:[...document.querySelectorAll('#kd .kd-t span,#kd .kd-bot .btn')].filter(e=>e.scrollWidth>e.clientWidth+1).length}}""")
            rows.append((w,h,label,r))
        meas('home')
        for t in ['alpha','table','poem','byanjan','swar','games']:
            pg.click(f"[data-act=kdtopic][data-v={t}]") if t!='alpha' else pg.click("[data-act=kdstart]")
            pg.wait_for_timeout(30); meas(t); pg.click("[data-act=kdhome]"); pg.wait_for_timeout(30)
        pg.click('#kdTool'); pg.wait_for_timeout(30); meas('panel'); pg.close()
    b.close()
bad=0
for (w,h,l,r) in rows:
    ok = r['scroll']<=0 and r['botBottom']<=r['H']+1 and r['minTap']>=44 and r['hscroll']<=0 and r['cut']==0
    if not ok: bad+=1
    print(f"{w}x{h:<5} {l:8} scroll={r['scroll']:>4}px bar_bottom={r['botBottom']:>4}/{r['H']} min_tap={r['minTap']:>3}px hscroll={r['hscroll']} cut_text={r['cut']} {'OK' if ok else '<-- CHECK'}")
print('problems:',bad,'of',len(rows))
