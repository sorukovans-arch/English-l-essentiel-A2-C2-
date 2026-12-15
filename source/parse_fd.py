import sys, re, json
import xml.etree.ElementTree as ET
NS={'t':'http://www.tei-c.org/ns/1.0'}
def parse(path):
    root=ET.parse(path).getroot(); out=[]
    for e in root.iter('{http://www.tei-c.org/ns/1.0}entry'):
        orth=[o.text for o in e.iterfind('.//t:form/t:orth',NS) if o.text]
        pos=[p.text for p in e.iterfind('.//t:gramGrp/t:pos',NS) if p.text]
        gen=[p.text for p in e.iterfind('.//t:gramGrp/t:gen',NS) if p.text]
        tr=[q.text for q in e.iterfind('.//t:cit[@type="trans"]/t:quote',NS) if q.text]
        if orth and tr: out.append((orth[0].strip(), (pos[0] if pos else ''), (gen[0] if gen else ''), [x.strip() for x in tr]))
    return out
if __name__=='__main__':
    d=parse(sys.argv[1]); print(len(d))
    import random; random.seed(3)
    for x in random.sample(d,25): print(x)
    for w in sys.argv[2:]:
        print(w, [x for x in d if x[0]==w][:3])
