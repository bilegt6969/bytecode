"""Validate proofreading proposals and, with --apply, write the passing ones into a lessons file.

Usage:
  python3 apply.py LESSONS.json PROSE.json PROPOSALS.json [--apply] [--allow-code id,id,...]

A proposal is skipped if its id is unknown, its "old" is stale, it changes nothing, or it
changes, drops or reorders a `code` or **bold** segment. --allow-code lists ids whose code
changes a reviewer has checked and accepted.
"""
import json
import re
import sys

TOKEN = re.compile(r"`([^`]+)`|\*\*([^*]+)\*\*")


def segments(text):
    return [m.group(0) for m in TOKEN.finditer(text)]


def to_run(text):
    out, pos = [], 0
    for m in TOKEN.finditer(text):
        if m.start() > pos:
            out.append({"type": "text", "text": text[pos:m.start()]})
        out.append({"type": "code", "text": m.group(1)} if m.group(1) is not None else {"type": "strong", "text": m.group(2)})
        pos = m.end()
    if pos < len(text):
        out.append({"type": "text", "text": text[pos:]})
    return out


def main():
    lessons_path, prose_path, prop_path = sys.argv[1:4]
    apply = "--apply" in sys.argv
    allowed = set()
    if "--allow-code" in sys.argv:
        allowed = set(sys.argv[sys.argv.index("--allow-code") + 1].split(","))
    prose = {p["id"]: p for p in json.load(open(prose_path, encoding="utf-8"))}
    props = json.load(open(prop_path, encoding="utf-8"))
    ok = []
    for p in props:
        pid = p.get("id")
        why = None
        if pid not in prose:
            why = "unknown id"
        elif p["old"] != prose[pid]["text"]:
            why = "old text does not match"
        elif p["old"] == p["new"]:
            why = "no change"
        elif segments(p["old"]) != segments(p["new"]) and pid not in allowed:
            why = "code/bold segments changed"
        if why:
            print(f"SKIP {pid}: {why}")
        else:
            ok.append(p)
    print(f"{len(ok)} of {len(props)} proposals pass the checks")
    if not apply:
        return
    lessons = json.load(open(lessons_path, encoding="utf-8"))
    by_slug = {l["slug"]: l for l in lessons}
    for p in ok:
        slug, rest = p["id"].split("#")
        block_i, _, item_i = rest.partition(".")
        block = by_slug[slug]["blocks"][int(block_i)]
        if block["type"] == "heading":
            block["text"] = p["new"]
        elif block["type"] == "list":
            block["items"][int(item_i)] = to_run(p["new"])
        else:
            block["content"] = to_run(p["new"])
    with open(lessons_path, "w", encoding="utf-8") as f:
        json.dump(lessons, f, ensure_ascii=False, indent=2)
        f.write("\n")
    print(f"applied {len(ok)}")


main()
