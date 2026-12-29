from PIL import Image, ImageDraw
import base64,io,pathlib
im=Image.open('../round-6/1-publishing-platform.png').convert('RGB')
# lift near-white paper noise to pure white
im=im.point(lambda v:255 if v>236 else v)
W=(255,255,255)
def cut(box,erase=()):
    c=im.copy();d=ImageDraw.Draw(c)
    for e in erase:d.rectangle(e,fill=W)
    return c.crop(box)
def alpha(i):
    # white outside the drawing becomes transparent; white inside stays solid
    p=Image.new('RGB',(i.width+2,i.height+2),W);p.paste(i,(1,1));ImageDraw.floodfill(p,(0,0),(255,0,255),thresh=60)
    o=p.convert('RGBA');o.putdata([(255,255,255,0) if q[:3]==(255,0,255) else q for q in o.getdata()]);return o.crop((1,1,i.width+1,i.height+1))
def uri(i):
    b=io.BytesIO();alpha(i).quantize(64,method=2).save(b,'PNG',optimize=True);return 'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
X0,X1=36,476
L={'interface':((X0,146,X1,346),[(272,342,284,346),(442,250,476,285)]),
 'publishing':((X0,352,X1,522),[(120,354,177,404),(272,352,284,404),(272,515,284,522),(471,460,476,470)]),
 'billing':((X0,526,X1,624),[(272,517,284,530),(368,560,476,580),(36,600,180,624)]),
 'data':((X0,638,X1,756),[(452,680,476,696)]),
 'releases':((X0,760,X1,846),[(156,774,371,804),(205,801,305,846),(408,785,476,803),(440,740,476,760)]),
 'production':((X0,852,X1,970),[(124,854,206,916),(272,846,284,857),(452,900,476,916)])}
parts={k:uri(cut(b,e)) for k,(b,e) in L.items()}
parts['card']=uri(cut((120,355,177,404)))
parts['arm']=uri(cut((156,774,371,804)))
parts['slip']=uri(cut((209,803,303,845),[(272,838,284,846)]))
parts['bell']=uri(cut((126,856,204,914)))
t=pathlib.Path('template.html').read_text()
for k,v in parts.items():t=t.replace('{{%s}}'%k,v)
pathlib.Path('machine.html').write_text(t);print(len(t)//1024,'KB')
sheet=Image.new('RGB',(900,760),(210,220,235));y=5
for k,(b,e) in L.items():
    c=cut(b,e);sheet.paste(c,(5,y));y+=c.height+6 if y<560 else 0
sheet.save('sheet.png')
