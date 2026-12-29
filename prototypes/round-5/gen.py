import json,base64,urllib.request,urllib.error,concurrent.futures as cf,sys,pathlib,time
D=pathlib.Path(__file__).parent
KEY=pathlib.Path(sys.argv[1]).read_text().strip()
BASE="""A finished, award-quality portfolio website design for a senior software engineer, presented as one flat front-on image: a large desktop page on the left (about 72% of the width) and the same page recomposed for a phone on the right, on a plain mid-grey backdrop. This is art-directed work by a top illustrator and a top typographer, not a template and not a wireframe. One big visual idea fills the page and carries the content. NO flowcharts, no boxes joined by arrows, no check-mark circles, no bullet lists, no generic icons, no 3D render, no gradients, no glow, no glass, no purple. Flat vector-style shapes, lines and lettering only, so it could be built in SVG and CSS. Text is large, crisp, correctly spelled and easy to read, never on top of busy artwork. Adult, witty and confident, not childish. Use ONLY this text, each where it fits: "Your Name", "Senior full-stack engineer", "Work", "About", "Contact", "Download CV", "Social publishing platform", "2019 to present", "Resume builder", "2020 to 2022"{extra}. No other words, numbers or logos.

THE IDEA: """
STYLE="""The site is a beautifully designed assembly manual for software, drawn as a clean exploded technical drawing: parts floating apart along thin dashed axis lines, immaculate linework, flat, one accent colour. It must be CALM AND SPARE: few parts, large simple shapes, wide empty space, nothing crammed, no tiny fiddly detail, the drawing never touches the text. The visitor should understand the page at a glance. """
C={
"1-one-object":("",STYLE+"""Only ONE simple object per project, in about nine large parts. The Social publishing platform is a classic hand-held megaphone, pulled apart along a single diagonal dashed axis: horn, ring, handle, trigger, two screws, battery, cap. Only the horn is solid vivid orange. The Resume builder is a much smaller fountain pen in five parts along one short axis, only the nib orange. At least half of the page is empty white. Huge calm headline type. No people."""),
"2-steps":(', "1", "2", "3"',STYLE+"""A wordless flat-pack instruction sheet with dry humour. Three generous steps with large numerals 1, 2 and 3 tell the Social publishing platform: one simple round-headed assembly figure folds a sheet of paper; the paper has become a bird and the figure adds one orange wing with a screwdriver; the figure watches six small paper birds fly off, one heading back to be tried again. The Resume builder is a single small step: the figure holds up a crisp page, pleased. Very few lines, thick even strokes, loads of white, one vivid orange."""),
"3-mechanical-bird":(', "Fig. 1", "Fig. 2"',STYLE+"""In the manner of an elegant old patent drawing, made modern. The Social publishing platform, Fig. 1, is one mechanical carrier pigeon gently pulled apart: body shell, two wings, a small clockwork heart, tail, leg with a tiny rolled message. About ten parts, exquisite fine deep-navy linework, the clockwork heart the only solid colour, warm vermilion. The Resume builder, Fig. 2, is a small folding paper form with two hinges. Wide margins, quiet refined sans type, large headline, a lot of empty space. No people."""),
"4-parts-sheet":(', "Publishing", "Billing", "Alerts", "Team"',STYLE+"""A model-kit parts sheet. The Social publishing platform is a clean rectangular frame holding just four big, simple, beautiful parts still attached by little tabs, evenly spaced: a paper plane labelled Publishing, a coin labelled Billing, a bell labelled Alerts, a pair of linked rings labelled Team. One of them, the paper plane, is solid cobalt blue and has been popped out of the frame, slightly tilted. The Resume builder is a much smaller frame with one part: a page. Thick, confident, even outlines, white page, cobalt blue as the only colour. Neat, calm, toy-like but grown up. No people."""),
"5-exploded-stack":(', "Interface", "Queues", "Billing", "Database"',STYLE+"""'Full stack' shown as an exploded view. One simple tabletop radio-like device floats apart into just four clean horizontal layers along a single vertical dashed axis, with wide gaps between them: a front screen with a few keys, labelled Interface; a tray with a short row of paper slips on a belt, labelled Queues; a small coin mechanism, labelled Billing; a solid base of drawers, labelled Database. Isometric flat line drawing with restrained detail. One layer, Queues, is filled with vivid orange; the rest is black line on white. This is the Social publishing platform. The Resume builder is a tiny two-layer device to the side. On the phone the four layers fill the width one below another, so scrolling pulls the device apart."""),
}
def go(n):
    ex,idea=C[n];t=time.time()
    b=json.dumps(dict(model="gpt-image-2.6-sunburst",prompt=BASE.replace("{extra}",ex)+idea,size="1536x1024",quality="high",n=1)).encode()
    r=urllib.request.Request("https://api.openai.com/v1/images/generations",b,{"Authorization":"Bearer "+KEY,"Content-Type":"application/json"})
    try:
        d=json.load(urllib.request.urlopen(r,timeout=280))
        (D/f"{n}.png").write_bytes(base64.b64decode(d["data"][0]["b64_json"]))
        u=d.get("usage",{});c=u.get("input_tokens",0)*5e-6+u.get("output_tokens",0)*30e-6
        return n,"ok",round(time.time()-t),u.get("output_tokens"),c
    except urllib.error.HTTPError as e:return n,e.code,e.read().decode()[:300],0,0
    except Exception as e:return n,"ERR",repr(e)[:200],0,0
names=sys.argv[2:] or list(C);tot=0
with cf.ThreadPoolExecutor(6) as ex:
    for r in ex.map(go,names):print(r);tot+=r[4]
print("cost $%.3f"%tot)
