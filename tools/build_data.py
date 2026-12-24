#!/usr/bin/env python3
"""Build the site's data files from the project's own sources.

Reads the Persian markdown documents, data/opportunities.csv, data/targets.csv,
data/discovered_jobs.csv and the IND sponsor register, and writes:

  site/assets/generated.js   content for the site (tasks, opportunities, targets, docs ...)
  site/assets/sponsors.js    IND recognised sponsors (loaded lazily by the site)

Run after changing any source file:

  python3 site/tools/build_data.py

Standard library only. Nothing here calls the network.
"""
import csv
import gzip
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
SITE = HERE.parent
OUT = SITE / "assets" / "generated.js"
OUT_SP = SITE / "assets" / "sponsors.js"

FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹"
PRIO = {"فوری": "P0", "مهم": "P1", "متوسط": "P2", "اختیاری": "P3"}
STATUS = {"انجام‌شده": "done", "انجام‌نشده": "todo", "در جریان": "doing", "مسدود": "blocked"}
CODE_LETTER = {
    "ارزیابی": "A", "بازار": "B", "رزومه": "C", "لینکدین": "D", "اتوماسیون": "E",
    "درخواست": "F", "مهارت": "G", "مصاحبه": "H", "مهاجرت": "I", "پروژه": "P",
}
# (phase, week hint or None). Phase 1 = weeks 1-2, 2 = weeks 3-4, 3 = weeks 5-8, 4 = week 9+.
PHASE = {
    "A01": (1, 1), "A02": (1, 2), "A03": (2, 2),
    "B01": (1, 1), "B02": (1, 1), "B03": (3, None), "B04": (3, None), "B05": (1, None),
    "C01": (1, 1), "C08": (1, 1), "C02": (1, 1), "C03": (1, 1), "C04": (1, 2), "C05": (1, 1),
    "C06": (3, None), "C07": (4, None),
    "D01": (1, 1), "D02": (1, 1), "D03": (1, 2), "D04": (1, 2), "D05": (3, None),
    "D06": (2, 4), "D07": (1, 2),
    "E01": (1, 1), "E02": (1, 1), "E03": (2, None), "E04": (2, None),
    "F01": (1, 1), "F02": (1, 1), "F03": (1, 1), "F04": (1, 2), "F05": (1, 2), "F06": (1, 2),
    "F07": (1, 2), "F08": (2, 3), "F09": (2, 3), "F10": (2, 3), "F11": (3, None), "F12": (1, 2),
    "F13": (1, None), "F14": (1, None), "F15": (1, None),
    "G01": (1, 1), "G02": (2, 3), "G03": (2, 4), "G04": (4, None), "G05": (2, 3), "G06": (3, None),
    "G07": (3, None), "G08": (3, None), "G09": (5, None),
    "H01": (2, 2), "H02": (2, 4), "H03": (2, 4), "H04": (3, None), "H05": (3, None), "H06": (3, None),
    "I01": (1, 1), "I02": (1, 2), "I03": (1, 1), "I04": (3, None),
    "P01": (1, None), "P02": (2, None),
}
# Which application task is closed by which opportunity row.
OPP = {
    "F01": "NL-01", "F02": "NL-02", "F03": "DE-01", "F04": "DE-03", "F05": "DE-02",
    "F06": "DE-04", "F07": "DE-05", "F08": "NL-04", "F09": "DE-06", "F10": "DE-07", "F11": "NL-03",
}
LAYER1 = ["NL-01", "NL-02", "DE-01", "DE-03", "DE-02", "DE-04", "DE-05"]
LAYER2 = ["NL-04", "DE-06", "NL-03", "DE-07", "NL-05"]
LAYER3 = ["DE-08", "NL-06", "NL-07", "DE-10"]
FIELD = {
    "محل و نوع همکاری": "work", "حقوق": "salary", "ویزا و جابه‌جایی": "visa", "تاریخ آگهی": "posted",
    "چه می‌خواهند": "wants", "چه دارید": "have", "چه کم دارید": "miss", "زاویه‌ی درخواست": "angle",
}
DOC_TITLE = {
    "README.md": "راهنمای پروژه", "profile-facts.md": "واقعیت‌های تأییدشده",
    "01-assessment-and-positioning.fa.md": "۰۱ · ارزیابی پروفایل و جایگاه‌یابی",
    "02-market-and-visa-intelligence.fa.md": "۰۲ · بازار کار و ویزا",
    "03-opportunities.fa.md": "۰۳ · فرصت‌های فعال",
    "04-backlog.fa.md": "۰۴ · بک‌لاگ",
    "05-weekly-plan-and-tracking.fa.md": "۰۵ · برنامه‌ی هفتگی و پیگیری",
    "06-ai-tools-and-discovery.fa.md": "۰۶ · ابزارها و کشف آگهی",
    "REVIEW-resume-linkedin-github.fa.md": "بازبینی رزومه، GitHub و لینکدین",
    "SOURCES.md": "فهرست منابع",
    "resumes/Mohammad_Jalili_Resume_v12-draft.md": "رزومه‌ی v12 (پیش‌نویس)",
    "resumes/RESUME-CHANGE-LOG.fa.md": "فهرست تغییرات رزومه",
    "resumes/cover-notes.md": "یادداشت‌های همراه درخواست",
    "resumes/outreach-templates.md": "قالب‌های پیام",
    "resumes/metrics-playbook.fa.md": "دفاع از اعداد رزومه",
    "linkedin/LinkedIn-draft.md": "پیش‌نویس لینکدین",
    "weekly/log.md": "یادداشت هفتگی",
}


