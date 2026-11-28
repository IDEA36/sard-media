import os
from playwright.sync_api import sync_playwright
D=os.path.dirname(os.path.abspath(__file__))
JS=r"""
document.getElementById('S').innerHTML=`${VB}${paper()}
<defs><clipPath id="L"><rect width="960" height="1080"/></clipPath><clipPath id="R"><rect x="960" width="960" height="1080"/></clipPath></defs>
<g clip-path="url(#L)">${street(1,['مخبز','مطعم','مدرسة','حلاق'])}<rect width="960" height="1080" fill="#1d3a7a" opacity=".45"/></g>
<g clip-path="url(#R)">${street(4,['مخبز','مطعم','مدرسة','حلاق'])}<rect x="960" width="960" height="1080" fill="#7a1d3a" opacity=".45"/></g>
<path d="M960 0 L930 300 L990 560 L940 800 L970 1080" stroke="#F2F2F0" stroke-width="16" fill="none"/>
${g(470,1200,2.05,man(0.2,'adi','angry',0))}${g(1450,1200,2.05,man(0.9,'rudi','angry',0))}
<rect x="250" y="40" width="1420" height="250" rx="30" fill="#0d0d0f" opacity=".88" stroke="#D9622B" stroke-width="8"/>
${T_(960,150,'أخوين قسموا مدينة كاملة',100,'#F2F2F0')}
${T_(960,262,'أديداس × بوما',96,'#D9622B')}
<g transform="translate(1820 1030)">${T_(0,0,'سَرد',52,'#F2F2F0','end')}<rect x="14" y="-44" width="10" height="52" rx="4" fill="#D9622B"/></g>
</svg>`;
"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--allow-file-access-from-files"])
    pg=b.new_page(viewport={"width":1920,"height":1080}); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)))
    pg.goto("file://"+D+"/lv.html"); pg.wait_for_timeout(300); pg.evaluate(JS); pg.wait_for_timeout(300)
    pg.screenshot(path=D+"/thumb_full.png"); print(errs); b.close()
from PIL import Image
Image.open(D+"/thumb_full.png").convert('RGB').resize((1280,720),Image.LANCZOS).save(D+"/thumbnail.jpg",quality=90)
