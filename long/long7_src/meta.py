import json
tl=json.load(open('tl.json'))
def ts(x):x=int(x);return f"{x//60}:{x%60:02d}"
ch=["0:00 مقدمة"]
for s in tl['segs']:
    if s['kind']=='card': ch.append(f"{ts(s['s'])} {s['n']}. {s['title']}")
    if s['kind']=='end': ch.append(f"{ts(s['s'])} الخاتمة")
d=("وش يصير لجسمك لما تاكل؟ 🍔\n١٥ شي يصير لك في كل وجبة وأنت ولا داري… من ريقك اللي يسيل قبل الأكل، للباب السري في حلقك، لحمض المعدة، لين النعسة بعد الغدا!\n\n👇 قلنا في التعليقات: أي وحدة أول مرة تعرفها؟ وإذا تبي جزء ثاني اكتب «كمّل!»\n\n"+"\n".join(ch)+
"\n\nمصادر: كتب علم وظائف الأعضاء (Guyton & Hall)، الجمعية الأمريكية لأمراض الجهاز الهضمي، دراسة عدد بكتيريا الجسم (Sender وآخرون 2016).\n\n#سرد #شرح #معلومات #الهضم #جسم_الإنسان")
json.dump({"title":"شرح كل شي يصير لجسمك لما تاكل 🍔","description":d},open('meta.json','w'),ensure_ascii=False,indent=1)
print(d)
