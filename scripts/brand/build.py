import re,os,subprocess,sys,xml.etree.ElementTree as ET
from concurrent.futures import ThreadPoolExecutor
import art,cowrie as cauri
# Régénère assets/brand et components/brand/art.
# Usage : python3 scripts/brand/build.py   (il faut rsvg-convert pour les PNG)
INK="#1A1446";LAG="#14B4C0";SAF="#FFB81C"
def mark(s=96,ink=INK,l=LAG,r=SAF,cls=""):
    return f'''<svg role="img" aria-label="Mizan" width="{s}" height="{s}" viewBox="0 0 96 96"><g class="{cls}"><path d="M10 58h36a18 18 0 0 1-36 0z" style="fill: {l}"></path><path d="M50 58h36a18 18 0 0 1-36 0z" style="fill: {r}"></path><path d="M10 56L28 16L48 56L68 16L86 56" style="fill: none; stroke: {ink}; stroke-width: 9; stroke-linecap: round; stroke-linejoin: round"></path></g></svg>'''
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); A=R+"/assets/brand"; T=R+"/components/brand/art"
for d in ("cowries","objects","logo","app","patterns"): os.makedirs(f"{A}/{d}",exist_ok=True)
os.makedirs(T,exist_ok=True)
def tree(inner,vb):
    r=ET.fromstring(f'<svg viewBox="{vb}">{inner}</svg>')
    for e in r.iter():
        s=e.attrib.pop("style",None); e.attrib.pop("class",None)
        if s:
            for kv in s.split(";"):
                if ":" in kv: k,v=kv.split(":",1); e.attrib[k.strip()]=v.strip()
        for k,v in list(e.attrib.items()): e.attrib[k]=re.sub(r"(\.\d*?)0+(?=\D|$)",lambda m:m[1] if m[1]!="." else "",v) if k in("d","transform","r","x","y","cx","cy","width","height") else v
    return r
def svg(path,inner,vb,w=None,h=None):
    r=tree(inner,vb); x,y,vw,vh=map(float,vb.split()); r.set("xmlns","http://www.w3.org/2000/svg"); r.set("width",f"{w or vw:g}"); r.set("height",f"{h or vh:g}")
    open(path,"w").write(ET.tostring(r,encoding="unicode")+"\n")
def jsx(e,ind=6):
    n={"path":"Path","g":"G","rect":"Rect","circle":"Circle","ellipse":"Ellipse"}[e.tag]; N.add(n)
    at="".join(f' {re.sub("-(.)",lambda m:m[1].upper(),k)}="{v}"' for k,v in e.attrib.items()); p=" "*ind
    return f"{p}<{n}{at} />\n" if not len(e) else f"{p}<{n}{at}>\n"+"".join(jsx(c,ind+2) for c in e)+f"{p}</{n}>\n"
def tsx(name,inner,vb):
    global N; N=set(); b="".join(jsx(c) for c in tree(inner,vb)); x,y,vw,vh=map(float,vb.split())
    open(f"{T}/{name}.tsx","w").write(f'''// Généré par scripts/brand/build.py. Ne pas modifier à la main.
import Svg, {{ {", ".join(sorted(N))} }} from "react-native-svg";
import type {{ ArtProps }} from "./types";

export function {name}({{ size = 96, title }}: ArtProps) {{
  return (
    <Svg
      width={{size}}
      height={{size * {round(vh/vw,4)}}}
      viewBox="{vb}"
      accessible={{!!title}}
      accessibilityLabel={{title}}
      accessibilityElementsHidden={{!title}}
      importantForAccessibility={{title ? "yes" : "no-hide-descendants"}}
    >
{b}    </Svg>
  );
}}
''')
VC="-16 -20 32 40"; VO="-50 -86 100 90"
PN={'cauri': 'Cowrie', 'cauri-dos': 'CowrieBack', 'cauri-mini': 'CowrieMini', 'cauri-vide': 'CowrieEmpty', 'cauri-trait': 'CowrieOutline', 'cauri-nuit': 'CowrieOnInk', 'cauri-budget': 'CowrieBudget', 'cauri-epargne': 'CowrieSavings', 'cauri-credit': 'CowrieCredit', 'cauri-or': 'CowrieGold'}
FN={'cauri': 'cowrie', 'cauri-dos': 'cowrie-back', 'cauri-mini': 'cowrie-mini', 'cauri-vide': 'cowrie-empty', 'cauri-trait': 'cowrie-outline', 'cauri-mono': 'cowrie-mono', 'cauri-mono-blanc': 'cowrie-mono-white', 'cauri-nuit': 'cowrie-on-ink', 'cauri-budget': 'cowrie-budget', 'cauri-epargne': 'cowrie-savings', 'cauri-credit': 'cowrie-credit', 'cauri-or': 'cowrie-gold'}
for k,v in cauri.V.items():
    svg(f"{A}/cowries/{FN[k]}.svg",v,VC,64,80)
    if k in PN: tsx(PN[k],v,VC)
