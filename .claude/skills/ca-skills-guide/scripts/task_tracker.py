#!/usr/bin/env python3
"""Universal Post-Planning / Pre-Design Task-Tracker (Task-Tracking.xlsx).

Creates and updates <project-root>/task-tracker/Task-Tracking.xlsx using pure
Python standard library (zero external dependencies). Motivated by
project-dashboard, supporting Flat, Modular 2.1, and Modular 2.2 feature specs,
JIT model/effort routing, and Developer Manual Verification gates before each
next step.

Usage:
    python scripts/task_tracker.py init
    python scripts/task_tracker.py add --title "Verify Auth API" --phase "Stage B - Backend" --job bounded-api
    python scripts/task_tracker.py update --task TASK-001 --status DONE --reasoning-check PASS --actual-tokens 4200
    python scripts/task_tracker.py verify --task TASK-001 --verdict APPROVED --by "Developer"
    python scripts/task_tracker.py check-gate --next-step "Design" --strict
    python scripts/task_tracker.py sync
    python scripts/task_tracker.py status
"""
from __future__ import annotations

import argparse
import json
import re
import sys
import xml.etree.ElementTree as ET
import zipfile
from datetime import datetime, timezone
from pathlib import Path
from typing import Any
from xml.sax.saxutils import escape

SCRIPT_DIR = Path(__file__).resolve().parent
ROOT = SCRIPT_DIR.parent
if str(SCRIPT_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPT_DIR))

from route_model import resolve_route  # type: ignore[import-not-found]

TRACKER_COLUMNS = [
    "Task_ID",
    "Phase_Stage",
    "Spec_Mode",
    "Module_Name",
    "Feature_ID",
    "Spec_Path",
    "AC_IDs",
    "Title",
    "Status",
    "Priority",
    "Owner",
    "Depends_On",
    "Allowed_Files",
    "Branch",
    "Recommended_Model",
    "Effort_Level",
    "Tier",
    "Reasoning_Check",
    "Manual_Verification_Step",
    "Developer_Verified",
    "Verified_By",
    "Verified_At",
    "Next_Step_Gate",
    "Est_Hours",
    "Est_Tokens",
    "Actual_Tokens",
    "Due_Date",
    "Updated_At",
    "Definition_of_Done",
]

ACTIVITY_COLUMNS = [
    "Timestamp",
    "Task_ID",
    "Event_Type",
    "Old_Value",
    "New_Value",
    "Actor",
    "Model_Effort",
    "Notes",
]

NS_MAIN = "http://schemas.openxmlformats.org/spreadsheetml/2006/main"
NS_REL = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"


def _now_iso() -> str:
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def _col_letter(idx_1based: int) -> str:
    res = ""
    n = idx_1based
    while n > 0:
        n, rem = divmod(n - 1, 26)
        res = chr(65 + rem) + res
    return res


def _col_index(ref: str) -> int:
    letters = "".join(ch for ch in ref if ch.isalpha())
    idx = 0
    for ch in letters:
        idx = idx * 26 + (ord(ch.upper()) - 64)
    return idx


def _build_sheet_xml(rows: list[list[Any]], header_style: bool = True) -> str:
    lines = [
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',
        f'<worksheet xmlns="{NS_MAIN}">',
        "<sheetData>",
    ]
    for r_idx, row in enumerate(rows, start=1):
        lines.append(f'<row r="{r_idx}">')
        style_attr = ' s="1"' if (header_style and r_idx == 1) else ""
        for c_idx, val in enumerate(row, start=1):
            cell_ref = f"{_col_letter(c_idx)}{r_idx}"
            if isinstance(val, (int, float)) and not isinstance(val, bool):
                lines.append(f'<c r="{cell_ref}"{style_attr}><v>{val}</v></c>')
            else:
                text = "" if val is None else str(val)
                lines.append(
                    f'<c r="{cell_ref}" t="inlineStr"{style_attr}><is><t xml:space="preserve">{escape(text)}</t></is></c>'
                )
        lines.append("</row>")
    lines.append("</sheetData></worksheet>")
    return "\n".join(lines)


