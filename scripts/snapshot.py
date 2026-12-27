"""Build the compact offline identity table from documented HGNC and MGI columns."""
import csv, gzip, hashlib, io, json, re, sys, urllib.request
from pathlib import Path
from email.utils import parsedate_to_datetime
from collections import defaultdict
from datetime import datetime, timezone

raw=Path(sys.argv[1])
out=Path('data')
raw.mkdir(parents=True,exist_ok=True)
out.mkdir(exist_ok=True)
hgnc='hgnc_complete_set.txt'
files={hgnc:'https://storage.googleapis.com/public-download-files/hgnc/tsv/tsv/'+hgnc}
for file in ['MRK_List2.rpt','MGI_EntrezGene.rpt','MRK_ENSEMBL.rpt','MRK_SwissProt.rpt','HOM_MouseHumanSequence.rpt']:
    files[file]='https://www.informatics.jax.org/downloads/reports/'+file
meta={'created':datetime.now(timezone.utc).isoformat(timespec='seconds'),'sources':[]}
def digest(path):
    with path.open('rb') as f:
        return hashlib.file_digest(f,'sha256').hexdigest()
for name,url in files.items():
    data=raw/name
    h=raw/(name+'.headers')
    if not data.exists():
        with urllib.request.urlopen(url, timeout=160) as response:
            stamp=response.headers['Last-Modified']
            if not stamp: raise ValueError('Missing Last-Modified: '+name)
            buf=response.read()
            data.write_bytes(buf)
            h.write_text('Last-Modified: '+stamp+'\n')
    stamp=re.findall(r'(?im)^last-modified: (.*)',h.read_text())[-1]
    date=parsedate_to_datetime(stamp).date().isoformat()
    meta['sources'].append({'file':name,'url':url,'date':date,'sha256':digest(data)})
def rpt(s,head=False):
    with (raw/s).open(encoding='utf-8-sig') as f:
        if head: next(f)
        for l in f: yield l.rstrip('\r\n').split('\t')
def parts(s):
    return [t.strip() for t in s.split('|') if t.strip() and t!='-']
def add(key,symbol,name,kind,prev='',alias='',entrez='',ens='',uniprot=''):
    genes[key]=[symbol,name,kind,parts(prev),parts(alias),parts(entrez),parts(ens),parts(uniprot),[]]
genes={}
with (raw/hgnc).open(encoding='utf-8-sig',newline='') as f:
    for r in csv.DictReader(f, delimiter='\t'):
        if r['status']=='Approved':
            add(r['hgnc_id'],r['symbol'],r['name'],r['locus_type'],r['prev_symbol'],r['alias_symbol'],
                r['entrez_id'],r['ensembl_gene_id'],r['uniprot_ids'])
nh=len(genes)
for r in rpt('MRK_List2.rpt',True):
    if r[7]=='O' and r[9] in ('Gene','Pseudogene'):
        add(r[0],r[6],r[8],r[10] or r[9],alias=r[11])
for r in rpt('MGI_EntrezGene.rpt'):
    if r[2]=='O' and r[0] in genes:
        genes[r[0]][5].extend(re.findall(r'\d+',r[8]))
for r in rpt('MRK_ENSEMBL.rpt'):
    if r[0] in genes:
        genes[r[0]][6].extend(re.findall(r'ENSMUSG\d+',r[5]))
for r in rpt('MRK_SwissProt.rpt'):
    if r[2]=='O' and r[0] in genes:
        genes[r[0]][7].extend(re.split(r'[, |\t]+',r[6].strip()))
# Join only via unambiguous stable keys. Never join by a name or case.
by_entrez=defaultdict(set)
for key,r in genes.items():
    for code in r[5]: by_entrez[code].add(key)
groups=defaultdict(lambda:[set(),set()])
skipped=0
for r in rpt('HOM_MouseHumanSequence.rpt',True):
    if r[2] not in ('9606','10090'): continue
    mouse=int(r[2]=='10090')
    code=r[5 if mouse else 6]
    if not code and len(by_entrez[r[4]])==1:
        code=next(iter(by_entrez[r[4]]))
    if code in genes and code.startswith('MGI:' if mouse else 'HGNC:'):
        groups[r[0]][mouse].add(code)
    else: skipped+=1
links=0
multiple=0
for g,(hum,mm) in groups.items():
    if hum and mm:
        links+=1
        multiple+= max(len(hum),len(mm))>1
        for k in hum|mm: genes[k][8].append(g)
assert nh>40000 and len(genes)-nh>70000 and links>16000 and multiple>200
assert 'HGNC:11998' in genes and 'MGI:98834' in genes and set(genes['HGNC:11998'][8]) & set(genes['MGI:98834'][8])
target=out/'identities.tsv.gz'
with target.open('wb') as b,gzip.GzipFile(filename='',fileobj=b,mode='wb',mtime=0,compresslevel=7) as f:
    for k,r in sorted(genes.items()):
        cols=[k,*r[:3]]+['|'.join(dict.fromkeys(v for v in x if v)) for x in r[3:]]
        if any(re.search(r'[\t\n\r]',t) for t in cols): raise ValueError(k)
        f.write(('\t'.join(cols)+'\n').encode())
meta.update(human=nh,mouse=len(genes)-nh,groups=links,multiGroups=multiple,unlinkedHomologyRows=skipped,
            sha256=digest(target),snapshot='HGNC '+meta['sources'][0]['date']+' / MGI '+','.join(sorted({s['date'] for s in meta['sources'][1:]})))
(out/'manifest.json').write_text(json.dumps(meta,ensure_ascii=False,indent=2)+'\n')
print({k:v for k,v in meta.items() if k!='sources'})
