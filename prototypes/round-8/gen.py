import json,base64,urllib.request,urllib.error,concurrent.futures as cf,sys,pathlib,time,uuid
D=pathlib.Path(__file__).resolve().parent;R=D.parent/"round-6"
KEY=pathlib.Path(sys.argv[1]).read_text().strip()
S="""Redraw this portfolio mockup with updated content. Keep exactly the same style as the reference: pure white page, bold clean black line drawing, one vivid orange accent, heavy modern sans-serif headings, regular sans-serif captions, desktop page on the left (about 70% of the width) and the same page on a phone on the right, divided by a thin grey line. Calm, generous white space, even spacing, no overlapping, no text on artwork, nothing touching the page edges. No people, real logos, gradients or extra text. Use ONLY the text given, each item once per page, spelled perfectly. On the phone everything is one column at a comfortable reading size, and the page simply runs off the bottom edge.
"""
M="""the exploded machine, seven separate parts stacked on one dashed vertical axis, top to bottom: (1) a console with a screen and a pencil resting on it, (2) a small switchboard with five plugs and cables, (3) the ORANGE conveyor belt carrying exactly six sheets, with a loop arrow bringing one sheet back, (4) a box with two coin slots side by side and one coin, (5) a wide chest of three drawers with a magnifying glass, (6) a striped barrier gate, down, holding back one sheet, (7) a base with a service bell and an open toolbox"""
C={
"1-publishing-platform":("1-publishing-platform.png",S+"""Title: "Social publishing platform". Below: "2019 to 2026. Senior engineer from 2023." Then one intro sentence: "I helped build two products. In the second, every network stands on its own."
Drawing: """+M+""". Each part has a thin straight pointer line to its heading and caption, level with the part:
"Create" - "AI drafts in the user's own voice."
"Connect" - "Logins for X, LinkedIn, Threads, Bluesky and TikTok."
"Publish" - "A queue for each of 6 networks. Temporary errors are retried."
"Billing" - "First versions of Stripe and Paddle billing, running side by side."
"Data" - "PostgreSQL design and migrations. Post search with Elasticsearch."
"Releases" - "First release pipeline. Failed tests stop a release."
"Production" - "On call. Traced failures and repaired customer data."
There is no side column. At the bottom, across the full width of the desktop page, under a thin rule: "Team" - "Technical direction on a team of 5 to 6. Mentored 3 developers."
The phone shows the title and intro, then the first parts each followed by its heading and caption."""),
"2-resume-builder":("2-resume-builder.png",S+"""Keep the same four-part machine and layout. Title: "Resume builder". Below: "Frontend engineer, part-time, 2020 to 2022". Captions:
"Import" - "Reads an existing PDF and fills in the form."
"Edit" - "Resumes and cover letters, with a live preview. Drag sections to reorder them."
"Check" - "Finds missing sections, weak keywords and spelling mistakes. Suggests wording for the role."
"Export" - "Downloads as PDF or DOCX." """),
"3-home":("../round-8/3-home-draft.png",S+"""Home page. Correct this draft: the large machine on the desktop page is missing its seventh, bottom part, and the two machines are too close together. Make the large machine slightly smaller so that all seven parts fit, then leave a wide empty gap before the resume machine. The resume machine and its text start lower, and the page may run off the bottom edge partway through the resume machine. Same on the phone: larger text, more space between items, and the page runs off the bottom.
Top row: "Your Name", under it "Senior full-stack engineer"; menu "Work", "About", "Contact"; orange button "Download CV".
First project, large. On the left """+M+""", with no labels. On the right: "Social publishing platform", "2019 to 2026", then five short lines: "Publishing to 6 networks", "Billing for 10,000+ subscriptions", "AI drafts in your own voice", "On call for production", "Technical direction, 3 developers mentored", then the underlined link "See how it works".
Second project, smaller: "Resume builder", "2020 to 2022", "Import, edit, check, export", underlined link "See how it works"."""),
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
