"""Bundle the committed Cypher evidence for the static evaluator prototype."""

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = Path(__file__).resolve().parent / "data.json"

summary = json.loads((ROOT / "evidence" / "SUMMARY.json").read_text(encoding="utf-8"))
tasks = []
for item in summary["tasks"]:
    slug = item["name"]
    evidence = ROOT / "evidence" / slug
    tasks.append(
        {
            **item,
            "instruction": (ROOT / "tasks" / slug / "instruction.md").read_text(encoding="utf-8"),
            "calibration": json.loads((evidence / "calibration.json").read_text(encoding="utf-8")),
            "mutation_detail": json.loads((evidence / "mutation.json").read_text(encoding="utf-8")),
            "authoring_history": json.loads((evidence / "authoring_history.json").read_text(encoding="utf-8")),
        }
    )

OUT.write_text(
    json.dumps(
        {
            "base_commit": summary["base_commit"],
            "regression_tests": summary["regression_tests"],
            "tasks_shipped": summary["tasks_shipped"],
            "tasks": tasks,
        },
        ensure_ascii=False,
        separators=(",", ":"),
    ),
    encoding="utf-8",
)
print(f"Wrote {OUT} ({OUT.stat().st_size:,} bytes)")
