# Objets dessinés : origine = milieu du bas de l'objet, y négatif vers le haut, ~100 de large
I="#1A1446";GO="#FFC531";GD="#C98400";CR="#FFF4DC";WD="#C4743A";WD2="#9A5426";WD3="#E09A5C"
NV=("#8E6FD1","#6B4DB0");NG=("#4FAF7C","#2F8458");NB_=("#4C8FDD","#2F6BB5");NR=("#E0705F","#B84A3B")
def f(c,x=""): return f'style="fill: {c}{x}"'
def s(c,w,x=""): return f'style="fill: none; stroke: {c}; stroke-width: {w}; stroke-linecap: round; stroke-linejoin: round{x}"'
def note(x,y,r,c,w=60,h=31):
    a,b=c; return f'<g transform="translate({x} {y}) rotate({r})"><rect x="{-w/2}" y="{-h/2}" width="{w}" height="{h}" rx="4" {f(a)}></rect><rect x="{-w/2+3.5}" y="{-h/2+3.5}" width="{w-7}" height="{h-7}" rx="2" {s("#FFFFFF",1.3,"; opacity: .65")}></rect><circle cx="0" cy="0" r="7.500" {f("#FFFFFF","; opacity: .9")}></circle>{cowrie(0,0,.34,20,"#FFFFFF",b)}<rect x="{w/2-13}" y="{h/2-9}" width="6" height="2.500" rx="1" {f("#FFFFFF","; opacity: .8")}></rect><rect x="{-w/2+7}" y="{-h/2+6.500}" width="6" height="2.500" rx="1" {f("#FFFFFF","; opacity: .8")}></rect></g>'
def cowrie(x,y,k=1,r=0,c=CR,line=I):
    # coquille debout : dos bombé, lèvres roulées, fente courbe dentelée ouverte aux deux bouts
    lip="#F2D3A0" if c==CR else c; dn="#8A5A2B" if line==I else line
    th="".join(f"M{-3.6-.5*(1-abs(j)/3):.1f} {j*3.6:.1f}l-3.200 {-.5*j/3:.1f}M{2.6+.5*(1-abs(j)/3):.1f} {j*3.6:.1f}l3.200 {-.5*j/3:.1f}" for j in range(-3,4))
    return f'<g transform="translate({x} {y}) rotate({r}) scale({k})"><path d="M-1.500 -17.500C-9 -18.500 -13.500 -10 -13 -1C-12.500 9 -7.500 17 -1.500 16.500C0 15.500 1.500 15.500 3 16.500C9 16 13 8 12.500 -2C12 -11 8 -18 2 -17.500C1 -16.300 -.5 -16.300 -1.500 -17.500z" style="fill: {c}; stroke: {line}; stroke-width: 1.8; stroke-linejoin: round"></path><path d="M-.5 -14C-7 -13 -8.500 -6 -8.200 0C-8 7 -5 13 .5 13.500C6 12.500 7.500 6 7.300 0C7 -7 5 -13 -.5 -14z" {f(lip)}></path><path d="M0 -16C-4.500 -8 -4 7 .8 15.500C2.600 7 2.800 -8 0 -16z" {f(line)}></path><path d="{th}" {s(dn,1.5)}></path></g>'
def coin(x,y,r=16,em=True):
    return f'<circle cx="{x}" cy="{y}" r="{r}" {f(GD)}></circle><circle cx="{x-1}" cy="{y-1}" r="{r-1.500}" {f(GO)}></circle><circle cx="{x-1}" cy="{y-1}" r="{r-4.500}" {s(GD,1.5)}></circle>'+(cowrie(x-1,y-1,r/16*.5,18,"#FFE08A",GD) if em else "")
def stack(x,y,n,w=30):
    return "".join(f'<rect x="{x-w/2+(i%2)*2-1}" y="{y-7.500*(i+1)}" width="{w}" height="7.500" rx="3.200" style="fill: {GO}; stroke: {GD}; stroke-width: 1.5"></rect>' for i in range(n))
