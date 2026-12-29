import json,base64,urllib.request,urllib.error,concurrent.futures as cf,sys,pathlib,time,uuid
D=pathlib.Path(__file__).resolve().parent;R=D.parent/"round-9"
KEY=pathlib.Path(sys.argv[1]).read_text().strip()
S="""Redraw this portfolio mockup with updated content. Keep exactly the same style as the reference: pure white page, bold clean black line drawing, one vivid orange accent, heavy modern sans-serif headings, regular sans-serif captions, desktop page on the left (about 70% of the width) and the same page on a phone on the right, divided by a thin grey line. Calm, generous white space, even spacing, no overlapping, no text on artwork, nothing touching the page edges. No people, real logos, gradients or extra text. Use ONLY the text given, each item once per page, spelled perfectly. On the phone everything is one column at a comfortable reading size, and the page simply runs off the bottom edge.
"""
M="""the exploded machine, seven separate parts stacked on one dashed vertical axis, top to bottom: (1) a console with a screen and a pencil resting on it, (2) a small switchboard with five plugs and cables, (3) the ORANGE conveyor belt carrying exactly six sheets, with a loop arrow bringing one sheet back, (4) a box with two coin slots side by side and one coin, (5) a wide chest of three drawers with a magnifying glass, (6) a striped barrier gate, down, holding back one sheet, (7) a base with a service bell and an open toolbox"""
K="""Use the attached image ONLY as the style reference: pure white page, bold clean black line drawing, vivid orange as the single accent, heavy modern sans-serif headings, regular sans-serif captions. Design a NEW complete home page for a senior software engineer. One flat image: the whole desktop page on the left (about 70% of the width) and the same page on a phone on the right, divided by a thin grey line. Calm, clear order, generous white space, comfortable text sizes, straight alignment. Nothing overlaps or touches the edges. The words must make sense without the drawing. No people, robots, brains, sparkles, real logos, cards with shadows, gradients or extra text. On the phone everything is one column, large enough to read, and the page simply runs off the bottom edge.
Use ONLY this text, spelled perfectly, each item once per page.
Top row: "Your Name", "Senior full-stack engineer"; menu "Work", "About", "Contact"; orange button "Download CV".
Opening sentence: "I built the first version of a system that publishes thousands of posts a day to 6 social networks."
Main project: "Social publishing platform", "2019 to 2026". Its six parts, in this order:
"Publishing" - "Retries temporary errors. Checks unclear ones before posting again."
"Integrations" - "6 networks, each with its own rules."
"Billing" - "First Stripe and Paddle versions. 10,000+ subscriptions."
"Production" - "Failed tests stop a release. Failures are traced and repaired."
"AI writing" - "RAG finds similar past posts to guide each draft."
"Team access" - "Controls who can draft, approve and edit."
Then: "Technical direction" - "Design decisions and code reviews. 3 developers mentored."
Then: "How I work with AI" - "AI helps write the code. I plan it, test it and check the risky parts."
Then: "Resume builder", "2020 to 2022" - "React and Next.js. Import, edit, check, export."
How to draw the six parts: Publishing = an ORANGE conveyor belt carrying six sheets with a loop arrow bringing one back. Integrations = a small switchboard with exactly six plugs and cables. Billing = a box with two coin slots and one coin. Production = a striped barrier gate, down, beside a service bell. AI writing = an open card index with three raised orange cards, and one fresh sheet with a pencil. Team access = a wide key cabinet with three different keys.
LAYOUT: """
C={
"1-machine":("1-publishing-platform.png",K+"""The machine leads. Under the opening sentence, the six parts are stacked as one exploded machine on a dashed vertical axis at the left, and each part has a straight pointer line to its heading and caption at the right, level with it. A small orange-outlined button "Break it" sits beside the project title. Below a thin rule, "Technical direction", "How I work with AI" and "Resume builder" stand side by side in three equal columns, text only, except a small drawing of a sheet leaving a printer for the resume builder."""),
"2-words-first":("1-publishing-platform.png",K+"""The words lead. The opening sentence is set very large and bold across the full page width, four lines at most, with "6 social networks" in orange. Below, the six parts form a calm grid of three columns by two rows, no boxes: in each cell the drawing on top, then heading and caption, all drawings the same height and resting on one shared thin line per row. Below a thin rule, "Technical direction" and "How I work with AI" side by side, then the resume builder as one row with a small drawing of a sheet leaving a printer."""),
"3-one-line":("1-publishing-platform.png",K+"""One continuous line leads. A single thick black line starts under the opening sentence, as if drawn by a pencil, and runs down the page in wide, smooth S-curves. The six parts sit on this line one after another, three turns with two parts each, one part at the left and one at the right, each with its heading and caption directly beneath it. One small orange sheet travels along the line. The line then runs past "Technical direction" and "How I work with AI" and ends by becoming the paper that comes out of a small printer beside "Resume builder". On the phone the line runs straight down the left edge with the parts beside it. The line never passes through text."""),
}
def go(n):
    ref,p=C[n];t=time.time();b=uuid.uuid4().hex;o=b""
    for k,v in dict(model="gpt-image-2.6-sunburst",prompt=p,size="1536x1536",quality="high",n="1").items():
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
