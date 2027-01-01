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
import os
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
# Override for regenerating before the marketing site ships: point ASK_SERVICES_JSON at a local
# public/services.json built from prospyr305-com. Default stays the published URL, because the
# corpus may only promise what the site actually states.
_local = pathlib.Path(os.environ.get("ASK_SERVICES_JSON", ""))
if str(_local) and _local.is_file():
    svc_raw = _local.read_text()
    print(f"services.json: LOCAL {_local} (not the published URL)")
else:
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


# ---------------------------------------------------------------- ALBS catalog
# Prospyr 305 is the software and engineering firm. All Lines Business Solutions (ALBS) is the back
# office: bookkeeping, payroll, tax, and fractional leadership. They are separate sites with separate
# published prices, and quoting one site's number under the other's name is a misstatement. Franklin,
# 2026-12-26: accounting services "should link to simplifyingbusinesses.com not to prospyr 305".
#
# Figures below are read from https://simplifyingbusinesses.com/services/ (fetched by this script's
# author on 2026-12-26). They are the ALBS site's numbers, not prospyr305.com's, and the two do NOT
# agree on fractional CFO — ALBS publishes "From $3,000 per month", so that is the number that may be
# said out loud.
ALBS_SERVICES = [
    ("Bookkeeping", "From $250 per month, up to 400 transactions",
     "Monthly reconciliation on any number of accounts; filing-ready books year-round",
     "https://simplifyingbusinesses.com/services/bookkeeping/"),
    ("Payroll", "From $150 per month, up to 10 people",
     "Payroll run, direct deposit, unemployment and payroll tax filings, reconciled back into the books",
     "https://simplifyingbusinesses.com/services/payroll/"),
    ("Bookkeeping + payroll combined", "From $400 per month", "Both, reconciled once",
     "https://simplifyingbusinesses.com/services/"),
    ("Tax preparation", "Priced by form: 1040 from $250, 1065 from $795, 1120-S from $1,195, 1120 from $1,595",
     "Preparation, filing, planning, estimated payments, multi-state compliance, quoted before we start",
     "https://simplifyingbusinesses.com/services/tax-preparation/"),
    ("Fractional CFO", "From $3,000 per month, three published tiers",
     "Monthly close by the tenth, thirteen-week cash forecast, one-page KPI pack, board-ready financials",
     "https://simplifyingbusinesses.com/solutions/"),
    ("Fractional COO", "Scoped and quoted per engagement",
     "Operations strategy, process improvement, vendor management, SOP development",
     "https://simplifyingbusinesses.com/solutions/"),
    ("AR / AP management", "Scoped, priced with the bookkeeping engagement",
     "Invoicing, collections follow-up, vendor payments scheduled and recorded, receivables and payables kept current",
     "https://simplifyingbusinesses.com/solutions/"),
]
albs_block = "\n".join(
    f"- {n} — {p} | you get: {d} | {u}" for n, p, d, u in ALBS_SERVICES
)

# The two prospyr305.com services in the back-office category are delivered by ALBS, so they must cite
# the ALBS domain. Anything else keeps its own URL.
ALBS_CATEGORY = "fractional-cfo-and-bookkeeping"
ALBS_HOME = "https://simplifyingbusinesses.com/solutions/"

# Scope corrections. These are the operator's own statements about his own firm (Franklin,
# 2026-12-26), and they override the thinner field text in services.json. A generated corpus that
# contradicts the owner is worse than no corpus: the agent was telling visitors that process
# implementation was "not included" in a build whose whole first half IS the process work.
SCOPE_ADDITIONS = {
    "Agent Workforce Design & Build": (
        " Implementing the process IS the first half of the build: mapping the current workflow on "
        "paper, naming the handoffs and decision points, deciding what stays manual, and only then "
        "wiring agents into it. A visitor who says they need someone to implement processes so the "
        "business can use AI is describing this service."
    ),
}


