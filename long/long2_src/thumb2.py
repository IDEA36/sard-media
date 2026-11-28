import os
from playwright.sync_api import sync_playwright
from PIL import Image
D=os.path.dirname(os.path.abspath(__file__))
JS=r"""
document.getElementById('S').innerHTML=`${VB}${paper()}
${skyN(3,1)}${forest(640,12,.9,500)}${ground(700,'#cfe0ee','#a9c0d6')}
<circle cx="1420" cy="560" r="330" fill="#ffd27a" opacity=".22"/>
${g(1430,640,1.5,crate(1))}
${g(620,1130,3.1,dog(0.4,{...TOGO,sp:0,mood:'happy',harness:'#C23B30'}))}
${blizzard(2,.55)}
<rect x="980" y="40" width="900" height="300" rx="34" fill="#0d0d0f" opacity=".9" stroke="#D9622B" stroke-width="10"/>
${T_(1430,160,'كلب أنقذ مدينة!',112,'#F2F2F0')}
${T_(1430,290,'والعالم نسى اسمه',84,'#E3B341')}
<g transform="translate(1800 1030)"><rect x="-90" y="-46" width="10" height="56" rx="4" fill="#D9622B"/>${T_(0,0,'سَرد',54,'#F2F2F0','middle')}</g>
</svg>`;
"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--allow-file-access-from-files"])
    pg=b.new_page(viewport={"width":1920,"height":1080}); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)))
    pg.goto("file://"+D+"/lv.html"); pg.wait_for_timeout(400); pg.evaluate(JS); pg.wait_for_timeout(300)
    pg.screenshot(path=D+"/thumb_full.png"); print(errs); b.close()
Image.open(D+"/thumb_full.png").convert('RGB').resize((1280,720),Image.LANCZOS).save(D+"/thumbnail.jpg",quality=92)
