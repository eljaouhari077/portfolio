from PIL import Image,ImageDraw,ImageFilter
import base64,io
W=(255,255,255);K='stroke="#111" stroke-width="4.5" stroke-linecap="round" fill="none"'
R={2:'../round-10/2-words-first.png',4:'../round-9/4-working-with-ai.png',8:'../round-8/1-publishing-platform.png'}
R={k:Image.open(v).convert('RGB').point(lambda v:255 if v>236 else v) for k,v in R.items()}
def uri(i):
    # white outside the drawing becomes transparent, white inside stays solid
    p=Image.new('RGB',(i.width+2,i.height+2),W);p.paste(i,(1,1));ImageDraw.floodfill(p,(0,0),(255,0,255),thresh=60)
    o=p.convert('RGBA');o.putdata([(255,255,255,0) if q[:3]==(255,0,255) else q for q in o.getdata()])
    o=o.crop((1,1,i.width+1,i.height+1));b=io.BytesIO();o.quantize(32,method=2).save(b,'PNG',optimize=True)
    return 'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
def tag(i,x=0,y=0):return f'<image href="{uri(i)}" x="{x}" y="{y}" width="{i.width}" height="{i.height}"/>'
class D:
    def __init__(s,src,box,erase=()):
        c=R[src].copy();d=ImageDraw.Draw(c)
        for e in erase:d.rectangle(e,fill=W)
        s.o=c.crop(box);s.b=s.o.copy();s.over=''
    def piece(s,poly,cls,clip='',extra=()):
        m=Image.new('L',s.o.size,0);d=ImageDraw.Draw(m)
        for p in [poly,*extra]:(d.ellipse if len(p)==4 and not isinstance(p[0],tuple) else d.polygon)(p,fill=255)
        w=Image.new('RGB',s.o.size,W);bb=m.getbbox();w.paste(s.o,(0,0),m);s.b.paste(W,(0,0),m.filter(ImageFilter.MaxFilter(7)) if cls in ('slip','paper','coin') else m)
        s.over+=f'<g class="{cls}">{tag(w.crop(bb),*bb[:2])}</g>'
    def add(s,x):s.over+=x
    def out(s):return [s.b.width,s.b.height,tag(s.b)+s.over]
def rect(a,b,c,d):return [(a,b),(c,b),(c,d),(a,d)]
A={}
d=D(2,(40,498,386,657));o=d.o.getpixel((110,133));g=ImageDraw.Draw(d.b)
H=[(88.5,133),(131,132.5),(174.5,131.5),(218.5,130),(262,128)]
for x,y in H:g.ellipse((x-9,y-9,x+9,y+9),fill=o)
g.rectangle((297,119,304,135),fill=o)
d.add('<clipPath id="belt"><path d="M61 112H304V146H61z"/></clipPath><g clip-path="url(#belt)"><g class="roll">'+''.join(f'<circle cx="{x}" cy="{y}" r="6.2" fill="none" stroke="#111" stroke-width="3.4"/>' for x,y in [(45,134)]+H+[(305.5,127)])+'</g></g>')
d.piece([(94,0),(143,6),(129,57),(81,50),(88,30)],'slip');A['publishing']=d.out()
d=D(2,(418,516,722,654));d.add(''.join(f'<circle class="lamp" style="--n:{i}" cx="{x}" cy="107" r="6.5" fill="#ff9100"/>' for i,x in enumerate((40,82.5,126,169,212,257))));A['integrations']=d.out()
d=D(2,(778,524,1034,652));d.add(f'<path d="M210 44V96Q210 107 199 109L186 110.5" {K}/>');d.piece((180,45,238,119),'coin',extra=[(194,45,251,119)]);A['billing']=d.out()
d=D(2,(40,898,386,1012));d.add(f'<path d="M142 20V62M302 20V62" {K}/>');d.piece([(0,0),(106,0),(106,86),(101,96),(0,96)],'bell');d.piece(rect(129,23,314,60),'arm');A['production']=d.out()
d=D(2,(404,862,718,1016));L=[(196,241,65),(195,226,81),(195,261,97.2),(195,264,113.5)];g=ImageDraw.Draw(d.b)
for a,b,y in L:g.rectangle((a-4,y-4,b+4,y+4),fill=W)
d.add(''.join(f'<path class="ink" style="--n:{i}" pathLength="1" d="M{a} {y}H{b}" {K}/>' for i,(a,b,y) in enumerate(L)));A['ai']=d.out()
d=D(2,(755,862,1043,1014))
for i,q in enumerate(((50,30,96,123),(117,32,165,123),(180,30,234,123))):d.piece(rect(*q),f'key k{i}')
A['access']=d.out()
d=D(8,(122,166,446,324),[(295,311,309,330)])
d.add('<g transform="matrix(1 -.12 0 1 0 0)">'+''.join(f'<rect class="bar" style="--n:{i}" x="{98+i*21}" y="{142-h}" width="13" height="{h}" fill="#ff9100"/>' for i,h in enumerate((14,22,18,32,40)))+'</g>');A['app']=d.out()
d=D(2,(98,1380,296,1530));d.add(f'<path d="M42 95H156" stroke="#222" stroke-width="11"/><path d="M44 108.5H154" {K}/><clipPath id="slot"><path d="M20 90H180V160H20z"/></clipPath><g clip-path="url(#slot)">')
d.piece([(56,91),(143,91),(166,146),(31,146)],'paper');d.add('</g>');A['seera']=d.out()
for k,b,e in (('question',(44,398,275,616),[(246,515,292,532)]),('specify',(290,396,438,612),[(436,515,464,532)]),('split',(464,420,708,626),[(656,515,712,532),(688,560,712,626)]),('review',(690,390,914,614),[(660,515,706,532),(686,388,706,482),(896,515,940,532)])):A[k]=D(4,b,e).out()
d=D(4,(936,400,1106,614),[(900,515,941,532)]);d.piece(rect(10,0,160,132),'stamp');A['check']=d.out()
