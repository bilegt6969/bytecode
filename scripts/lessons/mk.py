"""Authoring helper for Bytecode lessons written in Python source form.

Text uses `code` and **bold** markup (not in headings: headings are plain text).
Python code blocks are executed when a lesson is built and their real output is
stored, so a lesson can never show output its code does not produce.
"""
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile

TOKEN = re.compile(r"`([^`]+)`|\*\*([^*]+)\*\*")


def inl(text):
    out, pos = [], 0
    for m in TOKEN.finditer(text):
        if m.start() > pos:
            out.append({"type": "text", "text": text[pos:m.start()]})
        if m.group(1) is not None:
            out.append({"type": "code", "text": m.group(1)})
        else:
            out.append({"type": "strong", "text": m.group(2)})
        pos = m.end()
    if pos < len(text):
        out.append({"type": "text", "text": text[pos:]})
    return out


def H(text):
    if "`" in text or "**" in text:
        raise SystemExit(f"headings are plain text, remove the markup: {text}")
    return {"type": "heading", "text": text}


def P(text):
    return {"type": "paragraph", "content": inl(text)}


def N(text):
    return {"type": "note", "content": inl(text)}


def L(items, ordered=False):
    return {"type": "list", "ordered": ordered, "items": [inl(i) for i in items]}


def T(head, rows):
    return {"type": "table", "head": [inl(h) for h in head], "rows": [[inl(c) for c in r] for r in rows]}


RUNNABLE = ("python", "cpp", "csharp")


class _Result:
    def __init__(self, returncode, stdout, stderr):
        self.returncode, self.stdout, self.stderr = returncode, stdout, stderr


def _run_cpp(code, stdin=None):
    """Compile with clang++ (C++17) and run. A compile error comes back as returncode 1 and
    stderr holding only the compiler's first 'error: ...' message, which is what a lesson shows."""
    with tempfile.TemporaryDirectory() as d:
        src, exe = os.path.join(d, "main.cpp"), os.path.join(d, "main")
        with open(src, "w", encoding="utf-8") as f:
            f.write(code)
        c = subprocess.run(["clang++", "-std=c++17", "-o", exe, src], capture_output=True, text=True, timeout=60)
        if c.returncode != 0:
            first = next((l for l in c.stderr.splitlines() if "error:" in l), c.stderr.strip())
            return _Result(1, "", first[first.index("error:"):] if "error:" in first else first)
        r = subprocess.run([exe], input=stdin or "", capture_output=True, text=True, timeout=10)
        return _Result(r.returncode, r.stdout, r.stderr)


def _dotnet():
    exe = shutil.which("dotnet") or os.path.expanduser("~/.dotnet/dotnet")
    if not os.path.exists(exe):
        raise SystemExit("C# lessons need the .NET 10 SDK (dotnet) to run their examples")
    return exe


def _run_csharp(code, stdin=None):
    """Build a .NET 10 file-based app and run it. A compile error comes back as returncode 1 and
    stderr holding only 'error CS....: message'; an uncaught exception keeps its
    'Unhandled exception. ...' line. Invariant culture keeps number formatting the same everywhere."""
    env = {**os.environ, "DOTNET_CLI_TELEMETRY_OPTOUT": "1", "DOTNET_NOLOGO": "1",
           "DOTNET_SYSTEM_GLOBALIZATION_INVARIANT": "1"}
    with tempfile.TemporaryDirectory() as d:
        src, out = os.path.join(d, "Program.cs"), os.path.join(d, "out")
        with open(src, "w", encoding="utf-8") as f:
            f.write(code)
        b = subprocess.run([_dotnet(), "build", src, "-o", out, "-v", "q", "-nologo", "-clp:NoSummary"],
                           capture_output=True, text=True, timeout=180, env=env)
        if b.returncode != 0:
            text = b.stdout + b.stderr
            m = re.search(r"error (CS\d+: [^\[\n]*)", text)
            return _Result(1, "", ("error " + m.group(1).strip()) if m else text.strip())
        dll = os.path.join(out, "Program.dll")
        r = subprocess.run([_dotnet(), dll], input=stdin or "", capture_output=True, text=True, timeout=20, env=env)
        err = r.stderr
        if r.returncode != 0:
            first = next((l for l in err.splitlines() if l.startswith("Unhandled exception.")), None)
            if first:
                err = first
        return _Result(r.returncode, r.stdout, err)


def _run(code, stdin=None, language="python"):
    if language == "cpp":
        return _run_cpp(code, stdin)
    if language == "csharp":
        return _run_csharp(code, stdin)
    return subprocess.run([sys.executable, "-c", code], input=stdin or "", capture_output=True, text=True, timeout=10)


def C(code, language="python", stdin=None, run=True, output=None, error=False):
    """A code block. Python and C++ blocks run by default and store their real output.

    error=True expects the code to fail and keeps the last line of the error.
    stdin: the learner's typed answers. Then pass output= as the terminal transcript
    (answers included); it is checked against the real output.
    run=False: show the code without running it (shell commands, infinite loops).
    """
    block = {"type": "code", "language": language, "code": code}
    reads_input = {"cpp": "cin" in code or "getline" in code,
                   "csharp": "Console.Read" in code}.get(language, "input(" in code)
    if language in RUNNABLE and run and not error and reads_input and stdin is None:
        raise SystemExit(f"this example reads input: give stdin= and the transcript as output=\n{code}")
    if language in RUNNABLE and run and stdin is not None:
        r = _run(code, stdin, language)
        if r.returncode != 0 or output is None:
            raise SystemExit(f"stdin example failed or has no transcript:\n{code}\n{r.stderr}")
        # A terminal shows each typed answer and its Enter; piped stdin shows neither.
        # Remove the answers from the transcript in order: what is left must equal the real output.
        expected = output + "\n"
        for answer in stdin.splitlines():
            if answer + "\n" not in expected:
                raise SystemExit(f"transcript does not show the typed answer {answer!r}:\n{code}")
            expected = expected.replace(answer + "\n", "", 1)
        if expected.rstrip("\n") != r.stdout.rstrip("\n"):
            raise SystemExit(f"transcript differs from the real output:\n{code}\nreal: {r.stdout!r}\ntranscript minus answers: {expected!r}")
        block["output"] = output.rstrip("\n")
        return block
    if language in RUNNABLE and run:
        r = _run(code, language=language)
        if error:
            if r.returncode == 0:
                raise SystemExit(f"expected an error, got none:\n{code}")
            output = r.stderr.strip().splitlines()[-1] if language != "csharp" else r.stderr.strip().splitlines()[0]
        else:
            if r.returncode != 0:
                raise SystemExit(f"code failed:\n{code}\n{r.stderr}")
            output = r.stdout.rstrip("\n")
    if output:  # an empty result would show an empty output box
        block["output"] = output
    return block


def lesson(slug, title, term, nav, blocks):
    return {"slug": slug, "title": title, "term": term, "navTitle": nav, "blocks": blocks}


def save(path, lessons):
    with open(path, "w", encoding="utf-8") as f:
        json.dump(lessons, f, ensure_ascii=False, indent=2)
        f.write("\n")