def write_xlsx(
    xlsx_path: Path,
    summary_rows: list[list[Any]],
    task_rows: list[dict[str, Any]],
    activity_rows: list[dict[str, Any]],
) -> None:
    """Write a valid 3-sheet OpenXML .xlsx workbook using stdlib zipfile only."""
    xlsx_path.parent.mkdir(parents=True, exist_ok=True)

    task_matrix: list[list[Any]] = [TRACKER_COLUMNS]
    for row in task_rows:
        task_matrix.append([row.get(col, "") for col in TRACKER_COLUMNS])

    act_matrix: list[list[Any]] = [ACTIVITY_COLUMNS]
    for row in activity_rows:
        act_matrix.append([row.get(col, "") for col in ACTIVITY_COLUMNS])

    content_types = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/worksheets/sheet3.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
</Types>"""

    root_rels = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>"""

    workbook_xml = f"""<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="{NS_MAIN}" xmlns:r="{NS_REL}">
  <sheets>
    <sheet name="Summary" sheetId="1" r:id="rId1"/>
    <sheet name="Task-Tracker" sheetId="2" r:id="rId2"/>
    <sheet name="Activity-Log" sheetId="3" r:id="rId3"/>
  </sheets>
</workbook>"""

    wb_rels = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet2.xml"/>
  <Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet3.xml"/>
  <Relationship Id="rId4" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>"""

    styles_xml = f"""<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="{NS_MAIN}">
  <fonts count="2">
    <font><sz val="11"/><name val="Calibri"/></font>
    <font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>
  </fonts>
  <fills count="3">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF1E293B"/></patternFill></fill>
  </fills>
  <borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>
  <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
  <cellXfs count="2">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
    <xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/>
  </cellXfs>