def money(): return note(-20,-46,-24,NV)+note(4,-54,-3,NG)+note(26,-44,20,NB_)+note(4,-34,4,NR)+stack(-31,0,4)+coin(1,-17,17)+cowrie(33,-16,.95,16)
def tirelire(drop=""):
    b=f'<g class="{drop}">{coin(0,-70,14)}</g>' if drop is not None else ""
    return b+f'<rect x="-35" y="-52" width="70" height="52" rx="5" {f(WD)}></rect><path d="M-35 -35h70M-35 -18h70" {s(WD2,2)}></path><path d="M-20 -28h9M12 -10h12M-26 -9h7M18 -27h6" {s(WD3,1.8)}></path><rect x="-41" y="-62" width="82" height="13" rx="5" {f(WD2)}></rect><rect x="-17" y="-59.500" width="34" height="5" rx="2.500" {f(I)}></rect><path d="M-7.500 -28v-5a7.500 7.500 0 0 1 15 0v5" {s(I,3.4)}></path><rect x="-12" y="-29" width="24" height="19" rx="4.500" {f(GO)}></rect><circle cx="0" cy="-21" r="2.800" {f(I)}></circle><path d="M0 -20v5" {s(I,2.4)}></path>'
def panier():
    g=f'<path d="M-9 -30L-24 -78" style="stroke: #E2A24C; stroke-width: 13; stroke-linecap: round"></path><path d="M-22 -66l7 -4M-19 -56l7 -4M-15 -46l7 -4" {s("#A8671E",2)}></path>'
    g+=f'<path d="M12 -34C2 -52 8 -70 16 -76C27 -68 30 -50 22 -34z" {f("#4FAF7C")}></path><path d="M17 -36L17 -66M17 -52l6 -6M17 -46l-6 -6" {s("#2F8458",1.8)}></path>'
    g+=f'<path d="M-8 -34V-66l4 -3 4 3 4 -3 4 3V-34z" style="fill: #FFFFFF; stroke: {I}; stroke-width: 1.6"></path><path d="M-4 -58h9M-4 -52h9M-4 -46h6" {s(I,1.6)}></path>'
    g+=f'<circle cx="31" cy="-41" r="11" {f("#E0604F")}></circle><path d="M27 -51l4 3 4 -3" {s("#2F8458",2.4)}></path>'
    g+=f'<path d="M-42 -36H44L36 -4a5 5 0 0 1 -5 4H-29a5 5 0 0 1 -5 -4z" {f(WD)}></path><path d="M-37 -24H39M-35 -12H37" {s(WD2,2)}></path><path d="M-26 -34l5 33M-10 -34l2 33M6 -34v33M22 -34l-3 33M34 -34l-5 33" {s(WD3,2)}></path><rect x="-46" y="-40" width="94" height="9" rx="4.500" {f(WD2)}></rect>'
    return g
def poids(t,c="#5C5875"):
    return f'<path d="M-9 -50a9 9 0 1 1 18 0" {s(c,5)}></path><path d="M-22 -46H22L34 -5a4 4 0 0 1 -4 5H-30a4 4 0 0 1 -4 -5z" {f(c)}></path><text x="0" y="-13" text-anchor="middle" style="fill: #FFFFFF; font: 800 25px Gabarito, sans-serif">{t}</text>'
def phone(): return f'<rect x="-21" y="-76" width="42" height="76" rx="8" {f(I)}></rect><rect x="-17" y="-70" width="34" height="60" rx="3" {f("#DDF4F5")}></rect><path d="M-7 -41l5 6 10 -12" {s("#006B75",4)}></path><circle cx="0" cy="-5" r="2" {f("#FFFFFF")}></circle>'
def cauris(n): 
    P=[(-26,-18,-12),(24,-18,14),(-1,-22,4),(-14,-46,-8),(13,-47,10),(0,-70,0)]
    return "".join(cowrie(x,y,1.05,r) for x,y,r in P[:n])
def vide(k,c): 
    d=f"; stroke-dasharray: 5 6"
    if k=="money": return f'<rect x="-30" y="-56" width="60" height="31" rx="4" {s(c,2.4,d)}></rect><circle cx="0" cy="-16" r="15" {s(c,2.4,d)}></circle>'
    if k=="tirelire": return f'<rect x="-35" y="-50" width="70" height="49" rx="5" {s(c,2.4,d)}></rect><path d="M-14 -57h28" {s(c,4)}></path>'
    return f'<path d="M-42 -40H44L36 -2H-34zM-22 -42C-22 -80 24 -80 24 -42" {s(c,2.4,d)}></path>'