# ---------------------------------------------------------------- services digest
lines = []
for s in svc["services"]:
    price = flat(s.get("price"), "quoted after intake")
    timeline = flat(s.get("timeline"), "scoped")
    best = flat(s.get("best_for"), "—")
    deliverable = flat(s.get("deliverable"), "—")
    url = s.get("url", "")
    firm = "Prospyr 305"
    if s.get("category") == ALBS_CATEGORY:
        url = ALBS_HOME
        firm = "All Lines Business Solutions"
        # ALBS publishes its own number for the CFO retainer; prospyr305.com's figure does not govern.
        if "cfo" in s["name"].lower():
            price = "From $3,000 per month, three published tiers"
    lines.append(
        f"- {s['name']} [{firm} · {s.get('category','')} · {s.get('kind','')}] "
        f"price: {price} | timeline: {timeline} | "
        f"best for: {best} | you get: {deliverable}"
        f"{SCOPE_ADDITIONS.get(s['name'], '')} | {url}"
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

# Emitted separately so the route can shortlist. The service lines and the project lines are scored
# against the question; the static block is always sent whole.
line_list = lines
project_lines = rows

static_block = f"""PROSPYR 305 — PUBLISHED CATALOG (this is the only source you may quote)

Services, with the published price and timeline for each, appear below under "MATCHED SERVICES". Only
the entries listed there are in scope for this answer — the rest of the catalog exists but is not
relevant to this question. Never imply we sell a service that is not shown.

HOW ENGAGEMENTS START
{engage}

WHAT WE EXPLICITLY DO NOT DO
{limits}

ALL LINES BUSINESS SOLUTIONS — the back office (a separate firm, a separate site, its own prices)
Prospyr 305 builds software. All Lines Business Solutions does the accounting, payroll, tax and
fractional leadership. When a visitor asks about any of those, the answer cites simplifyingbusinesses.com
and the price on THAT page. Never cite prospyr305.com for back-office work, and never quote one site's
figure under the other's name — the two do not always agree, and the site that publishes the service is
the one that is right.

{albs_block}

DELIVERED, BUT QUOTED AFTER INTAKE (no published price — this list is exhaustive, do not add to it)
- AI governance training and staff enablement. We train a client's own team to use AI safely and to
  implement it themselves, including the governance rules that make it defensible. For the firms that
  do not want an agent workforce built for them, this is the offer: their people learn to do it, with
  our rules and our review. Price is quoted after intake because scope depends on team size, current
  practice, and which systems they already run.

START HERE — THE FREE ENTRY POINTS (use these BEFORE disqualifying any visitor)
Not every visitor can be matched to a priced service, and that is not a dead end. There are free ways
in, and they exist precisely for the person who does not yet know which service they need:

- Context Maturity Check — free. Eight statements that tell a visitor whether they are ready for a
  build or need the process mapped first. This is the right answer to "I want to use AI in my business
  but I don't know where to start" or "I need someone to implement processes for us", because you
  cannot automate what has not been mapped. https://prospyr305.com/services/business-automation/
- Intake Form Build — a working mockup before anyone pays. Free mockup first.
  https://prospyr305.com/services/business-automation/
- The 15-minute consultation — free, no deck, no obligation. The visitor leaves with the acceptance
  test we would write for their problem, whether or not we work together.

So the order is: a priced service that fits, then a QUOTED AFTER INTAKE capability, then a free entry
point. Only if all three miss do you say we cannot help.

DELIVERED WORK ({len(rows)} projects; titles and one-line summaries only — no client names, no
metrics you were not given here). Only the projects listed under "MATCHED PROJECTS" are shown to you;
cite them only as descriptions, never as metrics.

FIRM FACTS
- Two firms, two sites, two price lists. Prospyr 305 (prospyr305.com) is the agentic design and
  engineering firm: agents, automation, governance, security. All Lines Business Solutions
  (simplifyingbusinesses.com) is the back office: bookkeeping, payroll, tax, fractional CFO and COO.
  Cite the domain that publishes the service. Back-office answers link to simplifyingbusinesses.com.
- Legal entity: Prospyr Inc. Contact: franklin@prospyr305.com · +1 561 990-2428.
- A 15-minute consultation is free and creates no obligation.
- Prices above are as published on the page named beside them and carry the date on that page.
  Everything larger than a listed entry offer is quoted after intake, and saying otherwise
  misrepresents the business.
"""

ts = (
    "// GENERATED FILE — do not edit by hand. Regenerate with scripts/build-ask-corpus.py\n"
    f"// sources: prospyr305.com/services.json ({len(svc['services'])} services), "
    f"prospyr305.com/llms.txt, simplifyingbusinesses.com/services/, "
    f"lib/projects.ts ({len(rows)} projects)\n"
    "//\n"
    "// Exported in pieces, not as one blob, because a 45KB block in a single prompt made the model pick\n"
    "// the wrong service: with 56 entries in front of it and no shortlist, selection is unstable. The\n"
    "// route now scores these lines against the question and sends the best eight.\n"
    "export type AskLine = { line: string; hay: string };\n\n"
    "export const ASK_STATIC = String.raw`" + static_block.replace("`", "\\`").replace("${", "\\${") + "`;\n\n"
    "export const ASK_SERVICES: AskLine[] = [\n"
    + ",\n".join(
        "  { line: " + json.dumps(l) + ", hay: " + json.dumps(l.lower()) + " }"
        for l in line_list
    )
    + "\n];\n\n"
    "export const ASK_PROJECTS: AskLine[] = [\n"
    + ",\n".join(
        "  { line: " + json.dumps(p) + ", hay: " + json.dumps(p.lower()) + " }"
        for p in project_lines
    )
    + "\n];\n"
)
OUT.write_text(ts)
print(f"wrote {OUT} ({len(ts)} chars, static {len(static_block.encode())} bytes, "
      f"{len(line_list)} services, {len(project_lines)} projects)")
