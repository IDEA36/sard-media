import os
from playwright.sync_api import sync_playwright
D=os.path.dirname(os.path.abspath(__file__))
JS=r"""
document.body.innerHTML=`<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0">
${SKY('#1f6fd0','#7cc4ff','#ffe3a8')}
${[...Array(7)].map((_,i)=>g(((i*230+60)%1180)-60,820+((i*260)%900),.8+rnd(i)*.6,cloud(),.95)).join('')}
${g(760,980,1.55,sun(0.3,1,'wow'))}
<path d="M760 1300 C700 1420 560 1440 470 1560" stroke="#111" stroke-width="14" fill="none"/>
${g(300,1240,1.0,kite(0.4))}
${g(420,1560,1.6,saad(0.2,'laugh'))}
${g(760,1560,.75,hphone(1,'100%'),1,10)}
<rect x="60" y="300" width="960" height="430" rx="40" fill="#0d0d0f" opacity=".85" stroke="#D9622B" stroke-width="8"/>
<text x="540" y="475" text-anchor="middle" font-size="140" fill="#F2F2F0" ${FT} direction="rtl">شحن جواله</text>
<text x="540" y="650" text-anchor="middle" font-size="150" fill="#D9622B" ${FT} direction="rtl">من الشمس!</text>
<g transform="translate(540 1700)"><rect x="-300" y="-70" width="600" height="120" rx="60" fill="#D9622B"/><text y="22" text-anchor="middle" font-size="62" fill="#1C1C1E" ${FT} direction="rtl">وش صار بعدها؟ 😂</text></g>
<g transform="translate(930 240)"><text font-size="44" fill="#F2F2F0" text-anchor="end" ${FT} stroke="#1C1C1E" stroke-width="6" paint-order="stroke">سَرد</text><rect x="12" y="-38" width="8" height="44" rx="4" fill="#D9622B"/></g>
</svg>`;
"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--allow-file-access-from-files"])
    pg=b.new_page(viewport={"width":1080,"height":1920}); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)))
    pg.goto("file://"+D+"/v.html"); pg.wait_for_timeout(300); pg.evaluate(JS); pg.wait_for_timeout(400)
    pg.screenshot(path=D+"/cover.png"); print(errs); b.close()
