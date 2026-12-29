import json,base64,pathlib
from drawings import A
P=pathlib.Path
t=P('template.html').read_text().replace('{{font}}',base64.b64encode(P('fonts/figtree-latin-wght-normal.woff2').read_bytes()).decode())
t=t.replace('{{content}}',json.dumps(json.loads(P('content.json').read_text()),ensure_ascii=False)).replace('{{img}}',json.dumps(A))
P('sample.html').write_text(t);print(len(t)//1024,'KB')
