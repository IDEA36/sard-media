import sys, os
from playwright.sync_api import sync_playwright
D=os.path.dirname(os.path.abspath(__file__))
JS=r"""
document.body.innerHTML=`<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0">
<defs><radialGradient id="rg" cx="50%" cy="58%" r="70%"><stop offset="0" stop-color="#5a2a12"/><stop offset=".45" stop-color="#241612"/><stop offset="1" stop-color="#0d0d0f"/></radialGradient></defs>
<rect width="1080" height="1920" fill="url(#rg)"/>
${[...Array(30)].map((_,i)=>{const a=i/30*Math.PI*2;return `<path d="M${540+Math.cos(a)*520} ${1120+Math.sin(a)*520} L${540+Math.cos(a)*1300} ${1120+Math.sin(a)*1300}" stroke="#D9622B" stroke-width="${i%2?8:16}" opacity=".18"/>`}).join('')}
${[...Array(16)].map((_,i)=>g(80+rnd(i)*920,700+rnd(i+7)*1050,.55+rnd(i+3)*.45,note(1,(rnd(i+11)-.5)*120),.9)).join('')}
${g(540,1130,1.55,controller(),1,-8)}
${[...Array(14)].map((_,i)=>g(160+rnd(i+30)*760,820+rnd(i+40)*700,.9+rnd(i+5)*.9,coin(),1,rnd(i)*60)).join('')}
${g(240,1520,1.2,bundle(1,-14))}${g(840,1560,1.2,bundle(1,12))}
<rect x="60" y="300" width="960" height="430" rx="40" fill="#0d0d0f" opacity=".82" stroke="#D9622B" stroke-width="8"/>
<text x="540" y="470" text-anchor="middle" font-size="150" fill="#D9622B" ${FT} direction="rtl">١٦٠ ألف ريال</text>
<text x="540" y="650" text-anchor="middle" font-size="150" fill="#F2F2F0" ${FT} direction="rtl">كل ثانية!</text>
<g transform="translate(540 1600)"><rect x="-330" y="-70" width="660" height="120" rx="60" fill="#D9622B"/><text y="22" text-anchor="middle" font-size="62" fill="#1C1C1E" ${FT} direction="rtl">مين هاللعبة؟ 🎮</text></g>
<g transform="translate(70 240)"><text font-size="44" fill="#F2F2F0" ${FT} opacity=".85">سَرد</text><rect x="100" y="-38" width="8" height="44" rx="4" fill="#D9622B"/></g>
</svg>`;
"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--allow-file-access-from-files"])
    pg=b.new_page(viewport={"width":1080,"height":1920}); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)))
    pg.goto("file://"+D+"/v.html"); pg.wait_for_timeout(300); pg.evaluate(JS); pg.wait_for_timeout(400)
    pg.screenshot(path=D+"/cover.png"); print(errs); b.close()
