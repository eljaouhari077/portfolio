import json,base64,urllib.request,urllib.error,concurrent.futures as cf,sys,pathlib,time,uuid
D=pathlib.Path(__file__).resolve().parent;R=D
KEY=pathlib.Path(sys.argv[1]).read_text().strip()
S="""Redraw this portfolio mockup with updated content. Keep exactly the same style as the reference: pure white page, bold clean black line drawing, one vivid orange accent, heavy modern sans-serif headings, regular sans-serif captions, desktop page on the left (about 70% of the width) and the same page on a phone on the right, divided by a thin grey line. Calm, generous white space, even spacing, no overlapping, no text on artwork, nothing touching the page edges. No people, real logos, gradients or extra text. Use ONLY the text given, each item once per page, spelled perfectly. On the phone everything is one column at a comfortable reading size, and the page simply runs off the bottom edge.
"""
M="""the exploded machine, seven separate parts stacked on one dashed vertical axis, top to bottom: (1) a console with a screen and a pencil resting on it, (2) a small switchboard with five plugs and cables, (3) the ORANGE conveyor belt carrying exactly six sheets, with a loop arrow bringing one sheet back, (4) a box with two coin slots side by side and one coin, (5) a wide chest of three drawers with a magnifying glass, (6) a striped barrier gate, down, holding back one sheet, (7) a base with a service bell and an open toolbox"""
K="""Edit this mockup. Keep everything exactly as it is: layout, drawing style, all other parts, all other text, spelling. Change only the TOP machine part and its words, on both the desktop page and the phone page.
New top part, same size and place as the old one: a console seen from the same angle, with a small open card index of old posts on its left side, where exactly three cards stand up higher and are solid orange, and one fresh sheet with a small pencil coming out on its right side. Clean black lines, white fill, orange only on the three raised cards. It must not touch the text or the part below.
"""
C={
"4-working-with-ai":("2-resume-builder.png","""Use this image ONLY as the style reference: pure white page, bold clean black line drawing, one vivid orange accent, heavy modern sans-serif headings, regular sans-serif captions, desktop page on the left (about 72% of the width), the same content on a phone on the right, divided by a thin grey line. Draw a NEW page section, replacing all its content. Calm, generous white space, nothing overlapping, nothing touching the edges. No people, robots, brains, sparkles, logos or extra text. Use ONLY this text, spelled perfectly.
Title: "How I work with AI". Below: "AI agents help write the code. I make the decisions and check the risky parts."
Drawing on desktop: one long horizontal workbench line, five stations from left to right joined by a dashed line, all the same height, with a heading and caption under each, in five equal columns:
1 a large blueprint sheet with a pencil crossing one line out: "Question" - "Challenge the plan before any code."
2 a clipboard with a neat list: "Specify" - "Write down what it must do."
3 a hand-cranked cutter slicing one long sheet into small equal tickets: "Split" - "Small tickets, small changes."
4 three different magnifying glasses over the same single sheet: "Review" - "Several AI models review and test the work."
5 a solid ORANGE rubber stamp above a finished sheet: "Check" - "I test the risky parts by hand."
On the phone: title, intro, then the five stations in one column, small drawing on the left and heading with caption on the right."""),
}
def go(n):
    ref,p=C[n];t=time.time();b=uuid.uuid4().hex;o=b""
    for k,v in dict(model="gpt-image-2.6-sunburst",prompt=p,size="1536x1024",quality="high",n="1").items():
        o+=f'--{b}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode()
    o+=f'--{b}\r\nContent-Disposition: form-data; name="image[]"; filename="ref.png"\r\nContent-Type: image/png\r\n\r\n'.encode()+(R/ref).read_bytes()+f'\r\n--{b}--\r\n'.encode()
    r=urllib.request.Request("https://api.openai.com/v1/images/edits",o,{"Authorization":"Bearer "+KEY,"Content-Type":"multipart/form-data; boundary="+b})
    try:
        d=json.load(urllib.request.urlopen(r,timeout=280));(D/f"{n}.png").write_bytes(base64.b64decode(d["data"][0]["b64_json"]))
        return n,"ok",round(time.time()-t),d.get("usage")
    except urllib.error.HTTPError as e:return n,e.code,e.read().decode()[:400]
    except Exception as e:return n,"ERR",repr(e)[:200]
with cf.ThreadPoolExecutor(3) as ex:
    for r in ex.map(go,sys.argv[2:] or list(C)):print(r)
