# Construit dict.json (dictionnaire hors ligne) à partir de FreeDict (GPL-2.0+) + essentials.txt
# Usage : python3 build_dict.py [dossier de sortie]   (par défaut : racine du dépôt)
import json, sys
from pathlib import Path
HERE=Path(__file__).resolve().parent; sys.path.insert(0,str(HERE))
OUT=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else HERE.parent
from parse_fd import parse
fe=parse(str(HERE/'dictsrc/fra-eng.tei')); ef=parse(str(HERE/'dictsrc/eng-fra.tei'))
POS={'n':'nom','v':'verbe','adj':'adj.','adv':'adv.','prep':'prép.','pron':'pron.','conj':'conj.','int':'interj.','num':'num.'}
GEN={'masc':'m.','fem':'f.'}
FE=[]
for fr,pos,gen,tr in fe:
    tag=' '.join(x for x in [POS.get(pos,pos),GEN.get(gen,'')] if x)
    FE.append([fr,tag,', '.join(dict.fromkeys(tr))])
rev={}
for fr,pos,gen,tr in fe:
    for t in tr:
        k=t.strip()
        if len(k)<2: continue
        rev.setdefault(k,[]).append(fr)
for en,pos,gen,tr in ef:
    rev.setdefault(en.strip(),[]).extend(tr)
EF=[[en,', '.join(list(dict.fromkeys(v))[:6])] for en,v in sorted(rev.items(),key=lambda x:x[0].lower())]
ESS=[l.strip().split('|') for l in open(HERE/'essentials.txt',encoding='utf-8') if '|' in l]
out={'src':'FreeDict fra-eng 0.4.1 & eng-fra (GPL-2.0+), essentiels English Flight','fe':FE,'ef':EF,'ess':ESS}
s=json.dumps(out,ensure_ascii=False,separators=(',',':'))
open(OUT/'dict.json','w',encoding='utf-8').write(s)
print(len(FE),len(EF),len(ESS),len(s.encode())//1024,'KB')