def fa_to_en(s):
    return s.translate(str.maketrans(FA_DIGITS, "0123456789"))


def to_int(s):
    m = re.search(r"\d+", fa_to_en(s or ""))
    return int(m.group()) if m else None


def split_row(line):
    line = line.strip()
    if line.startswith("|"):
        line = line[1:]
    if line.endswith("|"):
        line = line[:-1]
    return [c.strip().replace("\\|", "|") for c in re.split(r"(?<!\\)\|", line)]


def is_sep(line):
    return re.fullmatch(r"\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?", line.strip()) is not None


def parse_tables(md):
    """All markdown tables as {heading, headers, rows}; heading = nearest '#' line above."""
    tables, heading, lines, i = [], "", md.splitlines(), 0
    while i < len(lines):
        ln = lines[i]
        if ln.startswith("#"):
            heading = ln.lstrip("#").strip()
        elif ln.strip().startswith("|") and i + 1 < len(lines) and is_sep(lines[i + 1]):
            headers, rows = split_row(ln), []
            i += 2
            while i < len(lines) and lines[i].strip().startswith("|"):
                if not is_sep(lines[i]):
                    rows.append(split_row(lines[i]))
                i += 1
            tables.append({"heading": heading, "headers": headers, "rows": rows})
            continue
        i += 1
    return tables


def parse_backlog(md):
    tasks = []
    for sec in re.split(r"^## ", md, flags=re.M)[1:]:
        title, _, body = sec.partition("\n")
        title = title.strip()
        m = re.match(r"محور ([A-Z]) \(Workstream [A-Z]\): (.+)", title)
        if m:
            letter, name = m.group(1), m.group(2)
        elif title == "مدیریت پروژه":
            letter, name = "P", "مدیریت پروژه"
        else:
            continue
        for t in parse_tables("## " + title + "\n" + body):
            for r in t["rows"]:
                if len(r) < 8:
                    continue
                cells = (r + [""] * 8)[:8]
                cm = re.search(r"\(([\u0600-\u06FF]+)-(\d{2})(?:، ([^)]+))?\)", cells[0])
                if not cm:
                    continue
                kind = cm.group(3) or ""
                recurring = {"هفتگی": "weekly", "ماهانه": "monthly",
                             "تکرارشونده": "recurring", "قاعده": "rule"}.get(kind)
                code = CODE_LETTER[cm.group(1)] + fa_to_en(cm.group(2))
                deps = []
                for dm in re.finditer(r"([\u0600-\u06FF]+)-(\d{2})(?: تا (\d{2}))?", cells[4]):
                    L = CODE_LETTER.get(dm.group(1))
                    if not L:
                        continue
                    a = int(fa_to_en(dm.group(2)))
                    b = int(fa_to_en(dm.group(3))) if dm.group(3) else a
                    deps += [f"{L}{n:02d}" for n in range(a, b + 1)]
                phase, week = PHASE.get(code, (3, None))
                tasks.append({
                    "code": code, "ws": letter, "title": cm.group(0)[1:-1].split("،")[0],
                    "name": cells[0][:cm.start()].strip(), "desc": cells[1], "prio": PRIO.get(cells[2], "P2"),
                    "mins": to_int(cells[3]) or 30, "prereq": cells[4], "deps": deps, "output": cells[5],
                    "doneWhen": cells[6], "initial": STATUS.get(cells[7], "todo"), "recurring": recurring,
                    "phase": phase, "week": week, "opp": OPP.get(code),
                })
    return tasks