</styleSheet>"""

    with zipfile.ZipFile(xlsx_path, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        zf.writestr("[Content_Types].xml", content_types)
        zf.writestr("_rels/.rels", root_rels)
        zf.writestr("xl/workbook.xml", workbook_xml)
        zf.writestr("xl/_rels/workbook.xml.rels", wb_rels)
        zf.writestr("xl/styles.xml", styles_xml)
        zf.writestr("xl/worksheets/sheet1.xml", _build_sheet_xml(summary_rows, header_style=True))
        zf.writestr("xl/worksheets/sheet2.xml", _build_sheet_xml(task_matrix, header_style=True))
        zf.writestr("xl/worksheets/sheet3.xml", _build_sheet_xml(act_matrix, header_style=True))


def _read_shared_strings(zf: zipfile.ZipFile) -> list[str]:
    if "xl/sharedStrings.xml" not in zf.namelist():
        return []
    root = ET.fromstring(zf.read("xl/sharedStrings.xml"))
    strings: list[str] = []
    for si in root.findall(f"{{{NS_MAIN}}}si"):
        parts = [t.text or "" for t in si.iter(f"{{{NS_MAIN}}}t")]
        strings.append("".join(parts))
    return strings


def _read_sheet_rows(zf: zipfile.ZipFile, sheet_path: str, shared: list[str]) -> list[list[str]]:
    if sheet_path not in zf.namelist():
        return []
    root = ET.fromstring(zf.read(sheet_path))
    rows: list[list[str]] = []
    for row_el in root.findall(f".//{{{NS_MAIN}}}row"):
        row_map: dict[int, str] = {}
        max_col = 0
        for c_el in row_el.findall(f"{{{NS_MAIN}}}c"):
            ref = c_el.attrib.get("r", "A1")
            c_idx = _col_index(ref)
            max_col = max(max_col, c_idx)
            t_attr = c_el.attrib.get("t", "")
            val = ""
            if t_attr == "inlineStr":
                is_el = c_el.find(f"{{{NS_MAIN}}}is")
                if is_el is not None:
                    val = "".join(t.text or "" for t in is_el.iter(f"{{{NS_MAIN}}}t"))
            elif t_attr == "s":
                v_el = c_el.find(f"{{{NS_MAIN}}}v")
                if v_el is not None and v_el.text is not None:
                    s_idx = int(v_el.text)
                    val = shared[s_idx] if 0 <= s_idx < len(shared) else ""
            else:
                v_el = c_el.find(f"{{{NS_MAIN}}}v")
                if v_el is not None and v_el.text is not None:
                    val = v_el.text
            row_map[c_idx] = val
        rows.append([row_map.get(i, "") for i in range(1, max_col + 1)])
    return rows


def read_xlsx(xlsx_path: Path) -> tuple[list[dict[str, Any]], list[dict[str, Any]]]:
    """Read Task-Tracker and Activity-Log sheets from Task-Tracking.xlsx."""
    if not xlsx_path.is_file():
        return [], []
    with zipfile.ZipFile(xlsx_path, "r") as zf:
        shared = _read_shared_strings(zf)
        task_raw = _read_sheet_rows(zf, "xl/worksheets/sheet2.xml", shared)
        act_raw = _read_sheet_rows(zf, "xl/worksheets/sheet3.xml", shared)

    tasks: list[dict[str, Any]] = []
    if len(task_raw) > 1:
        headers = task_raw[0]
        for r in task_raw[1:]:
            if not any(r):
                continue
            item = {headers[i]: (r[i] if i < len(r) else "") for i in range(len(headers))}
            tasks.append(item)

    activities: list[dict[str, Any]] = []
    if len(act_raw) > 1:
        headers = act_raw[0]
        for r in act_raw[1:]:
            if not any(r):
                continue
            item = {headers[i]: (r[i] if i < len(r) else "") for i in range(len(headers))}
            activities.append(item)

    return tasks, activities


def discover_features(root: Path) -> list[dict[str, str]]:
    """Auto-discover Flat, Modular 2.1, and Modular 2.2 feature specs in docs/features/."""
    feat_dir = root / "docs" / "features"
    if not feat_dir.is_dir():
        return []
    found: list[dict[str, str]] = []
    for p in sorted(feat_dir.iterdir()):
        if p.is_file() and re.match(r"^\d{3}-.*\.md$", p.name):
            found.append({
                "spec_mode": "FLAT",
                "module": "-",
                "feature_id": f"FEAT-{p.name[:3]}",
                "spec_path": p.relative_to(root).as_posix(),
            })
        elif p.is_dir():
            if re.match(r"^\d{3}-", p.name) and (p / "feature.md").is_file():
                found.append({
                    "spec_mode": "MODULAR_2_1",
                    "module": "-",
                    "feature_id": f"FEAT-{p.name[:3]}",
                    "spec_path": (p / "feature.md").relative_to(root).as_posix(),
                })
            else:
                for sub in sorted(p.iterdir()):
                    if sub.is_dir() and re.match(r"^\d{3}-", sub.name) and (sub / "feature.md").is_file():
                        found.append({
                            "spec_mode": "MODULAR_2_2",
                            "module": p.name,
                            "feature_id": f"FEAT-{sub.name[:3]}",
                            "spec_path": (sub / "feature.md").relative_to(root).as_posix(),
                        })
    return found


def parse_docs_tasks(root: Path) -> list[dict[str, Any]]:
    """Parse TASK-### blocks from docs/task.md (excluding fenced templates)."""
    task_md = root / "docs" / "task.md"
    if not task_md.is_file():
        return []
    text = task_md.read_text(encoding="utf-8", errors="replace")
    stripped = re.sub(r"```[\s\S]*?```", "", text)
    lines = stripped.splitlines()
    features = discover_features(root)
    feat_lookup = {f["feature_id"]: f for f in features}

    parsed: list[dict[str, Any]] = []
    for i, line in enumerate(lines):
        m = re.match(r"^###\s+(TASK-\d+)\s*:\s*(.+)$", line.strip())
        if not m:
            continue
        tid = m.group(1)
        rest = m.group(2).strip()
        tags = re.findall(r"\[([^\]]+)\]", rest)
        title = re.sub(r"\[[^\]]+\]", "", rest).strip()
        if not title or "[Short title]" in title:
            continue
        status = (tags[0] if tags else "BACKLOG").upper()
        priority = (tags[1] if len(tags) > 1 else "P2").upper()

        fields: dict[str, str] = {}
        for j in range(i + 1, min(len(lines), i + 15)):
            if lines[j].startswith("### "):
                break
            fm = re.match(r"^\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|", lines[j])
            if fm:
                fields[fm.group(1).strip().lower()] = fm.group(2).strip()

        feat_raw = fields.get("feature", "")
        feat_m = re.search(r"(FEAT-\d+)", feat_raw)
        feat_id = feat_m.group(1) if feat_m else (feat_raw or "-")
        f_meta = feat_lookup.get(feat_id, {})
        route = resolve_route(job="bounded-api", task_id=tid)

        parsed.append({
            "Task_ID": tid,
            "Phase_Stage": "Stage A - Planning/Execution",
            "Spec_Mode": f_meta.get("spec_mode", "FLAT"),
            "Module_Name": f_meta.get("module", "-"),
            "Feature_ID": feat_id,
            "Spec_Path": f_meta.get("spec_path", "-"),
            "AC_IDs": fields.get("acceptance criteria", "-"),
            "Title": title,
            "Status": status,
            "Priority": priority,
            "Owner": fields.get("owner", "Developer"),
            "Depends_On": fields.get("depends on", "None"),
            "Allowed_Files": fields.get("allowed files", "-"),
            "Branch": fields.get("branch", "-"),
            "Recommended_Model": f"{route['provider']}:{route['recommended_model']}",
            "Effort_Level": route["effort"],
            "Tier": route["telemetry_tier"],
            "Reasoning_Check": "PENDING",
            "Manual_Verification_Step": f"Developer manual check for {tid} before next step",
            "Developer_Verified": "PENDING",
            "Verified_By": "-",
            "Verified_At": "-",
            "Next_Step_Gate": "Unlocks Next Stage",
            "Est_Hours": 2,
            "Est_Tokens": 8000,
            "Actual_Tokens": 0,
            "Due_Date": "-",
            "Updated_At": _now_iso(),
            "Definition_of_Done": fields.get("definition of done", "Tests pass; developer verified"),
        })
    return parsed


