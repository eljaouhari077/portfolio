import pathlib
P=pathlib.Path(__file__).parent
s=(P.parent/"round-4/gen.py").read_text()
a=s.index('BASE="""');b=s.index("def go(n)")
new='''BASE="""A finished, award-quality portfolio page for a senior software engineer, drawn as a beautifully designed assembly manual. One flat front-on image: a large desktop page on the left (about 72% of the width) and the same page recomposed for a phone on the right, on plain mid-grey. Clean black line drawing on white, flat, bold modern sans-serif lettering, thin dashed axis lines, ONE accent colour. Calm: big simple parts, generous white space, comfortable reading size, no text over artwork, pointer lines never cross. No gradients, glow, 3D render, real logos, people, extra icons or cards.
Every labelled part has a thin pointer line from the exact part to a short bold heading with one small plain sentence below it. The drawing of each part must show what its words say.
Use ONLY this text, spelled perfectly:
Top: "Your Name", "Senior full-stack engineer", "Work", "About", "Contact", "Download CV".
Large project: "Social publishing platform", "2019 to present". Its six labels: "Publishing" - "Queues and retries for 6 networks." / "Billing" - "First Paddle backend. Stripe moves over gradually." / "Data" - "PostgreSQL design. Elasticsearch search." / "Releases" - "Failed tests stop a release." / "Production" - "Find the cause. Repair the data." / "Team" - "Technical direction. 3 developers mentored."
Small project, clearly smaller, below: "Resume builder", "2020 to 2022". Its four labels: "Import" - "Reads an existing PDF." / "Edit" - "Live preview. Drag to reorder." / "Check" - "Finds gaps and spelling mistakes." / "Export" - "PDF or DOCX."
On the phone everything is one column with captions large enough to read; let the page run off the bottom edge rather than shrinking the text.
THE DRAWING: {extra}"""
C={
"1-megaphone":("","""Accent vivid orange. The large project is one classic megaphone pulled apart along a single long axis into six big parts, each with its label: the orange horn with six small sound lines (Publishing), a coin-shaped ring (Billing), a cylinder body opened to show tiny drawers (Data), a trigger with a safety catch (Releases), a battery held by a small spanner (Production), and three interlocking screws (Team). The small project is a fountain pen pulled apart into four parts: cap (Import), barrel with a small window (Edit), collar with a tiny gauge (Check), orange nib drawing a line (Export)."""),
"2-kit":("","""Accent cobalt blue. The large project is a model-kit frame, drawn straight and level, holding six large parts in two neat rows of three, each attached by small tabs: a paper plane, popped out of the frame and solid blue (Publishing), a coin (Billing), a small chest of drawers (Data), a gate (Releases), a bell with a spanner (Production), three linked rings (Team). The small project is a small frame with four parts in one row: a sheet entering a slot, movable strips on a page, a magnifier, and a finished page, the last one solid blue."""),
"3-bird":("","""Accent warm vermilion, linework deep navy on pure white. The large project is one elegant mechanical carrier pigeon, gently pulled apart, in fine but simple lines, each part labelled: two spread wings (Publishing), a coin-shaped joint in the neck (Billing), an open body shell with tiny drawers inside (Data), a latch on the leg holding a rolled message (Releases), a clockwork heart in solid vermilion with its winding key (Production), and a tail of three feathers (Team). The small project is a sheet of paper unfolding in four stages from left to right, ending as a crisp page with one vermilion corner."""),
}
'''
s=s[:a]+new+s[b:]
s=s.replace('prompt=BASE.replace("{extra}",ex)+idea','prompt=BASE.replace("{extra}",idea)')
(P/"gen.py").write_text(s)