def company_in(company, text):
    """Whole-word, case-insensitive match of a company name inside a CSV company field."""
    return re.search(r"(?<![a-z0-9])" + re.escape(company.lower()) + r"(?![a-z0-9])", text.lower()) is not None


def parse_opportunities(root):
    with open(root / "data" / "opportunities.csv", encoding="utf-8", newline="") as f:
        opps = list(csv.DictReader(f))
    md = (root / "03-opportunities.fa.md").read_text(encoding="utf-8")
    by_id = {o["id"]: o for o in opps}
    layers = {}
    for lid, ids in ((1, LAYER1), (2, LAYER2), (3, LAYER3)):
        for i, oid in enumerate(ids):
            layers[oid] = lid
    for o in opps:
        o["layer"] = layers.get(o["id"], 4)
        o["score"] = to_int(o["score"])
        o["d"] = {}
    # Detail tables of the first layer: one "فیلد | مقدار" table per ad.
    for t in parse_tables(md):
        m = re.match(r"(\d+)\. شرکت (.+?)،", t["heading"])
        if not (m and t["headers"][:1] == ["فیلد"]):
            continue
        company = m.group(2).strip()
        row = int(fa_to_en(m.group(1)))
        oid = LAYER1[row - 1] if 0 < row <= len(LAYER1) else None
        if not oid:
            for o in opps:
                if company_in(company, o["company"]):
                    oid = o["id"]
        if not oid:
            continue
        for r in t["rows"]:
            if len(r) >= 2 and r[0] in FIELD:
                by_id[oid]["d"][FIELD[r[0]]] = r[1]
    # Layer 2 and 3 tables carry a short note per ad.
    for t in parse_tables(md):
        if not re.match(r"^لایه\S*\s*(دوم|سوم)", t["heading"]):
            continue
        idx = t["headers"].index("یادداشت") if "یادداشت" in t["headers"] else (
            t["headers"].index("چرا نه الان") if "چرا نه الان" in t["headers"] else None)
        if idx is None:
            continue
        for r in t["rows"]:
            if len(r) <= idx:
                continue
            company = re.sub(r"^شرکت ", "", r[1].split("،")[0]).strip()
            for o in opps:
                if company_in(company, o["company"]):
                    o["d"]["note"] = r[idx]
    return opps


def parse_targets(root):
    with open(root / "data" / "targets.csv", encoding="utf-8", newline="") as f:
        rows = list(csv.DictReader(f))
    out = []
    for r in rows:
        sp = r["ind_sponsor_nl_register_2026-12-01"] or ""
        out.append({
            "company": r["company"], "country": r["country"], "category": r["category"],
            "sponsor": "yes" if sp.startswith("Y") else ("no" if sp.startswith("N") else "na"),
            "sponsorText": sp, "signal": r["hiring_signal_seen"], "priority": to_int(r["priority_1_top"]) or 3,
            "note": r["note"],
        })
    return out


def parse_discovered(root):
    with open(root / "data" / "discovered_jobs.csv", encoding="utf-8", newline="") as f:
        return [{"seen": r["first_seen"], "country": r["country"], "board": r["board"], "title": r["title"],
                 "company": r["company"], "location": r["location"], "url": r["url"]}
                for r in csv.DictReader(f)]


def parse_sources(md):
    out = []
    for ln in md.splitlines():
        m = re.match(r"منبع (\d+)(?: \(([^)]*)\))?\. (.*?) برچسب: (.*?)\.? لینک: `(https?://[^`]+)`", ln.strip())
        if m:
            out.append({"n": int(m.group(1)), "about": m.group(3).strip(), "tag": m.group(4).strip(),
                        "url": m.group(5)})
    return out


def read_docs(root):
    docs = []
    for rel, title in DOC_TITLE.items():
        p = root / rel
        if p.exists():
            docs.append({"id": rel, "title": title, "md": p.read_text(encoding="utf-8")})
    return docs


