"""Merge GitHub work items with written paragraphs into src/data/work.json.

Usage: python3 scripts/build-work-data.py "<Resume Research dir>"
"""
import glob, json, os, sys

src = sys.argv[1]
items = json.load(open(os.path.join(src, "items.json")))
written = {}
for f in glob.glob(os.path.join(src, "batches", "out-*.json")):
    written.update(json.load(open(f)))

# Hand-edited résumé bullets that replace the generated ones.
OVERRIDES = {
    "screenpipe/screenpipe#5921": "Turned screenpipe chat into a home for coding agents: Claude Code, Codex and Cursor now work directly with the user’s recorded screen and audio.",
    "screenpipe/screenpipe#4554": "Brought real-time echo cancellation to screenpipe, cleaning speaker sound out of the microphone before transcription.",
    "screenpipe/screenpipe#3704": "Made screenpipe’s capture cache allocation-free, taking every frame from 16 heap allocations to zero by sharing frame metadata instead of copying it.",
    "screenpipe/screenpipe#5520": "Shielded the local server from malicious web pages and DNS rebinding attacks.",
    "screenpipe/screenpipe#2442": "Shipped Windows ARM64 builds, signing and installers alongside the x64 release.",
    "screenpipe/screenpipe#2670": "Made fresh installs show their first captured frame right away by moving speech-model downloads off the startup path.",
    "mediar-ai/terminator#39": "Opened Terminator to JavaScript and Python developers with Node.js and Python SDKs for finding, driving and capturing UI elements.",
    "mediar-ai/terminator#69": "Took Terminator’s desktop automation engine to Linux.",
    "mediar-ai/terminator#363": "Made Terminator’s CLI a one-command npm install that delivers the right native binary for Linux, macOS or Windows.",
    "mediar-ai/terminator#61": "Delivered accurate UI-element screenshots across monitors with different display scaling.",
    "mediar-ai/terminator#350": "Kept the MCP server alive through crashes on Windows by fixing its restart wrapper.",
}

out, missing = [], []
for it in items:
    w = written.get(it["id"])
    if not w:
        missing.append(it["id"])
        continue
    out.append({
        "id": it["id"],
        "kind": it["kind"],
        "repo": it["repo"],
        "number": it.get("number"),
        "date": it["date"],
        "url": it["url"],
        "commits": len(it["commits"]),
        "role": "mediar" if it["repo"].startswith("mediar-ai/") else "screenpipe",
        "area": w["area"],
        "weight": int(w["weight"]),
        "paragraph": w["paragraph"],
        "bullet": OVERRIDES.get(it["id"], w["bullet"]),
        "featured": it["id"] in OVERRIDES,
    })

dest = os.path.join(os.path.dirname(__file__), "..", "src", "data", "work.json")
json.dump(out, open(dest, "w"), ensure_ascii=False, indent=1)
print(f"{len(out)} items written; missing paragraphs: {missing or 'none'}")
