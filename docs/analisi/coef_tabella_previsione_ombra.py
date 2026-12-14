import json,glob,os,numpy as np,pandas as pd
base='/tmp/arch/nautilus-archivio-main/predict_archive/'
H=[1,3,6,9,12]; rows=[]
for f in glob.glob(base+'*.jsonl'):
    z=os.path.basename(f)[:-6]
    for l in open(f):
        try: r=json.loads(l)
        except: continue
        if r.get('source')!='predict' or z=='livorno': continue
        cw=r.get('current_wind')
        if cw is None: continue
        for h in H:
            a=r.get('actual_%dh'%h); fc=r.get('forecast_h%d'%h); raw=r.get('forecast_h%d_raw'%h)
            if raw is None: raw=fc
            if a is None or raw is None: continue
            rows.append(dict(z=z,h=h,day=r['generated_at'][:10],a=a,raw=float(raw),cur=cw,ours=fc))
df=pd.DataFrame(rows); print(len(df),'righe, zone',df.z.nunique(),'dal',df.day.min(),'al',df.day.max())
LAM=20
def fit(t):
    X=np.c_[np.ones(len(t)),t.raw.values,t.cur.values]; P=np.diag([0,LAM,LAM])
    return np.linalg.solve(X.T@X+P,X.T@t.a.values+np.array([0,LAM*1.0,0]))
def pred(b,te): return b[0]+b[1]*te.raw.values+b[2]*te.cur.values
# verifica 'solo passato' dal 1/10 con lo schema esatto (min 30 campioni, altrimenti non corregge)
days=sorted(d for d in df.day.unique() if d>='2026-10-01'); res={h:[0,0,0,0] for h in H}
for h in H:
    d=df[df.h==h]; eo=[];en=[];er=[]
    for dd in days:
        te=d[d.day==dd]
        if len(te)==0: continue
        tr=d[d.day<dd]
        p=te.raw.values.copy().astype(float)
        for z in te.z.unique():
            t=tr[tr.z==z]; m=(te.z==z).values
            if len(t)>=30: p[m]=pred(fit(t),te[m])
        en+=list(np.abs(te.a.values-p)); eo+=list(np.abs(te.a.values-te.ours.values)); er+=list(np.abs(te.a.values-te.raw.values))
    print('h%-2d solo passato dal 1/10: AI grezza %.2f | nostra attuale %.2f | nuova %.2f  (n=%d)'%(h,np.mean(er),np.mean(eo),np.mean(en),len(en)))
# coefficienti definitivi su tutti i dati
tab={}
for z in sorted(df.z.unique()):
    tab[z]={}
    for h in H:
        t=df[(df.z==z)&(df.h==h)]
        if len(t)<30: continue
        b=fit(t); tab[z]['h%d'%h]=[round(float(b[0]),3),round(float(b[1]),3),round(float(b[2]),3),int(len(t))]
json.dump(tab,open('/tmp/coef.json','w'),separators=(',',':'))
print(len(json.dumps(tab,separators=(',',':'))),'byte'); 
for z in list(tab)[:4]: print(z,tab[z]['h3'] if 'h3' in tab[z] else None)