def _build_summary(root: Path, tasks: list[dict[str, Any]]) -> list[list[Any]]:
    mode = "sdlc"
    sdd_vibe = root / ".sdd-vibe.json"
    if sdd_vibe.is_file():
        try:
            mode = json.loads(sdd_vibe.read_text(encoding="utf-8")).get("mode", mode)
        except (OSError, json.JSONDecodeError):
            pass

    total = len(tasks)
    done = sum(1 for t in tasks if str(t.get("Status", "")).upper() == "DONE")
    verified = sum(1 for t in tasks if str(t.get("Developer_Verified", "")).upper() == "APPROVED")
    pending_ver = sum(1 for t in tasks if str(t.get("Developer_Verified", "")).upper() != "APPROVED")
    reasoning_pass = sum(1 for t in tasks if str(t.get("Reasoning_Check", "")).upper() == "PASS")
    est_tokens = sum(int(float(t.get("Est_Tokens") or 0)) for t in tasks)
    act_tokens = sum(int(float(t.get("Actual_Tokens") or 0)) for t in tasks)
    pct = round((done / total) * 100, 1) if total else 0.0

    return [
        ["Metric", "Value"],
        ["Project_Root", root.name],
        ["Framework_Mode", mode.upper()],
        ["Total_Tasks", total],
        ["Done_Tasks", done],
        ["Completion_Pct", f"{pct}%"],
        ["Developer_Verified_Approved", verified],
        ["Pending_Developer_Verification", pending_ver],
        ["Reasoning_Checks_Passed", reasoning_pass],
        ["Total_Estimated_Tokens", est_tokens],
        ["Total_Actual_Tokens", act_tokens],
        ["Last_Updated", _now_iso()],
    ]