# Tables the site shows as structured content: key -> (doc, fragment of the heading above the table).
TABLES = {
    "tiers": ("01-assessment-and-positioning.fa.md", "سه سطح"),
    "demand": ("01-assessment-and-positioning.fa.md", "در برابر خواسته"),
    "titles": ("01-assessment-and-positioning.fa.md", "ماتریس عنوان"),
    "skillGaps": ("01-assessment-and-positioning.fa.md", "شکاف مهارت"),
    "weeklyBlocks": ("05-weekly-plan-and-tracking.fa.md", "معمولی"),
    "firstFourWeeks": ("05-weekly-plan-and-tracking.fa.md", "چهار هفته"),
    "kpiTargets": ("05-weekly-plan-and-tracking.fa.md", "شاخص"),
    "rejectionPatterns": ("05-weekly-plan-and-tracking.fa.md", "الگوی رد"),
    "portfolioOptions": ("05-weekly-plan-and-tracking.fa.md", "نمونه‌کار"),
    "visaCompare": ("02-market-and-visa-intelligence.fa.md", "دو کشور"),
    "salaries": ("02-market-and-visa-intelligence.fa.md", ". حقوق"),
    "specialties": ("02-market-and-visa-intelligence.fa.md", "تخصص"),
    "toolStack": ("06-ai-tools-and-discovery.fa.md", "پشته"),
    "applicationFlow": ("06-ai-tools-and-discovery.fa.md", "جریان درخواست"),
    "metricsEvidence": ("resumes/metrics-playbook.fa.md", "از کجا شاهد"),
    "metricsClaims": ("resumes/metrics-playbook.fa.md", "هشت ادعای"),
    "linkedinNow": ("linkedin/LinkedIn-draft.md", "looks like today"),
}


def resolve_tables(docs):
    out = {}
    for key, (doc_id, frag) in TABLES.items():
        doc = next((d for d in docs if d["id"] == doc_id), None)
        table = next((t for t in parse_tables(doc["md"]) if frag in t["heading"]), None) if doc else None
        if table is None:
            sys.exit(f"table '{key}' not found in {doc_id} (heading fragment '{frag}')")
        out[key] = table
    return out


def main():
    read = lambda p: (ROOT / p).read_text(encoding="utf-8")
    backlog = read("04-backlog.fa.md")
    tasks = parse_backlog(backlog)
    missing = sorted(set(PHASE) - {t["code"] for t in tasks})
    if missing:
        sys.exit(f"tasks in PHASE not found in the backlog: {missing}")

    facts = parse_tables(read("profile-facts.md"))
    review = parse_tables(read("REVIEW-resume-linkedin-github.fa.md"))
    sources = parse_sources(read("SOURCES.md"))
    opps = parse_opportunities(ROOT)
    with gzip.open(ROOT / "data" / "ind-register-work-2026-12-01.tsv.gz", "rt", encoding="utf-8") as f:
        sponsors = "".join(f.readlines()[1:]).strip("\n")

    data = {
        "built": __import__("datetime").date.today().isoformat(),
        "startDate": "2026-12-23",
        "tasks": tasks,
        "tables": resolve_tables(read_docs(ROOT)),
        "opportunities": opps,
        "targets": parse_targets(ROOT),
        "discovered": parse_discovered(ROOT),
        "facts": facts,
        "review": review,
        "sources": sources,
        "docs": read_docs(ROOT),
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(
        "/* Generated by site/tools/build_data.py. Do not edit by hand; edit the sources "
        "and run the script. */\nwindow.IJS_GENERATED = "
        + json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/") + ";\n",
        encoding="utf-8")
    OUT_SP.write_text(
        "/* IND public register of recognised sponsors (work), snapshot 2026-12-01. "
        "Generated by site/tools/build_data.py. */\nwindow.IJS_SPONSORS = "
        + json.dumps(sponsors, ensure_ascii=False) + ";\n", encoding="utf-8")
    print(f"tasks {len(tasks)} · opportunities {len(opps)} · targets {len(data['targets'])} · "
          f"discovered {len(data['discovered'])} · docs {len(data['docs'])} · sources {len(sources)} · "
          f"fact tables {len(facts)} · review tables {len(review)}")
    print(f"{OUT.relative_to(ROOT)} {OUT.stat().st_size // 1024} KB · "
          f"{OUT_SP.relative_to(ROOT)} {OUT_SP.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
