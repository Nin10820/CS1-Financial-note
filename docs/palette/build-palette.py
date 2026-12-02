# Builds the Financial Note scales: run `python3 docs/palette/build-palette.py`, writes scales.json next to it.
import math, json, sys
import os; HERE=os.path.dirname(os.path.abspath(__file__)); exec(open(os.path.join(HERE,'tailwind-reference.py')).read())
TW=dict(NEU+COL)
MAIN=[50,100,200,300,400,500,600,700,800,900,950]
HALF=[150,250,350,450,550]
# Group, name, Tailwind family whose curve we follow, anchors {step: hex} = colours the app uses today.
FAM=[
 ('Brand','brand','lime',{50:'f2faeb',100:'e2f4d3',200:'c8e9ad',300:'a4da7c',400:'83c853',500:'5fa82f',600:'4c8a26',700:'3b6922',800:'2c481f',900:'14270c'}),
 ('Brand','peach','orange',{50:'fcf6f0',100:'f8eadc',300:'e5b28c',400:'e5875f',500:'c85a34',700:'8a5636',900:'3d2618',950:'2a1b12'}),
 ('Base','neutral','gray',{50:'f8fafc',100:'eef2f6',200:'e3e8ef',300:'cdd5df',400:'9aa4b2',500:'697586',600:'4b5565',700:'364152',800:'202939',900:'121926',950:'0d121c'}),
 ('Status','success','emerald',{400:'47cd89',600:'079455'}),
 ('Status','error','red',{100:'fee4e2',400:'f97066',500:'f04438',600:'d92d20',700:'b42318',950:'3f1512'}),
 ('Status','warning','amber',{50:'fffaeb',100:'fef0c7',200:'fedf89',400:'fdb022',500:'f79009',700:'b54708',900:'5c4210',950:'2b2006'}),
 ('Status','info','blue',{50:'eff8ff',100:'d1e9ff',400:'53b1fd',500:'2e90fa',600:'1570ef',950:'0f2a4d'}),
 ('Data','sky','sky',{100:'dff2ff',200:'bde7fa',400:'4fb8f0',500:'0ba5ec',600:'0085ca'}),
 ('Data','indigo','indigo',{100:'e0eaff',200:'c7d7fe',400:'8b91f5',500:'6172f3'}),
 ('Data','violet','violet',{50:'efeafd',400:'9b7bf0',500:'7a5af8',700:'6927da',800:'4a1fb8',950:'2a1f4d'}),
 ('Data','pink','pink',{50:'fdf2fa',100:'fce7f6',400:'f670c7',500:'ee46bc',600:'dd2590',700:'c11574',950:'4a1036'}),
 ('Data','orange','orange',{100:'ffe6d5',400:'ff8a5c',600:'e5562a',700:'c4320a',950:'4a1e0a'}),
 ('Data','yellow','yellow',{100:'fff3c4',400:'fac515',500:'eaaa08',600:'e0a100'}),
 ('Data','teal','teal',{100:'ccfbef',400:'2ed3b7',500:'15b79e',600:'0e9384',700:'107569'}),
]
def s2l(c): return c/12.92 if c<=0.04045 else ((c+0.055)/1.055)**2.4
def l2s(c): return 12.92*c if c<=0.0031308 else 1.055*c**(1/2.4)-0.055
def hex2oklch(h):
    r,g,b=[s2l(int(h[i:i+2],16)/255) for i in (0,2,4)]
    l=(0.4122214708*r+0.5363325363*g+0.0514459929*b)**(1/3); m=(0.2119034982*r+0.6806995451*g+0.1073969566*b)**(1/3); s=(0.0883024619*r+0.2817188376*g+0.6299787005*b)**(1/3)
    L=0.2104542553*l+0.7936177850*m-0.0040720468*s; a=1.9779984951*l-2.4285922050*m+0.4505937099*s; bb=0.0259040371*l+0.7827717662*m-0.8086757660*s
    return L, math.hypot(a,bb), math.degrees(math.atan2(bb,a))%360
