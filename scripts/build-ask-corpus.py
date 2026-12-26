#!/usr/bin/env python3
"""Generate lib/ask-corpus.ts — the grounding corpus for the /ask agent.

Source of truth, in this order:
  - https://prospyr305.com/services.json   (56 published services: price, timeline, deliverable, url)
  - https://prospyr305.com/llms.txt        (how the firm describes itself to agents)
  - lib/projects.ts                        (26 delivered projects: title, tagline, category, domains)

Why a generated digest instead of retrieval: the corpus is ~15KB. Stuffing it beats building a vector
index for it, and "don't search as theatre" applies — a RAG layer over fifteen kilobytes is a liability
with a bill attached. Regenerate with this script when the catalog changes; never hand-edit the output.

Hard rules encoded here (not in the prompt alone):
  - Only services present in services.json may be named or priced.
  - No client names, no testimonials, no certifications, no invented timelines.
  - scope_limits and how_to_engage are carried verbatim, because they are the refusal material.
"""
import json
import re
import subprocess
import sys
import pathlib

REPO = pathlib.Path("/root/franklin-portfolio")
OUT = REPO / "lib" / "ask-corpus.ts"


def fetch(url, dest):
    r = subprocess.run(["curl", "-sS", "-m", "30", "-o", str(dest), "-w", "%{http_code}", url],
                       capture_output=True, text=True)
    code = r.stdout.strip()
    if code != "200":
        print(f"FAILED {url} -> {code}")
        sys.exit(1)
    return dest.read_text()


tmp = pathlib.Path("/tmp")
svc_raw = fetch("https://prospyr305.com/services.json", tmp / "ask-services.json")
llms = fetch("https://prospyr305.com/llms.txt", tmp / "ask-llms.txt")
svc = json.loads(svc_raw)

print(f"services.json: {len(svc['services'])} services, {len(svc['services'])} entries")
print(f"llms.txt: {len(llms)} bytes")

def flat(v, fallback=""):
    """price is an object ({display, amount_usd, unit}), the rest are strings or null."""
    if isinstance(v, dict):
        return str(v.get("display") or fallback).strip()
    if v is None:
        return fallback
    return str(v).replace("\n", " ").strip()


# ---------------------------------------------------------------- services digest
lines = []
for s in svc["services"]:
    price = flat(s.get("price"), "quoted after intake")
    timeline = flat(s.get("timeline"), "scoped")
    best = flat(s.get("best_for"), "—")
    deliverable = flat(s.get("deliverable"), "—")
    lines.append(
        f"- {s['name']} [{s.get('category','')} · {s.get('kind','')}] "
        f"price: {price} | timeline: {timeline} | "
        f"best for: {best} | you get: {deliverable} | {s.get('url','')}"
    )
services_block = "\n".join(lines)

engage = "\n".join(f"{e['step']}. {e['detail']}" for e in svc.get("how_to_engage", []))
limits = "\n".join(f"- {x}" for x in svc.get("scope_limits", []))

# ---------------------------------------------------------------- projects digest
src = (REPO / "lib" / "projects.ts").read_text()
n_slug = src.count("slug:")
objs = re.findall(r"\{\s*slug:\s*'([^']+)',(.*?)\n  \},", src, re.S)
rows = []
for slug, body in objs:
    def grab(field):
        m = re.search(rf"{field}:\s*'((?:[^'\\]|\\.)*)'", body)
        return m.group(1).replace("\\'", "'") if m else ""
    title = grab("title")
    tagline = grab("tagline")
    cat = grab("category")
    tier = grab("tier")
    domains = re.search(r"domains:\s*\[([^\]]*)\]", body)
    doms = ", ".join(re.findall(r"'([^']+)'", domains.group(1))) if domains else ""
    if title:
        rows.append(f"- {title} ({cat}{', ' + tier if tier else ''}) — {tagline} [{doms}]")

print(f"projects.ts: {n_slug} slug: occurrences, {len(rows)} parsed")
if len(rows) == 0:
    print("FAILED: no projects parsed — refusing to write a corpus without them")
    sys.exit(1)

projects_block = "\n".join(rows)

corpus = f"""PROSPYR 305 — PUBLISHED CATALOG (this is the only source you may quote)

Services, with the published price and timeline for each. If a service is not on this list, we do not
sell it and you may not imply that we do.

{services_block}

HOW ENGAGEMENTS START
{engage}

WHAT WE EXPLICITLY DO NOT DO
{limits}

DELIVERED WORK ({len(rows)} projects; titles and one-line summaries only — no client names, no
metrics you were not given here)
{projects_block}

FIRM FACTS
- Prospyr 305 is an agentic design and engineering firm in West Palm Beach, Florida.
- Legal entity: Prospyr Inc. Contact: franklin@prospyr305.com · +1 561 990-2428.
- A 15-minute consultation is free and creates no obligation.
- Prices above are as published at prospyr305.com and carry the date on the page. Everything larger
  than a listed entry offer is quoted after intake, and saying otherwise misrepresents the business.
"""

ts = (
    "// GENERATED FILE — do not edit by hand. Regenerate with scripts/build-ask-corpus.py\n"
    f"// sources: prospyr305.com/services.json ({len(svc['services'])} services), "
    f"prospyr305.com/llms.txt, lib/projects.ts ({len(rows)} projects)\n"
    "export const ASK_CORPUS = String.raw`" + corpus.replace("`", "\\`").replace("${", "\\${") + "`;\n\n"
    "export const ASK_CORPUS_BYTES = " + str(len(corpus.encode())) + ";\n"
    "export const ASK_SERVICE_COUNT = " + str(len(svc["services"])) + ";\n"
    "export const ASK_PROJECT_COUNT = " + str(len(rows)) + ";\n"
)
OUT.write_text(ts)
print(f"wrote {OUT} ({len(ts)} chars, corpus {len(corpus.encode())} bytes)")
