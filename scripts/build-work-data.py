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
    "screenpipe/screenpipe#5921": "Connected Claude Code, Codex and Cursor to screenpipe chat over the Agent Client Protocol, so each agent can work with the user’s locally recorded screen and audio.",
    "screenpipe/screenpipe#4554": "Added echo cancellation with WebRTC AEC3, using the speaker stream as the reference to clean the microphone track before transcription.",
    "screenpipe/screenpipe#3704": "Cut heap allocations in the capture hot cache from 16 per frame to zero by sharing frame metadata as Arc<str>.",
    "screenpipe/screenpipe#5520": "Locked down the local control server against hostile web pages and DNS rebinding.",
    "screenpipe/screenpipe#2442": "Shipped Windows ARM64 builds, signing and installers alongside the x64 release.",
    "screenpipe/screenpipe#2670": "Moved speech-model downloads off the startup path, so a fresh install shows its first captured frame while the models are still downloading.",
    "mediar-ai/terminator#39": "Wrote the Node.js and Python (PyO3) bindings for Terminator, letting developers find UI elements, drive them and take screenshots from either language.",
    "mediar-ai/terminator#69": "Added Linux support to Terminator’s desktop automation engine.",
    "mediar-ai/terminator#363": "Packaged the CLI so npm install -g terminator-cli installs the right native binary on Linux, macOS or Windows.",
    "mediar-ai/terminator#61": "Captured UI-element screenshots correctly across monitors with different display scales.",
    "mediar-ai/terminator#350": "Fixed the Windows wrapper that restarts the MCP server after a crash.",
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
        "title": it["title"],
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