def oklch2rgb(L,C,H):
    a=C*math.cos(math.radians(H)); b=C*math.sin(math.radians(H))
    l=(L+0.3963377774*a+0.2158037573*b)**3; m=(L-0.1055613458*a-0.0638541728*b)**3; s=(L-0.0894841775*a-1.2914855480*b)**3
    return (4.0767416621*l-3.3077115913*m+0.2309699292*s, -1.2684380046*l+2.6097574011*m-0.3413193965*s, -0.0041960863*l-0.7034186147*m+1.7076147010*s)
def tohex(L,C,H):
    lo,hi=0,C
    for _ in range(30):  # keep hue and lightness, lower chroma until it fits sRGB
        rgb=oklch2rgb(L,hi,H)
        if all(-1e-6<=x<=1+1e-6 for x in rgb): break
        mid=(lo+hi)/2; rgb=oklch2rgb(L,mid,H)
        if all(-1e-6<=x<=1+1e-6 for x in rgb): lo=mid
        else: hi=mid
    else: rgb=oklch2rgb(L,lo,H)
    return ''.join(f'{round(max(0,min(1,l2s(max(0,x))))*255):02x}' for x in rgb)
def lerp(a,b,t): return a+(b-a)*t
def hlerp(a,b,t):
    d=((b-a+180)%360)-180; return (a+d*t)%360
def build(ref, anchors):
    R={s:hex2oklch(h) for s,h in zip(STEPS,TW[ref]) if s in MAIN}
    A={s:hex2oklch(h) for s,h in anchors.items()}
    ks=sorted(A); out={}
    for s in MAIN:
        if s in A: out[s]=('anchor',anchors[s]); continue
        lo=[k for k in ks if k<s]; hi=[k for k in ks if k>s]
        Lr,Cr,Hr=R[s]
        def ratio(k): return A[k][1]/max(R[k][1],1e-4)
        def dh(k): return ((A[k][2]-R[k][2]+180)%360)-180
        if lo and hi:
            a,b=lo[-1],hi[0]
            t=(R[a][0]-Lr)/(R[a][0]-R[b][0])
            L=lerp(A[a][0],A[b][0],t); cr=lerp(ratio(a),ratio(b),t); d=lerp(dh(a),dh(b),t)
        elif hi:  # lighter than every anchor: fade toward white like the reference
            b=hi[0]; L=A[b][0]+(1-A[b][0])*(Lr-R[b][0])/(1-R[b][0]); cr=ratio(b); d=dh(b)
        else:     # darker than every anchor
            a=lo[-1]; L=A[a][0]*Lr/R[a][0]; cr=ratio(a); d=dh(a)
        C=Cr*cr if R[s][1]>0.01 else lerp(A[ks[0]][1],A[ks[-1]][1],0.5)
        out[s]=('made',tohex(L,C,(Hr+d)%360))
    full={}
    for i,s in enumerate(MAIN):
        full[s]=out[s]
        if i+1<len(MAIN) and MAIN[i]+50 in HALF:
            p=hex2oklch(out[s][1]); q=hex2oklch(out[MAIN[i+1]][1])
            full[MAIN[i]+50]=('half',tohex((p[0]+q[0])/2,(p[1]+q[1])/2,hlerp(p[2],q[2],0.5)))
    return {s:full[s] for s in STEPS}
res={}
for g,n,ref,anc in FAM:
    res[n]=(g,ref,build(ref,anc))
json.dump({n:{'group':g,'ref':ref,'steps':{str(s):v for s,v in st.items()}} for n,(g,ref,st) in res.items()},open(os.path.join(HERE,'scales.json'),'w'),indent=1)
# monotonic check
for n,(g,ref,st) in res.items():
    Ls=[hex2oklch(v[1])[0] for s,v in st.items()]
    bad=[STEPS[i+1] for i in range(len(Ls)-1) if Ls[i+1]>=Ls[i]]
    print(f'{n:8} anchors={sum(1 for v in st.values() if v[0]=="anchor"):2}  not-darker-at={bad}')
