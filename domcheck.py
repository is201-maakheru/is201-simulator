import importlib.util, io, contextlib, itertools, sys, os
HERE=os.path.dirname(os.path.abspath(__file__))
def load():
    sp=importlib.util.spec_from_file_location('m',os.path.join(HERE,'model.py')); m=importlib.util.module_from_spec(sp)
    with contextlib.redirect_stdout(io.StringIO()): sp.loader.exec_module(m)
    return m
NA="n/a"
def run(m):
    pol={}
    for p in m.pols:
        q={d:(p[d] if m.active(d,p) else NA) for d in m.D}; pol[tuple(q[d] for d in m.D)]=m.score(p)[0]
    def canon(r): return tuple((r[d] if m.active(d,r) else NA) for d in m.D)
    dom=[]
    for k,s in pol.items():
        q=dict(zip(m.D,k))
        for d in m.D:
            if q[d]==NA: continue
            for o in m.DEC[d]:
                if o==q[d]: continue
                base={x:(q[x] if q[x]!=NA else None) for x in m.D}; base[d]=o
                probe={x:(base[x] or list(m.DEC[x])[0]) for x in m.D}
                newly=[x for x in m.D if base[x] is None and m.active(x,probe)]
                for combo in itertools.product(*[list(m.DEC[x]) for x in newly]):
                    r=dict(probe); r.update(zip(newly,combo)); t=pol[canon(r)]
                    if all(t[i]>=s[i] for i in m.IND) and any(t[i]>s[i] for i in m.IND): dom.append((k,d,o))
    oor=sum(any(v<0 or v>100 for v in s.values()) for s in pol.values())
    return pol,dom,oor