def _next_task_id(tasks: list[dict[str, Any]]) -> str:
    nums = []
    for t in tasks:
        m = re.match(r"^TASK-(\d+)$", str(t.get("Task_ID", "")))
        if m:
            nums.append(int(m.group(1)))
    nxt = (max(nums) + 1) if nums else 1
    return f"TASK-{nxt:03d}"


def cmd_init(root: Path, xlsx_path: Path) -> int:
    tasks = parse_docs_tasks(root)
    now = _now_iso()
    if not tasks:
        plan_route = resolve_route(job="architecture-plan", task_id="TASK-001")
        design_route = resolve_route(job="ui-prototype", task_id="TASK-002")
        features = discover_features(root)
        f0 = features[0] if features else {"spec_mode": "FLAT", "module": "-", "feature_id": "FEAT-001", "spec_path": "docs/plan.md"}
        tasks = [
            {
                "Task_ID": "TASK-001",
                "Phase_Stage": "Phase 1 - Planning & Research",
                "Spec_Mode": f0["spec_mode"],
                "Module_Name": f0["module"],
                "Feature_ID": f0["feature_id"],
                "Spec_Path": f0["spec_path"],
                "AC_IDs": "AC-PLAN-01",
                "Title": "Verify Planning, Domain Research & PRD Scope",
                "Status": "REVIEW",
                "Priority": "P0",
                "Owner": "Developer",
                "Depends_On": "None",
                "Allowed_Files": "docs/plan.md, docs/prd.md, docs/domains/*",
                "Branch": "main",
                "Recommended_Model": f"{plan_route['provider']}:{plan_route['recommended_model']}",
                "Effort_Level": plan_route["effort"],
                "Tier": plan_route["telemetry_tier"],
                "Reasoning_Check": "PENDING",
                "Manual_Verification_Step": "Developer manually reviews docs/plan.md, docs/prd.md & domain rules before starting Design",
                "Developer_Verified": "PENDING",
                "Verified_By": "-",
                "Verified_At": "-",
                "Next_Step_Gate": "Design",
                "Est_Hours": 1,
                "Est_Tokens": 6000,
                "Actual_Tokens": 0,
                "Due_Date": "-",
                "Updated_At": now,
                "Definition_of_Done": "Planning & research verified by developer; Design phase unlocked",
            },
            {
                "Task_ID": "TASK-002",
                "Phase_Stage": "Design",
                "Spec_Mode": f0["spec_mode"],
                "Module_Name": f0["module"],
                "Feature_ID": f0["feature_id"],
                "Spec_Path": "docs/design.md",
                "AC_IDs": "AC-DESIGN-01",
                "Title": "Design System Architecture, UI Direction & Component Specs",
                "Status": "BACKLOG",
                "Priority": "P1",
                "Owner": "Developer",
                "Depends_On": "TASK-001",
                "Allowed_Files": "docs/design.md, docs/system-architecture.md",
                "Branch": "main",
                "Recommended_Model": f"{design_route['provider']}:{design_route['recommended_model']}",
                "Effort_Level": design_route["effort"],
                "Tier": design_route["telemetry_tier"],
                "Reasoning_Check": "PENDING",
                "Manual_Verification_Step": "Developer manually verifies UI design stack & architecture before Stage A frontend coding",
                "Developer_Verified": "PENDING",
                "Verified_By": "-",
                "Verified_At": "-",
                "Next_Step_Gate": "Stage A - Frontend",
                "Est_Hours": 2,
                "Est_Tokens": 10000,
                "Actual_Tokens": 0,
                "Due_Date": "-",
                "Updated_At": now,
                "Definition_of_Done": "Design approved by developer; Stage A unlocked",
            },
        ]

    activities = [
        {
            "Timestamp": now,
            "Task_ID": "ALL",
            "Event_Type": "INIT",
            "Old_Value": "-",
            "New_Value": f"{len(tasks)} tasks initialized",
            "Actor": "task_tracker.py",
            "Model_Effort": "jit-auto",
            "Notes": "Created task-tracker/Task-Tracking.xlsx post-planning/pre-design",
        }
    ]
    write_xlsx(xlsx_path, _build_summary(root, tasks), tasks, activities)
    print(f"Initialized {xlsx_path.relative_to(root).as_posix()} with {len(tasks)} tasks.")
    return 0


