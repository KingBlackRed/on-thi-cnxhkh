"""Build the public site and an optional local edition with links to original files. Run with Python 3.9+ from any folder."""
from pathlib import Path
import json, os, re, unicodedata
D=Path(__file__).resolve().parent
OUT=D.parent
def read(path):return (D/path).read_text(encoding='utf-8-sig')
def data(path):return json.loads(read(path))
def check(ok,info):
    if not ok: raise ValueError(str(info))
def clean(s):return re.sub(r'\W+', ' ',unicodedata.normalize('NFC',s).lower()).strip()
# Each breakpoint links the first relevant slide to the printed page of that part in the 2021 edition.
references=[[(11,11),(41,22),(51,39)],[(57,52),(96,65),(101,72)],[(114,86),(135,104),(150,109)],[(164,125),(189,141),(211,149)],[(236,165),(252,173),(258,177)],[(279,196),(304,214),(332,228)],[(337,239),(354,250),(359,257)]]
chapters=[]; seen={}; lessons=set(); counts=[]
ppt_counts={1:59,2:54,3:55,4:65,5:61,6:89,7:73}
def question(q,label):
    stem,opts,explain=q
    check(len(opts)==4 and len(set(map(clean,opts)))==4,(label,opts))
    for x in [stem,*opts,explain]:
        check(isinstance(x,str) and x.strip() and x.count('**')%2==0 and '�' not in x,(label,x))
    check(len(explain)>22,(label,explain))
    k=clean(stem);check(k not in seen,(label,seen.get(k),stem));seen[k]=label
for n in range(1,8):
    c=data(f'c{n}.json'); chapters.append(c)
    check(n==c['n'] and c['title'] and c['short'],n)
    ls=c['lessons'];check(len(ls)>=7,n)
    for j,l in enumerate(ls,1):
        label=f'{n}.{j}';lessons.add(label)
        match=re.search(r'\d+',str(l['slides']));check(match,label);slide=int(match[0]);check(1<=slide<=366,label)
        page=[p for s,p in references[n-1] if s<=slide] or [references[n-1][0][1]]
        l.update(id=label,n=n,j=j,page=page[-1],slide=slide)
        check(l.get('pptSource')==26+n,(label,'Missing PowerPoint source'))
        ppt=str(l.get('pptSlides',''))
        check(re.fullmatch(r'\d+(?:–\d+)?(?:, \d+(?:–\d+)?)*',ppt),(label,'Invalid PowerPoint slides'))
        for span in ppt.split(', '):
            bounds=list(map(int,span.split('–')))
            check(1<=bounds[0]<=bounds[-1]<=ppt_counts[n],(label,ppt))
        check(all(l[k] for k in ['title','goal','lead','recap','body']) and len(l['qs'])>=4,label)
        for r in l['body']:
            check(r[0] in ['p','heading','flow','table','>','!','^','='],(label,r))
            if r[0]=='table':check(len(r)==3 and all(len(v)==len(r[1]) for v in r[2]),(label,r))
            if r[0]=='flow':check(isinstance(r[1],list) and len(r[1])>1,(label,r))
        for i,q in enumerate(l['qs'],1):question(q,f'{label}.{i}')
    check(len(c['review'])==20 and set(t[0] for t in c['review'])==set(range(1,len(ls)+1)),f'Review {n}')
    for i,(j,*q) in enumerate(c['review'],1):question(q,f'r{n}.{i}')
    counts.append([n,len(ls),sum(len(l['qs']) for l in ls),len(c['review'])])
sets=[]
for f in sorted(D.glob('set-*.json')):
    s=data(f.name);sets.append(s);key=s['key']
    check(re.fullmatch('[a-z][a-z0-9]+',key) and len(s['questions'])>=10 and sum(x['key']==key for x in sets)==1,key)
    for i,(j,*q) in enumerate(s['questions'],1):
        check(j in lessons,(key,j));question(q,f'{key}.{i}')
app='\n'.join(read(x+'.js') for x in ['core','state','catalog','reading','practice','exam','print','notebook','library','events'])
css=read('base.css')+'\n'+read('custom.css')
template=read('shell.html').replace('@@CSS@@',css).replace('@@APP@@',app)

def build(filename,sources,local=False):
    check(all(str(s['source']) in sources for s in sets),'Missing reference')
    check(all(str(l['pptSource']) in sources for c in chapters for l in c['lessons']),'Missing PowerPoint reference')
    if not local:
        check(all(set(s)=={'label','type'} for s in sources.values()),'Public references must contain only labels and file types')
    course=dict(chapters=chapters,sets=sets,sources=sources,local=local)
    payload=json.dumps(course,ensure_ascii=False,separators=(',',':')).replace('<',r'\u003c')
    html=template.replace('@@DATA@@',payload)
    check(html.count('</script>')==1 and '@@' not in html,'Unexpected content')
    dst=OUT/filename
    tmp=dst.with_suffix('.tmp')
    tmp.write_bytes(html.encode('utf-8'))
    os.replace(tmp,dst)
    print(f'Built {filename} ({dst.stat().st_size:,} bytes)')

print('Chapters / lessons / drills / reviews:',counts)
print(f'{len(lessons)} lessons, {len(sets)} extra sets, {len(seen)} questions.')
build('index.html',data('references.json'))
if (D/'sources.json').is_file():
    build('CNXHKH.html',data('sources.json'),local=True)
