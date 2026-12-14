import pickle,numpy as np,pandas as pd
exec(open('/tmp/an2.py').read().split("models=[")[0].split("df=pd.DataFrame(recs)")[0].split("recs=[]")[0])  # solo import
df=pickle.load(open('/tmp/df.pkl','rb'))
H=[1,3,6,9,12]
def m_raw(tr,te): return te.raw.values
def m_ours(tr,te): return te.ours.values
def m_zlin(tr,te,lam=20):
    out=te.raw.values.copy().astype(float)
    for z in te.z.unique():
        t=tr[tr.z==z]; m=(te.z==z).values
        if len(t)<15: continue
        X=np.c_[np.ones(len(t)),t.raw.values]; y=t.a.values; P=np.diag([0,lam])
        b=np.linalg.solve(X.T@X+P,X.T@y+np.array([0,lam*1.0])); out[m]=b[0]+b[1]*te[m].raw.values
    return out
def m_zlin_cur(tr,te,lam=20):
    out=te.raw.values.copy().astype(float)
    for z in te.z.unique():
        t=tr[tr.z==z]; m=(te.z==z).values
        if len(t)<20: continue
        X=np.c_[np.ones(len(t)),t.raw.values,t.cur.values]; y=t.a.values; P=np.diag([0,lam,lam])
        b=np.linalg.solve(X.T@X+P,X.T@y+np.array([0,lam*1.0,0])); out[m]=b[0]+b[1]*te[m].raw.values+b[2]*te[m].cur.values
    return out
# 1) blocchi di 7 giorni fuori
df['wk']=pd.to_datetime(df.day).dt.isocalendar().week.astype(int)+100*pd.to_datetime(df.day).dt.year
def blocked(h,f,key='wk'):
    d=df[df.h==h]; out=np.zeros(len(d))
    for k in d[key].unique():
        te=(d[key]==k).values; out[te]=f(d[~te],d[te])
    return np.abs(d.a.values-out).mean()
print('== una SETTIMANA fuori (blocchi da 7 giorni) ==')
for name,f in [('modello grezzo',m_raw),('nostra attuale',m_ours),('retta per zona',m_zlin),('retta per zona + adesso',m_zlin_cur)]:
    print('%-28s'%name,*['%.2f'%blocked(h,f) for h in H])
# 2) walk-forward: addestro solo sul passato, provo dal 1 ottobre
print('\n== SOLO PASSATO: addestro su tutto cio che precede, provo ogni giorno dal 1/10 ==')
test_days=sorted(d for d in df.day.unique() if d>='2026-10-01')
for name,f in [('modello grezzo',m_raw),('nostra attuale',m_ours),('retta per zona',m_zlin),('retta per zona + adesso',m_zlin_cur)]:
    row=[]
    for h in H:
        d=df[df.h==h]; errs=[]
        for dd in test_days:
            te=d[d.day==dd]
            if len(te)==0: continue
            tr=d[d.day<dd]
            p=f(tr,te); errs+=list(np.abs(te.a.values-p))
        row.append(np.mean(errs))
    print('%-28s'%name,*['%.2f'%x for x in row])
# 3) pendenze: cosa impara
d=df[df.h==3]; sl=[]
for z in sorted(d.z.unique()):
    t=d[d.z==z]; X=np.c_[np.ones(len(t)),t.raw.values]; b=np.linalg.lstsq(X,t.a.values,rcond=None)[0]; sl.append((z,len(t),b[0],b[1]))
print('\n== h3: reale = a + b*modello, per zona ==')
for z,n,a,b in sl: print('%-16s n=%3d  a=%+.2f  b=%.2f'%(z,n,a,b))
