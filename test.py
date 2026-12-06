# Exact checks over all distinct meaningful policies (inactive decisions collapse to n/a).
# Dominance: every option swap on an active decision; if the swap switches on decisions
# (e.g. moving to an AI option), every completion of the newly active decisions is tested.
import sys, os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); import domcheck
from collections import Counter
m=domcheck.load(); pol,dom,oor=domcheck.run(m)
print("raw settings",len(m.pols),"distinct meaningful policies",len(pol),dict(Counter(k[0] for k in pol)))
print("out of range",oor,"dominating single swaps",len(dom))
print("options with no cost",[(d,o) for d in m.DEC for o,e in m.DEC[d].items() if all(v>=0 for v in e.values())])
for k in m.IND: v=[s[k] for s in pol.values()]; print(f"  {k:15s}{min(v):4d}{max(v):5d}")
