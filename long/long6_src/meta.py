import json
tl=json.load(open('tl.json'))
def ts(x):x=int(x);return f"{x//60}:{x%60:02d}"
ch=["0:00 مقدمة"]
for s in tl['segs']:
    if s['kind']=='card': ch.append(f"{ts(s['s'])} {s['n']}. {s['title']}")
    if s['kind']=='end': ch.append(f"{ts(s['s'])} الخاتمة")
d=("وش يصير لجسمك وأنت نايم؟ 😴\n١٥ شي يصير لك كل ليلة وأنت ولا داري… من الطيحة اللي تصحيك، للريالة، للعماص، لين تصحى قبل المنبه بدقيقة!\n\n"
"👇 قلنا في التعليقات: أي وحدة صارت لك؟ وإذا تبي جزء ثاني اكتب «كمّل!»\n\n"+"\n".join(ch)+
"\n\nمصادر: هرمون النمو والنوم العميق (Van Cauter 2000)، نظام تنظيف المخ أثناء النوم (Xie وNedergaard 2013)، توقع وقت الصحيان (Born وآخرون 1999)، الرعشة النومية (Sleep Foundation).\n\n#سرد #شرح #معلومات #النوم #جسم_الإنسان")
json.dump({"title":"شرح كل شي يصير لجسمك وأنت نايم 😴","description":d},open('meta.json','w'),ensure_ascii=False,indent=1)
print(d)