def cmd_add(root: Path, xlsx_path: Path, args: argparse.Namespace) -> int:
    tasks, activities = read_xlsx(xlsx_path)
    tid = args.task_id or _next_task_id(tasks)
    route = resolve_route(job=args.job, task_id=tid)
    now = _now_iso()
    row = {
        "Task_ID": tid,
        "Phase_Stage": args.phase,
        "Spec_Mode": args.spec_mode,
        "Module_Name": args.module,
        "Feature_ID": args.feature_id,
        "Spec_Path": args.spec_path,
        "AC_IDs": args.ac_ids,
        "Title": args.title,
        "Status": args.status,
        "Priority": args.priority,
        "Owner": args.owner,
        "Depends_On": args.depends_on,
        "Allowed_Files": args.allowed_files,
        "Branch": args.branch,
        "Recommended_Model": f"{route['provider']}:{route['recommended_model']}",
        "Effort_Level": route["effort"],
        "Tier": route["telemetry_tier"],
        "Reasoning_Check": "PENDING",
        "Manual_Verification_Step": args.manual_check or f"Developer manual check for {tid} before {args.next_gate}",
        "Developer_Verified": "PENDING",
        "Verified_By": "-",
        "Verified_At": "-",
        "Next_Step_Gate": args.next_gate,
        "Est_Hours": args.est_hours,
        "Est_Tokens": args.est_tokens,
        "Actual_Tokens": 0,
        "Due_Date": args.due_date,
        "Updated_At": now,
        "Definition_of_Done": args.dod,
    }
    tasks.append(row)
    activities.append({
        "Timestamp": now,
        "Task_ID": tid,
        "Event_Type": "ADD",
        "Old_Value": "-",
        "New_Value": f"{args.status} ({route['effort']})",
        "Actor": args.owner,
        "Model_Effort": f"{route['provider']}:{route['recommended_model']} ({route['effort']})",
        "Notes": args.title,
    })
    write_xlsx(xlsx_path, _build_summary(root, tasks), tasks, activities)
    print(f"Added {tid}: {args.title} -> {xlsx_path.relative_to(root).as_posix()}")
    return 0


def cmd_update(root: Path, xlsx_path: Path, args: argparse.Namespace) -> int:
    tasks, activities = read_xlsx(xlsx_path)
    target = next((t for t in tasks if t.get("Task_ID") == args.task), None)
    if not target:
        print(f"ERROR: {args.task} not found in {xlsx_path}", file=sys.stderr)
        return 1
    now = _now_iso()
    changes: list[str] = []
    if args.status and target.get("Status") != args.status:
        changes.append(f"Status:{target.get('Status')}->{args.status}")
        target["Status"] = args.status
    if args.reasoning_check:
        changes.append(f"Reasoning:{target.get('Reasoning_Check')}->{args.reasoning_check}")
        target["Reasoning_Check"] = args.reasoning_check
    if args.actual_tokens is not None:
        target["Actual_Tokens"] = args.actual_tokens
        changes.append(f"Tokens:{args.actual_tokens}")
    if args.owner:
        target["Owner"] = args.owner
    target["Updated_At"] = now

    activities.append({
        "Timestamp": now,
        "Task_ID": args.task,
        "Event_Type": "UPDATE",
        "Old_Value": "-",
        "New_Value": ", ".join(changes) or "metadata updated",
        "Actor": args.owner or target.get("Owner", "Agent"),
        "Model_Effort": f"{target.get('Recommended_Model', '')} ({target.get('Effort_Level', '')})",
        "Notes": args.notes or "",
    })
    write_xlsx(xlsx_path, _build_summary(root, tasks), tasks, activities)
    print(f"Updated {args.task}: {', '.join(changes) or 'ok'}")
    return 0


