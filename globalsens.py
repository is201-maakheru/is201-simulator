import sys,random,copy,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); import domcheck
m=domcheck.load()
P={"High-automation":["AI grades automatically (low-stakes)","None","No disclosure","No appeal of AI grades","General criteria","Named work to public AI","Every course at once"],
"Assisted-review":["AI suggests, instructor decides","Spot-checks + bias audit with corrective review","Disclose AI use","Limited appeal","Standardized rubric","Licensed service, data agreement","Large-enrolment courses only"],
"Feedback-only pilot":["AI feedback only, no grade","Every grade checked","Full explanation","Open appeal, human review","Course rubric + marked examples","Pseudonymized submissions (secure ID mapping)","One-term pilot"],
"Human-grading":["Human only","None","No disclosure","No appeal of AI grades","Course rubric + marked examples","Licensed service, data agreement","One-term pilot"]}
P={k:dict(zip(m.D,v)) for k,v in P.items()}
def claims():
    s={k:m.score(p)[0] for k,p in P.items()}
    return {"High-automation configuration has the highest staff-workload score (lowest burden)":s["High-automation"]["Workload"]>max(s[k]["Workload"] for k in s if k!="High-automation"),
            "High-automation configuration has the lowest governance accountability":s["High-automation"]["Accountability"]<min(s[k]["Accountability"] for k in s if k!="High-automation"),
            "High-automation configuration has the lowest privacy and data protection":s["High-automation"]["Privacy"]<min(s[k]["Privacy"] for k in s if k!="High-automation"),
            "Feedback-only pilot configuration has the highest fairness to diverse writers":s["Feedback-only pilot"]["Fairness"]>max(s[k]["Fairness"] for k in s if k!="Feedback-only pilot"),
            "Assisted-review has a better staff-workload score than Human-grading":s["Assisted-review"]["Workload"]>s["Human-grading"]["Workload"]}
items=[e for d in m.DEC for e in m.DEC[d].values()]+[x[3] for x in m.X]
orig=copy.deepcopy(items)
def reset():
    for e,o in zip(items,orig): e.clear(); e.update(o)
print("base",claims())
# 1. all weights on one indicator shifted together
for k in m.IND:
    for dv in (-5,5):
        for e in items:
            if e.get(k): e[k]+=dv if e[k]>0 else -dv   # strengthen/weaken magnitudes of that indicator
        c=claims(); reset()
        print(f"all {k} magnitudes {dv:+d}:",[n for n,v in c.items() if not v] or "all hold")
# 2. multilingual-bias literature wrong: remove fairness penalties from AI grading and IR2
A=m.DEC["AI involvement"]; A["AI grades automatically (low-stakes)"]["Fairness"]=0; A["AI suggests, instructor decides"]["Fairness"]=0
for x in m.X:
    if x[0]=="IR2": x[3]["Fairness"]=0
print("removed: AI grades automatically Fairness -10, AI suggests Fairness -5, IR2 Fairness -10")
c=claims(); reset(); print("no AI fairness penalties:",[n for n,v in c.items() if not v] or "all hold")
# 3. Monte Carlo: every nonzero weight jittered by -5/0/+5 at once
random.seed(1); N=2000; fails={n:0 for n in claims()}
nz=[(e,k) for e in items for k in list(e) if e[k]]
print("non-zero values",len(nz))
for _ in range(N):
    for e,k in nz: e[k]+=random.choice((-5,0,5))
    for n,v in claims().items(): fails[n]+= (not v)
    reset()
print("random +-5 on all",len(nz),"weights,",N,"runs; % of runs where claim fails:",{n:round(100*f/N,1) for n,f in fails.items()})
