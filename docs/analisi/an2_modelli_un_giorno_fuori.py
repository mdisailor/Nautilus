import json,glob,os,collections
import numpy as np, pandas as pd
base='/tmp/arch/nautilus-archivio-main/predict_archive/'
H=[1,3,6,9,12]
recs=[]
for f in glob.glob(base+'*.jsonl'):
    z=os.path.basename(f)[:-6]
    for l in open(f):
        try: r=json.loads(l)
        except: continue
        if r.get('source')!='predict': continue
        for h in H:
            a=r.get('actual_%dh'%h); fc=r.get('forecast_h%d'%h); raw=r.get('forecast_h%d_raw'%h); cw=r.get('current_wind')
            if None in (a,fc,raw,cw): continue
            recs.append(dict(z=z,h=h,t=r['generated_at'],day=r['generated_at'][:10],a=a,ours=fc,raw=float(raw),cur=cw,ifs=r.get('current_ifs_wind'),slot=r.get('slot'),dir=r.get('current_wind_dir')))
df=pd.DataFrame(recs)
df=df[~((df.z=='livorno')&(df.t>='2026-11-06'))].reset_index(drop=True)
print(len(df),'righe;',df.day.nunique(),'giorni;',df.z.nunique(),'zone')
def lodo(df,h,fit_pred):
    d=df[df.h==h]; days=sorted(d.day.unique()); out=np.full(len(d),np.nan); idx=np.arange(len(d))
    # gruppi di giorni (blocchi da 1 giorno)
    for dd in days:
        te=(d.day==dd).values; tr=~te
        out[te]=fit_pred(d[tr],d[te])
    return d.a.values,out
def m_raw(tr,te): return te.raw.values
def m_ours(tr,te): return te.ours.values
def m_persist(tr,te): return te.cur.values
def m_zbias(tr,te):
    b=(tr.a-tr.raw).groupby(tr.z).mean(); return te.raw.values+te.z.map(b).fillna(0).values
def m_zlin(tr,te,lam=20):
    out=np.zeros(len(te))
    for z in te.z.unique():
        t=tr[tr.z==z]; m=(te.z==z).values
        if len(t)<15: out[m]=te[m].raw.values; continue
        X=np.c_[np.ones(len(t)),t.raw.values]; y=t.a.values
        # ridge verso pendenza 1
        P=np.diag([0,lam]); beta=np.linalg.solve(X.T@X+P,X.T@y+np.array([0,lam*1.0]))
        out[m]=beta[0]+beta[1]*te[m].raw.values
    return out
def m_zlin_cur(tr,te,lam=20):
    out=np.zeros(len(te))
    for z in te.z.unique():
        t=tr[tr.z==z]; m=(te.z==z).values
        if len(t)<20: out[m]=te[m].raw.values; continue
        X=np.c_[np.ones(len(t)),t.raw.values,t.cur.values]; y=t.a.values
        P=np.diag([0,lam,lam]); beta=np.linalg.solve(X.T@X+P,X.T@y+np.array([0,lam*1.0,0]))
        out[m]=beta[0]+beta[1]*te[m].raw.values+beta[2]*te[m].cur.values
    return out
def m_glob_cur(tr,te):  # pendenze globali, intercetta per zona
    zb={}
    X=np.c_[tr.raw.values,tr.cur.values]; zi=pd.get_dummies(tr.z).astype(float)
    Xf=np.c_[X,zi.values]; beta=np.linalg.lstsq(Xf.T@Xf+np.diag([0,0]+[0]*zi.shape[1])+1e-6*np.eye(Xf.shape[1]),Xf.T@tr.a.values,rcond=None)[0]
    zc=pd.get_dummies(te.z).astype(float).reindex(columns=zi.columns,fill_value=0)
    return np.c_[te.raw.values,te.cur.values,zc.values]@beta
def m_blend(tr,te):
    # miscela fissa tra modello corretto per zona e persistenza, peso scelto sul training
    best=None
    zb=(tr.a-tr.raw).groupby(tr.z).mean(); p_tr=tr.raw.values+tr.z.map(zb).fillna(0).values
    for w in np.linspace(0,1,11):
        e=np.abs(w*tr.cur.values+(1-w)*p_tr-tr.a.values).mean()
        if best is None or e<best[0]: best=(e,w)
    w=best[1]; return w*te.cur.values+(1-w)*(te.raw.values+te.z.map(zb).fillna(0).values)
models=[('modello grezzo',m_raw),('nostra attuale',m_ours),('persistenza',m_persist),('grezzo + scarto di zona',m_zbias),('retta per zona',m_zlin),('retta per zona + vento adesso',m_zlin_cur),('pendenze comuni + zona + adesso',m_glob_cur),('miscela scarto di zona e adesso',m_blend)]
print('MAE in nodi, prova un giorno fuori (stesse righe per tutti)')
print('%-34s'%'metodo',*['h%-5d'%h for h in H])
res={}
for name,f in models:
    row=[]
    for h in H:
        a,p=lodo(df,h,f); row.append(np.abs(a-p).mean()); res[(name,h)]=(a,p)
    print('%-34s'%name,*['%.2f  '%x for x in row])
import pickle; pickle.dump(df,open('/tmp/df.pkl','wb'))