def cmd_verify(root: Path, xlsx_path: Path, args: argparse.Namespace) -> int:
    tasks, activities = read_xlsx(xlsx_path)
    target = next((t for t in tasks if t.get("Task_ID") == args.task), None)
    if not target:
        print(f"ERROR: {args.task} not found in {xlsx_path}", file=sys.stderr)
        return 1
    now = _now_iso()
    old_ver = target.get("Developer_Verified", "PENDING")
    target["Developer_Verified"] = args.verdict
    target["Verified_By"] = args.by
    target["Verified_At"] = now
    if args.verdict == "APPROVED" and target.get("Status") in ("REVIEW", "IN_PROGRESS", "READY"):
        target["Status"] = "DONE"
    elif args.verdict == "CHANGES_REQUESTED":
        target["Status"] = "BLOCKED"
    target["Updated_At"] = now

    activities.append({
        "Timestamp": now,
        "Task_ID": args.task,
        "Event_Type": "DEVELOPER_VERIFY",
        "Old_Value": old_ver,
        "New_Value": args.verdict,
        "Actor": args.by,
        "Model_Effort": "-",
        "Notes": args.notes or f"Manual verification for next step: {target.get('Next_Step_Gate', '-')}",
    })
    write_xlsx(xlsx_path, _build_summary(root, tasks), tasks, activities)
    print(f"Developer verification recorded: {args.task} -> {args.verdict} by {args.by}")
    return 0


def cmd_check_gate(xlsx_path: Path, next_step: str, strict: bool) -> int:
    tasks, _ = read_xlsx(xlsx_path)
    if not tasks:
        print("GATE_BLOCKED: task-tracker/Task-Tracking.xlsx has no tasks. Run `task_tracker.py init` first.")
        return 1 if strict else 0
    gated = [
        t for t in tasks
        if next_step.lower() in str(t.get("Next_Step_Gate", "")).lower()
    ]
    pending = [t for t in gated if str(t.get("Developer_Verified", "")).upper() != "APPROVED"]
    if pending:
        ids = ", ".join(str(t.get("Task_ID")) for t in pending)
        print(f"GATE_PENDING ({next_step}): awaiting Developer_Verified=APPROVED for {ids}")
        return 1 if strict else 0
    print(f"GATE_OPEN ({next_step}): all {len(gated)} prerequisite task(s) manually verified by developer.")
    return 0


def cmd_sync(root: Path, xlsx_path: Path) -> int:
    tasks, activities = read_xlsx(xlsx_path)
    doc_tasks = parse_docs_tasks(root)
    existing_ids = {t.get("Task_ID") for t in tasks}
    added = 0
    for dt in doc_tasks:
        if dt["Task_ID"] not in existing_ids:
            tasks.append(dt)
            added += 1
    now = _now_iso()
    activities.append({
        "Timestamp": now,
        "Task_ID": "ALL",
        "Event_Type": "SYNC",
        "Old_Value": "-",
        "New_Value": f"+{added} from docs/task.md",
        "Actor": "task_tracker.py",
        "Model_Effort": "-",
        "Notes": "Synced docs/task.md -> task-tracker/Task-Tracking.xlsx",
    })
    write_xlsx(xlsx_path, _build_summary(root, tasks), tasks, activities)
    print(f"Synced docs/task.md -> {xlsx_path.relative_to(root).as_posix()} (+{added} new tasks, {len(tasks)} total).")
    return 0


def cmd_status(xlsx_path: Path) -> int:
    tasks, _ = read_xlsx(xlsx_path)
    if not tasks:
        print("No tasks found.")
        return 0
    for t in tasks:
        print(
            f"{t.get('Task_ID')} [{t.get('Status')}] [{t.get('Priority')}] "
            f"verified={t.get('Developer_Verified')} gate={t.get('Next_Step_Gate')} "
            f"model={t.get('Recommended_Model')}({t.get('Effort_Level')}) | {t.get('Title')}"
        )
    return 0


