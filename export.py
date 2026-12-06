import csv, importlib.util, io, contextlib, json, os
HERE=os.path.dirname(os.path.abspath(__file__))
SITE = os.path.join(HERE, 'site') if os.path.isdir(os.path.join(HERE, 'site')) else HERE  # flat repository: scripts sit beside the pages
sp=importlib.util.spec_from_file_location('m',os.path.join(HERE,'model.py')); m=importlib.util.module_from_spec(sp)
with contextlib.redirect_stdout(io.StringIO()): sp.loader.exec_module(m)
LBL=["Grading accuracy","Fairness to diverse writers","Procedural fairness","Governance accountability","Privacy and data protection","Staff workload and administrative burden","Environmental sustainability (proportionality of AI use)"]
ab=dict(zip(m.IND,["Acc","Fair","Proc","Acct","Priv","Work","Env"]))
def APPLIES(d):
    if d in m.GRADE_ONLY: return "AI suggests or AI grades (not Human only or feedback-only)"
    if d in m.GATED: return "Any AI use (not Human only)"
    return "Always"
def eff(e): return "; ".join(f"{ab[k]} {'+' if v>0 else '−'}{abs(v)}" for k,v in e.items() if v)
# Rule text comes from the same generated file the website uses, so the CSVs cannot drift from the cards.
_js=open(os.path.join(SITE,'data.js'),encoding='utf-8').read()
DATA=json.loads(_js[_js.index('=')+1:].rstrip().rstrip(';'))
META={o['name']:o for d in DATA['decisions'] for o in d['options']}
XMETA={x['id']:x for x in DATA['interactions']}
COLS=["Evidence tag","BECAUSE","Evidence","How the weight was set","Course concepts","Assumption"]
row=lambda r:[r.get('tag',''),r.get('because',''),r.get('evidence',''),r.get('weight',''),r.get('concepts',''),r.get('assumption','')]
with open(os.path.join(HERE,'WGG_draft_rules.csv'),'w',newline='',encoding='utf-8-sig') as f:
    c=csv.writer(f); c.writerow(["Decision","Option","Applies when",*LBL,*COLS])
    for d,os_ in m.DEC.items():
        for o,e in os_.items():
            c.writerow([d,o,APPLIES(d),*[e.get(k,0) for k in m.IND],*row(META[o])])
with open(os.path.join(HERE,'WGG_draft_interactions.csv'),'w',newline='',encoding='utf-8-sig') as f:
    c=csv.writer(f); c.writerow(["ID","Pair","IF",*LBL,*COLS])
    for i,pair,_,e in m.X: c.writerow([i,pair,XMETA[i].get('if',''),*[e.get(k,0) for k in m.IND],*row(XMETA[i])])
P={"High-automation configuration":dict(zip(m.D,["AI grades automatically (low-stakes)","None","No disclosure","No appeal of AI grades","General criteria","Named work to public AI","Every course at once"])),
"Assisted-review configuration":dict(zip(m.D,["AI suggests, instructor decides","Spot-checks + bias audit with corrective review","Disclose AI use","Limited appeal","Standardized rubric","Licensed service, data agreement","Large-enrolment courses only"])),
"Feedback-only pilot configuration":dict(zip(m.D,["AI feedback only, no grade","Every grade checked","Full explanation","Open appeal, human review","Course rubric + marked examples","Pseudonymized submissions (secure ID mapping)","One-term pilot"])),
"Human-grading configuration":dict(zip(m.D,["Human only","None","No disclosure","No appeal of AI grades","Course rubric + marked examples","Licensed service, data agreement","One-term pilot"]))}
out={}
for n,p in P.items():
    s,f=m.score(p); shown={d:(p[d] if m.active(d,p) else "n/a") for d in m.D}
    out[n]=dict(policy=shown,scores=s,fired=f); print(f"{n:26s}",[s[k] for k in m.IND],"min",min(s.values()),f,[d for d in m.D if shown[d]=="n/a"])
json.dump(out,open(os.path.join(HERE,"presets.json"),"w"),indent=1)
# full test log of distinct meaningful policies
NA="n/a"; seen={}
for p in m.pols:
    q={d:(p[d] if m.active(d,p) else NA) for d in m.D}; k=tuple(q[d] for d in m.D)
    if k not in seen: seen[k]=m.score(p)
with open(os.path.join(HERE,f"WGG_draft_test_log_{len(seen)}.csv"),"w",newline="",encoding="utf-8-sig") as f:
    c=csv.writer(f); c.writerow(["#",*m.D,*LBL,"Interactions fired","All in 0-100"])
    for i,(k,(s,fi)) in enumerate(seen.items(),1):
        c.writerow([i,*k,*[s[x] for x in m.IND],"; ".join(fi) if fi else "none","yes" if all(0<=v<=100 for v in s.values()) else "NO"])
print("log rows",len(seen))
