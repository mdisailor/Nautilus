import pickle,numpy as np,pandas as pd
from sklearn.ensemble import HistGradientBoostingRegressor as GB
df=pickle.load(open('/tmp/df.pkl','rb'))
H=[1,3,6,9,12]
df['dirsin']=np.sin(np.radians(df.dir.fillna(0))); df['dircos']=np.cos(np.radians(df.dir.fillna(0)))
df['ifs']=df.ifs.fillna(df.cur)
df['slotm']=(df.slot=='morning').astype(int)
df['hour']=pd.to_datetime(df.t).dt.hour
zones=sorted(df.z.unique()); df['zi']=df.z.map({z:i for i,z in enumerate(zones)})
def lin(tr,te,cur=True,lam=20):
    out=te.raw.values.copy().astype(float)
    for z in te.z.unique():
        t=tr[tr.z==z]; m=(te.z==z).values
        if len(t)<20: continue
        cols=['raw','cur'] if cur else ['raw']
        X=np.c_[np.ones(len(t)),t[cols].values]; P=np.diag([0]+[lam]*len(cols)); pr=np.array([0,1.0]+([0] if cur else []))
        b=np.linalg.solve(X.T@X+P,X.T@t.a.values+lam*pr*np.r_[0,np.ones(len(cols))]*1) if False else np.linalg.solve(X.T@X+P,X.T@t.a.values+np.r_[0,lam*pr[1:]])
        out[m]=np.c_[np.ones(m.sum()),te[m][cols].values]@b
    return out
FEAT=['raw','cur','ifs','dirsin','dircos','slotm','hour','zi']
def gbm(tr,te):
    g=GB(max_iter=150,learning_rate=0.06,max_depth=4,min_samples_leaf=40,categorical_features=[FEAT.index('zi')],random_state=0)
    g.fit(tr[FEAT].values,tr.a.values-tr.raw.values); return te.raw.values+g.predict(te[FEAT].values)
test_days=sorted(d for d in df.day.unique() if d>='2026-10-01')
def walk(h,f):
    d=df[df.h==h]; P=[];rows=[]
    for dd in test_days:
        te=d[d.day==dd]
        if len(te)==0: continue
        tr=d[d.day<dd]; P.append(f(tr,te)); rows.append(te)
    t=pd.concat(rows); t['p']=np.concatenate(P); return t
for h in (3,6):
    print('===== orizzonte +%d h, solo passato, dal 1/10 ====='%h)
    R={}
    R['ours']=walk(h,lambda tr,te: te.ours.values)
    R['lin']=walk(h,lambda tr,te: lin(tr,te,cur=False))
    R['lin+adesso']=walk(h,lambda tr,te: lin(tr,te,cur=True))
    R['gbm']=walk(h,gbm)
    base=R['ours']
    print('MAE totale:',{k:round(np.abs(v.a-v.p).mean() if k!='ours' else np.abs(v.a-v.ours).mean(),2) for k,v in R.items()})
    def err(k,v): return (v.ours-v.a) if k=='ours' else (v.p-v.a)
    print('--- per fascia del vento REALE: MAE (bias)')
    for lo,hi in [(0,5),(5,8),(8,12),(12,18),(18,99)]:
        s='%2d-%2d n=%4d '%(lo,hi,((base.a>=lo)&(base.a<hi)).sum())
        for k,v in R.items():
            m=(v.a>=lo)&(v.a<hi); e=err(k,v[m]); s+=' %s %.2f(%+.1f)'%(k,np.abs(e).mean(),e.mean())
        print(s)
    print('--- per fascia del vento PREVISTO dal modello (grezzo): MAE (bias)')
    for lo,hi in [(0,5),(5,8),(8,12),(12,18),(18,99)]:
        s='%2d-%2d n=%4d '%(lo,hi,((base.raw>=lo)&(base.raw<hi)).sum())
        for k,v in R.items():
            m=(v.raw>=lo)&(v.raw<hi); e=err(k,v[m]); s+=' %s %.2f(%+.1f)'%(k,np.abs(e).mean(),e.mean())
        print(s)
    # eventi forti: reale >=15
    print('--- eventi con vento reale >=15 kn: previsto medio / reale medio')
    for k,v in R.items():
        m=v.a>=15; print(' ',k,'n=%d'%m.sum(),'previsto %.1f reale %.1f'%((v[m].ours if k=='ours' else v[m].p).mean(),v[m].a.mean()))
