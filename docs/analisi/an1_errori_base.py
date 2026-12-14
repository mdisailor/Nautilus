import json,glob,os,collections,statistics as st
base='/tmp/arch/nautilus-archivio-main/predict_archive/'
H=[1,3,6,9,12]
rows=[]
for f in glob.glob(base+'*.jsonl'):
    z=os.path.basename(f)[:-6]
    for l in open(f):
        try: r=json.loads(l)
        except: continue
        r['_z']=z; rows.append(r)
def mae(v): return sum(abs(x) for x in v)/len(v) if v else float('nan')
def bias(v): return sum(v)/len(v) if v else float('nan')
def pairs(rows,h):
    out=[]
    for r in rows:
        a=r.get('actual_%dh'%h); fc=r.get('forecast_h%d'%h); raw=r.get('forecast_h%d_raw'%h); cw=r.get('current_wind')
        if a is None or fc is None or raw is None or cw is None: continue
        out.append((a,fc,raw,cw,r))
    return out
print('== TUTTE le zone (esclusa Livorno dal 6/11) ==')
sel=[r for r in rows if not (r['_z']=='livorno' and r['generated_at']>='2026-11-06')]
print('h   n   MAE_nostra  MAE_modello  MAE_persist   bias_nostra bias_modello   (kn)')
for h in H:
    P=pairs(sel,h)
    print(h,len(P),'%.2f  %.2f  %.2f   %+.2f %+.2f'%(mae([p[1]-p[0] for p in P]),mae([p[2]-p[0] for p in P]),mae([p[3]-p[0] for p in P]),bias([p[1]-p[0] for p in P]),bias([p[2]-p[0] for p in P])))
print('\n== per mese, h3 e h6 ==')
for h in (3,6):
    bym=collections.defaultdict(list)
    for p in pairs(sel,h): bym[p[4]['generated_at'][:7]].append(p)
    for m in sorted(bym): 
        P=bym[m]; print('h%d'%h,m,len(P),'nostra %.2f modello %.2f persist %.2f'%(mae([p[1]-p[0] for p in P]),mae([p[2]-p[0] for p in P]),mae([p[3]-p[0] for p in P])))
print('\n== per zona h3 / h6: MAE nostra, modello, persistenza ==')
byz=collections.defaultdict(list)
for r in sel: byz[r['_z']].append(r)
for z in sorted(byz):
    s=''
    for h in (3,6):
        P=pairs(byz[z],h)
        if P: s+=' h%d n=%d nostra %.2f mod %.2f pers %.2f |'%(h,len(P),mae([p[1]-p[0] for p in P]),mae([p[2]-p[0] for p in P]),mae([p[3]-p[0] for p in P]))
    print('%-16s'%z,s)
print('\n== per fascia di vento REALE (h3, h6) ==')
for h in (3,6):
    bands=[(0,5),(5,8),(8,12),(12,18),(18,99)]
    for lo,hi in bands:
        P=[p for p in pairs(sel,h) if lo<=p[0]<hi]
        if P: print('h%d reale %2d-%2d n=%4d nostra %.2f (bias %+.2f) modello %.2f (bias %+.2f) persist %.2f'%(h,lo,hi,len(P),mae([p[1]-p[0] for p in P]),bias([p[1]-p[0] for p in P]),mae([p[2]-p[0] for p in P]),bias([p[2]-p[0] for p in P]),mae([p[3]-p[0] for p in P])))
print('\nvento reale medio:', bias([p[0] for p in pairs(sel,3)]))
