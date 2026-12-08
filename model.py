import itertools, json, sys
IND=["Accuracy","Fairness","Procedural","Accountability","Privacy","Workload","Environment"]
# decision -> option -> effects ; gated decisions apply only when AI is used
DEC={
"AI involvement":{"Human only":dict(Accountability=10,Privacy=10,Workload=-15,Environment=5),
  "AI feedback only, no grade":dict(Accountability=5,Privacy=-5,Workload=-5),
  "AI suggests, instructor decides":dict(Fairness=-5,Privacy=-5,Workload=10,Environment=-5),
  "AI grades automatically (low-stakes)":dict(Accuracy=-10,Fairness=-10,Procedural=-5,Accountability=-15,Privacy=-10,Workload=15,Environment=-10)},
"Verification":{"None":dict(Accuracy=-5,Accountability=-10,Workload=5),
  "Random spot-checks":dict(Accuracy=5,Accountability=5,Workload=-5),
  "Every grade checked":dict(Accuracy=10,Accountability=10,Workload=-10),
  "Spot-checks + bias audit with corrective review":dict(Accuracy=5,Fairness=10,Accountability=10,Workload=-10)},
"Transparency":{"No disclosure":dict(Procedural=-10,Accountability=-5,Workload=5),
  "Disclose AI use":dict(Procedural=5,Workload=-5),
  "Full explanation":dict(Procedural=15,Accountability=5,Workload=-10)},
"Appeal":{"No appeal of AI grades":dict(Procedural=-15,Fairness=-5,Workload=5),
  "Limited appeal":dict(Procedural=5,Workload=-5),
  "Open appeal, human review":dict(Procedural=15,Fairness=5,Workload=-10)},
"Rubric":{"General criteria":dict(Accuracy=-5,Fairness=-5,Workload=5),
  "Standardized rubric":dict(Accuracy=5,Fairness=-5),
  "Course rubric + marked examples":dict(Accuracy=10,Fairness=5,Workload=-5)},
"Data route":{"Named work to public AI":dict(Privacy=-20,Workload=5),
  "Licensed service, data agreement":dict(Privacy=5,Workload=-5),
  "Pseudonymized submissions (secure ID mapping)":dict(Privacy=15,Accountability=-5,Workload=-5)},
"Rollout":{"Every course at once":dict(Fairness=-5,Workload=5,Environment=-10),
  "Large-enrolment courses only":dict(Environment=-5),
  "One-term pilot":dict(Fairness=5,Workload=-5,Environment=5)},
}
GATED={"Verification","Transparency","Appeal","Data route","Rollout"}
AIUSE=lambda p: p["AI involvement"]!="Human only"
SUG,AUTO="AI suggests, instructor decides","AI grades automatically (low-stakes)"
X=[ # id, cond(p), effects, basis-placeholder
("IR1","AI involvement × Verification",lambda p:p["AI involvement"]==AUTO and p["Verification"]=="None",dict(Accuracy=-10,Accountability=-10)),
("IR2","AI involvement × Rubric",lambda p:p["AI involvement"] in(SUG,AUTO) and p["Rubric"]=="General criteria",dict(Accuracy=-5,Fairness=-10)),
("IR3a","Transparency × Appeal",lambda p:active("Appeal",p) and p["Transparency"]=="Full explanation" and p["Appeal"]=="Open appeal, human review",dict(Procedural=10)),
("IR3b","Transparency × Appeal",lambda p:active("Appeal",p) and p["Transparency"]=="No disclosure" and p["Appeal"]!="No appeal of AI grades",dict(Procedural=-5)),
("IR4a","Verification × Rollout",lambda p:active("Verification",p) and p["Rollout"]=="Every course at once" and p["Verification"]!="Spot-checks + bias audit with corrective review",dict(Fairness=-5)),
("IR4b","Verification × Rollout",lambda p:active("Verification",p) and p["Rollout"]=="One-term pilot" and p["Verification"]=="Spot-checks + bias audit with corrective review",dict(Fairness=5,Accountability=5)),
("IR5","AI involvement × Rollout",lambda p:p["AI involvement"]==AUTO and p["Rollout"]=="Every course at once",dict(Environment=-5)),
("IR6","AI involvement × Appeal",lambda p:p["AI involvement"]==AUTO and p["Appeal"]=="Open appeal, human review",dict(Accountability=5)),
("IR7","Transparency × Data route",lambda p:AIUSE(p) and p["Transparency"]=="No disclosure" and p["Data route"]=="Named work to public AI",dict(Privacy=-5)),
]
FB="AI feedback only, no grade"
GRADE_ONLY={"Verification","Appeal"}   # no AI grade exists under feedback-only
def active(d,p):
    if d in GATED and not AIUSE(p): return False
    if d in GRADE_ONLY and p["AI involvement"]==FB: return False
    return True
def score(p):
    s={k:50 for k in IND}; fired=[]
    for d,o in p.items():
        if not active(d,p): continue
        for k,v in DEC[d][o].items(): s[k]+=v
    for i,_,c,e in X:
        if c(p):
            fired.append(i)
            for k,v in e.items(): s[k]+=v
    return s,fired
D=list(DEC)
pols=[dict(zip(D,c)) for c in itertools.product(*[list(DEC[d]) for d in D])]
if __name__=="__main__":
    raw=[score(p)[0] for p in pols]
    print("policies",len(pols))
    print("out of range",sum(any(v<0 or v>100 for v in s.values()) for s in raw))
    for k in IND: v=[s[k] for s in raw]; print(f"  {k:15s}{min(v):4d}{max(v):5d}  spread {max(v)-min(v)}")
    for d in DEC:
        for o,e in DEC[d].items():
            if all(v>=0 for v in e.values()): print("FREE:",d,"|",o)
    loc=0; ex=[]
    for d in D:
        for a in DEC[d]:
            for b in DEC[d]:
                if a==b: continue
                for p in pols:
                    if p[d]!=b: continue
                    sb=score(p)[0]; sa=score({**p,d:a})[0]
                    if all(sa[k]>=sb[k] for k in IND) and any(sa[k]>sb[k] for k in IND):
                        loc+=1
                        if len(ex)<8 and (d,a,b) not in [x[:3] for x in ex]: ex.append((d,a,b,{k:sa[k]-sb[k] for k in IND if sa[k]!=sb[k]},p["AI involvement"]))
    print("local dominance cases:",loc)
    for e in ex: print("  ",e)
