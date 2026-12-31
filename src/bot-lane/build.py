"""Gộp template, ảnh và three.js thành site/bot-lane.html (một file). Chạy: python3 src/bot-lane/build.py"""
import base64, json, pathlib, re
here = pathlib.Path(__file__).resolve().parent
uri = {p.stem: "data:image/webp;base64," + base64.b64encode(p.read_bytes()).decode() for p in (here / "img").glob("*.webp")}
html = (here / "template.html").read_text()
html = re.sub(r"\{\{([\w-]+)\}\}", lambda m: uri[m[1]], html)
icons = {k: v for k, v in uri.items() if k not in ("h-kaisa0", "h-thresh0")}
html = html.replace("/*ICONS*/", "const IMG=" + json.dumps(icons) + ";")
html = html.replace("/*THREE*/", (here / "three.min.js").read_text().replace("</script", "<\\/script"))
html = html.replace("/*MAP*/", (here / "map.js").read_text())
out = here.parents[1] / "site" / "bot-lane.html"
out.write_text(html)
print(out, round(len(html.encode()) / 1024), "KB")
