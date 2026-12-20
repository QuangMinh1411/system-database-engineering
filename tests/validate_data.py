"""Kiểm tra tính toàn vẹn của dữ liệu từ tracker gốc, không cần thư viện."""
import json
from pathlib import Path
p = Path(__file__).resolve().parents[1]
s = (p / "assets/roadmap-data.js").read_text(encoding="utf-8")
data = json.loads(s.split("window.ROADMAP_DATA = ", 1)[1].strip().removesuffix(";"))
quarters, months, weeks, details, catalog = (data[k] for k in ("QUARTERS","MONTHS","WEEKS_META","WEEKLY_DETAILS","READING_CATALOG"))
assert len(quarters) == 5 and len({q["id"] for q in quarters}) == 5
assert len(months) == 14 and len({m["id"] for m in months}) == 14
assert [w["w"] for w in weeks] == list(range(1, 61))
assert len(details) == 60 and sum(len(d["days"]) for d in details.values()) == 420
assert len(catalog) == 15
for w in weeks:
    assert w["q"] in {q["id"] for q in quarters}
    assert w["m"] in {m["id"] for m in months}
    d = details[str(w["w"])]
    assert len(d["days"]) == 7 and d["readings"]
    for day in d["days"]:
        assert all(day[k] for k in ("title","objective","exercise"))
assert len({a["id"] for q in quarters for a in q["assessments"]}) == 15
assert all(m["deliverables"] and m["dod"] for m in months)
for f in ("index.html","assets/styles.css","assets/app.js",".nojekyll"):
    assert (p/f).exists(), f
print("PASS: 5 quý, 14 tháng, 60 tuần, 420 ngày, 15 tài liệu, 15 tiêu chí quý.")