def main(argv: list[str]) -> int:
    parser = argparse.ArgumentParser(description="Universal Task-Tracker (task-tracker/Task-Tracking.xlsx)")
    parser.add_argument("--root", default=str(ROOT), help="Project root path")
    sub = parser.add_subparsers(dest="cmd", required=True)

    sub.add_parser("init", help="Create task-tracker/Task-Tracking.xlsx post-planning / pre-design")

    p_add = sub.add_parser("add", help="Add a TASK-### entry")
    p_add.add_argument("--task-id", default=None)
    p_add.add_argument("--title", required=True)
    p_add.add_argument("--phase", default="Design")
    p_add.add_argument("--spec-mode", default="FLAT", choices=["FLAT", "MODULAR_2_1", "MODULAR_2_2"])
    p_add.add_argument("--module", default="-")
    p_add.add_argument("--feature-id", default="FEAT-001")
    p_add.add_argument("--spec-path", default="-")
    p_add.add_argument("--ac-ids", default="-")
    p_add.add_argument("--status", default="BACKLOG")
    p_add.add_argument("--priority", default="P2")
    p_add.add_argument("--owner", default="Developer")
    p_add.add_argument("--depends-on", default="None")
    p_add.add_argument("--allowed-files", default="-")
    p_add.add_argument("--branch", default="main")
    p_add.add_argument("--job", default="bounded-api")
    p_add.add_argument("--manual-check", default=None)
    p_add.add_argument("--next-gate", default="Next Step")
    p_add.add_argument("--est-hours", type=float, default=2.0)
    p_add.add_argument("--est-tokens", type=int, default=8000)
    p_add.add_argument("--due-date", default="-")
    p_add.add_argument("--dod", default="Tests pass; developer verified")

    p_upd = sub.add_parser("update", help="Update an existing TASK-### entry")
    p_upd.add_argument("--task", required=True)
    p_upd.add_argument("--status", default=None)
    p_upd.add_argument("--reasoning-check", default=None, choices=["PENDING", "PASS", "WARN_UNDER_REASONED", "BLOCK_ESCALATE"])
    p_upd.add_argument("--actual-tokens", type=int, default=None)
    p_upd.add_argument("--owner", default=None)
    p_upd.add_argument("--notes", default="")

    p_ver = sub.add_parser("verify", help="Record developer manual verification before next step")
    p_ver.add_argument("--task", required=True)
    p_ver.add_argument("--verdict", required=True, choices=["APPROVED", "CHANGES_REQUESTED", "PENDING"])
    p_ver.add_argument("--by", default="Developer")
    p_ver.add_argument("--notes", default="")

    p_gate = sub.add_parser("check-gate", help="Check if developer manual verification is APPROVED for next step")
    p_gate.add_argument("--next-step", required=True)
    p_gate.add_argument("--strict", action="store_true")

    sub.add_parser("sync", help="Sync docs/task.md into task-tracker/Task-Tracking.xlsx")
    sub.add_parser("status", help="Print Task-Tracker summary")

    args = parser.parse_args(argv)
    root = Path(args.root).resolve()
    xlsx_path = root / "task-tracker" / "Task-Tracking.xlsx"

    if args.cmd == "init":
        return cmd_init(root, xlsx_path)
    if args.cmd == "add":
        return cmd_add(root, xlsx_path, args)
    if args.cmd == "update":
        return cmd_update(root, xlsx_path, args)
    if args.cmd == "verify":
        return cmd_verify(root, xlsx_path, args)
    if args.cmd == "check-gate":
        return cmd_check_gate(xlsx_path, args.next_step, args.strict)
    if args.cmd == "sync":
        return cmd_sync(root, xlsx_path)
    if args.cmd == "status":
        return cmd_status(xlsx_path)
    return 1


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
