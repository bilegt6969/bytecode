"""Build content/curriculum/<course>.lessons.json from the lesson sources in <course>/.

Usage: python3 scripts/lessons/build.py python|cpp|csharp
Every Python and C++ example is executed (C++ with clang++ -std=c++17); the build stops if
one fails or its output is wrong.
"""
import importlib
import pathlib
import sys

HERE = pathlib.Path(__file__).resolve().parent
course = sys.argv[1] if len(sys.argv) > 1 else sys.exit(__doc__)
src = HERE / course
if not src.is_dir():
    sys.exit(f"no lesson sources in {src}")
sys.path[:0] = [str(HERE), str(src)]
from mk import save  # noqa: E402

modules = sorted(p.stem for p in src.glob("l[0-9][0-9]_*.py"))
lessons = [importlib.import_module(m).LESSON for m in modules]
target = HERE.parents[1] / "content" / "curriculum" / f"{course}.lessons.json"
save(target, lessons)
print(f"{len(lessons)} lessons -> {target.relative_to(HERE.parents[1])}")