OB={"money":("Money",art.money()),"savings-box":("SavingsBox",art.tirelire(None)),"basket":("Basket",art.panier()),"phone":("Phone",art.phone()),"coin":("Coin",art.coin(0,-40,38)),"note-1000":("Note1000",art.note(0,-40,0,art.NR,92,48)),"note-2000":("Note2000",art.note(0,-40,0,art.NB_,92,48)),"note-5000":("Note5000",art.note(0,-40,0,art.NG,92,48)),"note-10000":("Note10000",art.note(0,-40,0,art.NV,92,48)),"note-empty":("NoteEmpty",art.note(0,-40,0,("#D9D6E4","#8480A0"),92,48))}
for k,(n,v) in OB.items(): vb="-60 -90 120 94" if k=="money" else VO; svg(f"{A}/objects/{k}.svg",v,vb,240 if k=="money" else 200,188 if k=="money" else 180); tsx(n,v,vb)
poids=re.sub(r"<text.*?</text>","",art.poids("")); svg(f"{A}/objects/weight.svg",poids,VO,200,180); tsx("Weight",poids,VO)
# logo
def mk(ink,l,r): return re.search(r"<svg[^>]*>(.*)</svg>",mark(96,ink,l,r),re.S).group(1)
W="#FFFFFF";I=INK;L=LAG;S=SAF
MB=re.search(r'viewBox="([^"]+)"',mark()).group(1)
for n,a in {"mark":(I,L,S),"mark-on-ink":(W,L,S),"mark-on-saffron":(I,L,W),"mark-mono-ink":(I,I,I),"mark-mono-white":(W,W,W)}.items(): svg(f"{A}/logo/{n}.svg",mk(*a),MB,192,192)
tsx("Mark",mk(I,L,S),MB); tsx("MarkOnInk",mk(W,L,S),MB); tsx("MarkOnSaffron",mk(I,L,W),MB)
import json
WD=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),"word.json")))
def word(c,x,y,k): return f'<path d="{WD["d"]}" fill="{c}" transform="translate({x} {y}) scale({k})"/>'
hh=.62*0.5*100
for n,(ink,l,r) in {"ink":(I,L,S),"white":(W,L,S)}.items():
    svg(f"{A}/logo/wordmark-{n}.svg",word(ink,0,0,1),f"0 -80 {WD['w']:.0f} 90")
    svg(f"{A}/logo/horizontal-{n}.svg",mk(ink,l,r)+word(ink,112,72,.92),f"0 0 {112+WD['w']*.92+6:.0f} 96",None,None)
    svg(f"{A}/logo/vertical-{n}.svg",f'<g transform="translate({WD["w"]*.7/2-48+8:.1f} 0)">{mk(ink,l,r)}</g>'+word(ink,8,142,.7),f"0 0 {WD['w']*.7+16:.0f} 160")
tsx("Wordmark",word(I,0,0,1),f"0 -80 {WD['w']:.0f} 90"); tsx("WordmarkOnInk",word(W,0,0,1),f"0 -80 {WD['w']:.0f} 90")
# motif : tuile raccordable et frise
def at(x,y,r,k,b): return f'<g transform="translate({x} {y}) rotate({r}) scale({k})">{b}</g>'
for n,(bg,c) in {"ink":(I,"#2E2768"),"saffron":(S,"#F2A500"),"lagoon":(L,"#0FA3AF")}.items():
    svg(f"{A}/patterns/scatter-{n}.svg",f'<rect x="0" y="0" width="240" height="240" fill="{bg}"/>'+"".join(at(x,y,r,1.3,cauri.mono(c)) for x,y,r in [(50,46,-18),(170,60,24),(110,130,8),(40,196,30),(196,186,-22)]),"0 0 240 240")
svg(f"{A}/patterns/frieze.svg","".join(at(20+i*40,24,90 if i%2 else 0,.9,cauri.mini()) for i in range(8)),"0 0 320 48")
# icônes d'app : le symbole a été dessiné dans MB
x,y,vw,vh=map(float,MB.split())
def icon(name,size,k,a,bg=None):
    s=size*k/vw; svg(f"{A}/app/{name}.svg",(f'<rect x="0" y="0" width="{size}" height="{size}" fill="{bg}"/>' if bg else "")+f'<g transform="translate({size/2-s*(x+vw/2):.2f} {size/2-s*(y+vh/2):.2f}) scale({s:.4f})">{mk(*a)}</g>',f"0 0 {size} {size}")
icon("icon",1024,.66,(W,L,S),I); icon("android-foreground",1024,.44,(W,L,S)); icon("android-monochrome",1024,.44,(W,W,W)); icon("splash-icon",1024,.7,(I,L,W)); icon("notification",96,.92,(W,W,W)); icon("favicon",48,.86,(W,L,S),I)
svg(f"{A}/app/android-background.svg",f'<rect x="0" y="0" width="1024" height="1024" fill="{I}"/>',"0 0 1024 1024")
jobs=[(f"{A}/app/{n}.svg",f"{A}/app/{n}.png",w) for n,w in [("icon",1024),("android-foreground",1024),("android-background",1024),("android-monochrome",1024),("splash-icon",1024),("notification",96),("favicon",48)]]
with ThreadPoolExecutor(4) as ex: list(ex.map(lambda j: subprocess.run(["rsvg-convert","-w",str(j[2]),j[0],"-o",j[1]],check=True),jobs))
open(f"{T}/cowriePath.ts","w").write(f'// Généré par scripts/brand/build.py. Ne pas modifier à la main.\n/** Cauri d\'une seule couleur, fente évidée. Repère : -16 -20 32 40. */\nexport const cowriePath =\n  "{cauri.OUTL}{cauri.SLIT}";\n')
names=sorted(f[:-4] for f in os.listdir(T) if f.endswith(".tsx"))
open(f"{T}/types.ts","w").write("export type ArtProps = {\n  /** Largeur en points. La hauteur suit les proportions du dessin. */\n  size?: number;\n  /** Texte lu par le lecteur d'écran. Sans `title`, le dessin est décoratif. */\n  title?: string;\n};\n")
open(f"{T}/index.ts","w").write("// Généré par scripts/brand/build.py.\n"+"".join(f'export {{ {n} }} from "./{n}";\n' for n in names)+'export { cowriePath } from "./cowriePath";\nexport type { ArtProps } from "./types";\n')
print(len(names),"composants;",sum(len(f) for _,_,f in os.walk(A)),"fichiers d'assets")