OB={"money":money,"tirelire":tirelire,"panier":panier,"phone":phone,"cauris3":lambda:cauris(3),"cauris1":lambda:cauris(1)}
def ob(k): return poids(k[1:]) if k[0]=="=" else OB[k]()
def obj(k,w=96,label="",cls=""):
    L=f'role="img" aria-label="{label}"' if label else 'aria-hidden="true"'
    return f'<svg {L}{f" class=\"{cls}\"" if cls else ""} width="{w}" height="{round(w*.9)}" viewBox="-50 -86 100 90" style="display: block; flex: none; overflow: visible">{ob(k)}</svg>'
def shell(w=28,c=CR,line=I,on=True,cls=""):
    b=cowrie(0,0,1,12,c,line) if on else f'<path transform="rotate(12)" d="M-1.500 -17.500C-9 -18.500 -13.500 -10 -13 -1C-12.500 9 -7.500 17 -1.500 16.500C0 15.500 1.500 15.500 3 16.500C9 16 13 8 12.500 -2C12 -11 8 -18 2 -17.500C1 -16.300 -.5 -16.300 -1.500 -17.500z" {s(line,2,"; stroke-dasharray: 4 4")}></path>'
    return f'<svg aria-hidden="true"{f" class=\"{cls}\"" if cls else ""} width="{w}" height="{round(w*1.25)}" viewBox="-16 -20 32 40" style="display: block; flex: none; overflow: visible">{b}</svg>'
_u=[0]
def bal(t,a=1,b=1,w=310,l="money",r="panier",ink=I,bl="#14B4C0",br="#FFB81C",loop=False,label="Balance",empty=(False,False)):
    _u[0]+=1;u=_u[0];cx=170;cy=26;L=104;D=104
    def pan(x,k,z,col,em,dc):
        o=vide(k,dc) if em else ob(k)
        return f'<path d="M{x-54} {cy+D}L{x} {cy}L{x+54} {cy+D}" {s(ink,2.6)}></path><g transform="translate({x} {cy+D+1}) scale({z})"><g class="{"dl" if x<cx else "dr"}{u}">{o}</g></g><path d="M{x-61} {cy+D}h122a61 30 0 0 1 -122 0z" {f(col)}></path><path d="M{x-61} {cy+D}h122" {s(ink,5)}></path>'
    H=236
    svg=f'<svg role="img" aria-label="{label}" width="{w}" height="{round(w*H/340)}" viewBox="0 0 340 {H}" style="display: block; overflow: visible; max-width: 100%"><path d="M{cx} {cy}V226M{cx-38} 228h76" {s(ink,7)}></path><g class="bm{u}"><path d="M{cx-L} {cy}h{2*L}" {s(ink,8)}></path><g class="pl{u}">{pan(cx-L,l,a,bl,empty[0],"#14B4C0")}</g><g class="pr{u}">{pan(cx+L,r,b,br,empty[1],"#C98400")}</g></g><circle cx="{cx}" cy="{cy}" r="10" {f(ink)}></circle><circle cx="{cx}" cy="{cy}" r="4" {f(GO)}></circle></svg>'
    if loop: k=lambda q:f"0%,100%{{transform:rotate({q*7}deg)}}50%{{transform:rotate({-q*7}deg)}}"; an="2.4s ease-in-out infinite"
    else: k=lambda q:f"from{{transform:rotate(0deg)}}25%{{transform:rotate({q*t*1.7:.1f}deg)}}50%{{transform:rotate({q*t*.5:.1f}deg)}}75%{{transform:rotate({q*t*1.2:.1f}deg)}}to{{transform:rotate({q*t}deg)}}"; an="1.8s ease-in-out .7s 1 both"
    css=f'.bm{u}{{transform-origin:{cx}px {cy}px;transform:rotate({t}deg);animation:bm{u} {an}}}.pl{u}{{transform-origin:{cx-L}px {cy}px;transform:rotate({-t}deg);animation:pn{u} {an}}}.pr{u}{{transform-origin:{cx+L}px {cy}px;transform:rotate({-t}deg);animation:pn{u} {an}}}@keyframes bm{u}{{{k(1)}}}@keyframes pn{u}{{{k(-1)}}}'
    if not loop: css+=f'.dl{u}{{animation:dp{u} .5s cubic-bezier(.3,.9,.4,1.2) .1s 1 both}}.dr{u}{{animation:dp{u} .5s cubic-bezier(.3,.9,.4,1.2) .35s 1 both}}@keyframes dp{u}{{from{{transform:translateY(-46px);opacity:0}}to{{transform:none;opacity:1}}}}'
    return svg,css
