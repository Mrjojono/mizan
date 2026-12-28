# Système du cauri : une seule géométrie, plusieurs tenues
OUTL="M-1.5 -17.5C-9 -18.5 -13.5 -10 -13 -1C-12.5 9 -7.5 17 -1.5 16.5C0 15.5 1.5 15.5 3 16.5C9 16 13 8 12.5 -2C12 -11 8 -18 2 -17.5C1 -16.3 -0.5 -16.3 -1.5 -17.5z"
LIP="M-0.5 -14C-7 -13 -8.5 -6 -8.2 0C-8 7 -5 13 0.5 13.5C6 12.5 7.5 6 7.3 0C7 -7 5 -13 -0.5 -14z"
SLIT="M0 -16C-4.5 -8 -4 7 0.8 15.5C2.6 7 2.8 -8 0 -16z"
I="#1A1446"
def teeth(n=3,st=3.6,ln=3.2): return "".join(f"M{-3.6-.5*(1-abs(j)/max(n,1)):.1f} {j*st:.1f}l-{ln} {-.5*j/max(n,1):.1f}M{2.6+.5*(1-abs(j)/max(n,1)):.1f} {j*st:.1f}l{ln} {-.5*j/max(n,1):.1f}" for j in range(-n,n+1))
def P(d,**k): return f'<path d="{d}" '+" ".join(f'{a.replace("_","-")}="{v}"' for a,v in k.items())+'/>'
def face(c="#FFF4DC",lip="#F2D3A0",dn="#8A5A2B",line=I,slit=None,sw=1.8):
    return P(OUTL,fill=c,stroke=line,stroke_width=sw,stroke_linejoin="round")+P(LIP,fill=lip)+P(SLIT,fill=slit or line)+P(teeth(),fill="none",stroke=dn,stroke_width=1.5,stroke_linecap="round")
def dos(c="#F6DC9A",tache="#E0A94A",line=I):
    # vu de dos : bombé, anneau et reflet
    return P(OUTL,fill=c,stroke=line,stroke_width=1.8,stroke_linejoin="round")+f'<ellipse cx="0" cy="-0.5" rx="8.2" ry="11.5" fill="{tache}"/><ellipse cx="0" cy="-0.5" rx="6" ry="9" fill="#EDBE63"/>'+P("M-4.5 -7C-3.6 -9.6 -1.8 -11 0.2 -11.2",fill="none",stroke="#FFFFFF",stroke_width=2,stroke_linecap="round")
def mini(c="#FFF4DC",line=I): return P(OUTL,fill=c,stroke=line,stroke_width=2.6,stroke_linejoin="round")+P(SLIT,fill=line)+P(teeth(1,6,4),fill="none",stroke=line,stroke_width=2.2,stroke_linecap="round")
def mono(c=I):  # une couleur, fente et dents évidées
    return f'<path fill-rule="evenodd" d="{OUTL}{SLIT}" fill="{c}"/>'
def trait(c=I): return P(OUTL,fill="none",stroke=c,stroke_width=2.2,stroke_linejoin="round")+P("M0 -13C-2.6 -6 -2.4 6 0.6 12.5",fill="none",stroke=c,stroke_width=2.2,stroke_linecap="round")+P(teeth(2,4.4,3),fill="none",stroke=c,stroke_width=1.7,stroke_linecap="round")
def vide(c="#8480A0"): return P(OUTL,fill="none",stroke=c,stroke_width=2,stroke_dasharray="4 4",stroke_linecap="round")
V={
 "cauri":face(),
 "cauri-dos":dos(),
 "cauri-mini":mini(),
 "cauri-vide":vide(),
 "cauri-trait":trait(),
 "cauri-mono":mono(),
 "cauri-mono-blanc":mono("#FFFFFF"),
 "cauri-nuit":face(line="#FFFFFF",slit=I,c="#FFF4DC"),
 "cauri-budget":face("#FFB81C","#FFD56F","#7A4F00"),
 "cauri-epargne":face("#14B4C0","#8ADDE3","#006B75"),
 "cauri-credit":face("#5B4FA8","#A79EDC","#1A1446"),
 "cauri-or":face("#FFC531","#FFE08A","#C98400",line="#7A4F00",slit="#7A4F00"),
}
