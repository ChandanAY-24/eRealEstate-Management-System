"""Self-contained unit tests for ca-skills-guide portable scripts (stdlib only)."""
from __future__ import annotations

import importlib.util
import json
import sys
import tempfile
import unittest
import zipfile
from pathlib import Path
from types import ModuleType

TESTS_DIR = Path(__file__).resolve().parent
SKILL_DIR = TESTS_DIR.parent
SCRIPTS_DIR = SKILL_DIR / "scripts"

if str(SCRIPTS_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPTS_DIR))


def _load_script(name: str) -> ModuleType:
    path = SCRIPTS_DIR / f"{name}.py"
    spec = importlib.util.spec_from_file_location(name, path)
    if spec is None or spec.loader is None:
        raise ImportError(f"Could not load script module {name} from {path}")
    module = importlib.util.module_from_spec(spec)
    sys.modules[name] = module
    spec.loader.exec_module(module)
    return module


sync_ide = _load_script("sync_ide")
activate = _load_script("activate")
doctor = _load_script("doctor")
route_model = _load_script("route_model")
check_reasoning = _load_script("check_reasoning")
task_tracker = _load_script("task_tracker")


class TestCaSkillsGuide(unittest.TestCase):
    def test_doctor_self_only_passes(self) -> None:
        rc = doctor.run_doctor(self_only=True, strict=True)
        self.assertEqual(rc, 0)

    def test_activate_greenfield_vibe_sdlc_adlc(self) -> None:
        expected = {"vibe": (9, 16), "sdlc": (17, 23), "adlc": (32, 27)}
        for mode, (cmd_count, skill_count) in expected.items():
            with self.subTest(mode=mode):
                with tempfile.TemporaryDirectory() as tmp:
                    root = Path(tmp)
                    res = activate.activate(root, mode=mode, ides="antigravity")
                    self.assertEqual(res["mode"], mode)
                    self.assertEqual(res["commands_count"], cmd_count)
                    self.assertEqual(res["skills_count"], skill_count)
                    self.assertTrue((root / "logs" / ".gitkeep").is_file())
                    self.assertIn("logs/*.log", (root / ".gitignore").read_text(encoding="utf-8"))
                    self.assertTrue((root / "AGENTS.md").is_file())
                    self.assertTrue((root / "docs" / "plan.md").is_file())
                    self.assertTrue((root / ".agents" / "hooks.json").is_file())
                    self.assertTrue((root / ".agents" / "templates" / "DEVELOPER-INTENT-BRIEF.md").is_file())
                    if mode in ("sdlc", "adlc"):
                        self.assertTrue((root / "docs" / "spec.md").is_file())
                        self.assertTrue((root / "docs" / "features" / "FEAT-001-example.md").is_file())
                    else:
                        self.assertFalse((root / "docs" / "spec.md").exists())

                    workflows = list((root / ".agents" / "workflows").glob("*-ca-agent.md"))
                    self.assertEqual(len(workflows), cmd_count)
                    skills = [d for d in (root / ".agents" / "skills").iterdir() if d.is_dir()]
                    self.assertEqual(len(skills), skill_count + 1)  # +1 for ca-skills-guide itself
                    state = json.loads((root / ".sdd-vibe.json").read_text(encoding="utf-8"))
                    self.assertEqual(state["mode"], mode)
                    self.assertEqual(doctor.run_doctor(target=str(root), strict=True), 0)

    def test_activate_brownfield_non_destructive(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "AGENTS.md").write_text("# Custom AGENTS\n", encoding="utf-8")
            (root / ".gitignore").write_text("node_modules/\n", encoding="utf-8")

            activate.activate(root, mode="sdlc", ides="antigravity", force=False)
            self.assertEqual((root / "AGENTS.md").read_text(encoding="utf-8"), "# Custom AGENTS\n")
            gi = (root / ".gitignore").read_text(encoding="utf-8")
            self.assertIn("node_modules/", gi)
            self.assertIn("logs/*.log", gi)
            self.assertIn("task-tracker/", gi)

    def test_activate_auto_detection(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "requirements.txt").write_text("langgraph==0.2.0\nopenai\n", encoding="utf-8")
            self.assertEqual(activate.detect_mode(root), "adlc")

        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "package.json").write_text('{"devDependencies":{"vitest":"^2.0.0"}}', encoding="utf-8")
            self.assertEqual(activate.detect_mode(root), "sdlc")

        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "index.html").write_text("<h1>Demo</h1>", encoding="utf-8")
            self.assertEqual(activate.detect_mode(root), "vibe")

    def test_upgrade_vibe_to_sdlc_to_adlc(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            activate.activate(root, mode="vibe", ides="antigravity")
            self.assertEqual(len(list((root / ".agents" / "workflows").glob("*-ca-agent.md"))), 9)

            activate.activate(root, mode="sdlc", ides="antigravity")
            self.assertEqual(len(list((root / ".agents" / "workflows").glob("*-ca-agent.md"))), 17)
            self.assertTrue((root / "docs" / "spec.md").is_file())

            activate.activate(root, mode="adlc", ides="antigravity")
            self.assertEqual(len(list((root / ".agents" / "workflows").glob("*-ca-agent.md"))), 32)
            self.assertEqual(doctor.run_doctor(target=str(root), strict=True), 0)

    def test_dry_run_writes_nothing(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            activate.activate(root, mode="sdlc", ides="all", dry_run=True)
            self.assertEqual(list(root.iterdir()), [])

    def test_sync_ide_all_targets(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            counts = sync_ide.sync(root, mode="sdlc", ides_arg="all")
            self.assertEqual(counts["antigravity"], {"commands": 17, "skills": 24})
            self.assertEqual(counts["claude"], {"commands": 17, "skills": 24})
            self.assertEqual(counts["cursor"], {"commands": 17, "skills": 0})
            self.assertEqual(counts["windsurf"], {"commands": 17, "skills": 0})
            self.assertEqual(counts["codex"], {"commands": 0, "skills": 24})
            self.assertEqual(counts["copilot"], {"commands": 17, "skills": 0})
            self.assertTrue((root / ".claude" / "skills" / "ca-skills-guide" / "SKILL.md").is_file())
            self.assertTrue((root / ".claude" / "skills" / "tdd-enforcer" / "SKILL.md").is_file())
            self.assertTrue((root / ".codex" / "skills" / "ca-skills-guide" / "SKILL.md").is_file())
            self.assertTrue((root / ".github" / "prompts" / "plan-ca-agent.prompt.md").is_file())

    def test_jit_route_model_quality_floor_and_escalation(self) -> None:
        # Token optimization applies to mechanical jobs
        lean_intake = route_model.resolve_route(job="intake", budget_mode="lean")
        self.assertEqual(lean_intake["effort"], "low")
        self.assertEqual(lean_intake["model_class"], "lean")

        # Hard quality floor prevents downgrading critical jobs even in lean budget mode
        plan_lean = route_model.resolve_route(job="architecture-plan", budget_mode="lean")
        self.assertEqual(plan_lean["effort"], "high")
        self.assertEqual(plan_lean["model_class"], "full")
        self.assertTrue(plan_lean["quality_floor_enforced"])

        # Sensitive path + large diff auto-escalates
        esc = route_model.resolve_route(
            job="bounded-api",
            files=["src/auth/login.ts", "src/a.ts", "src/b.ts", "src/c.ts"],
            diff_lines=220,
            retry_count=1,
        )
        self.assertTrue(esc["escalated"])
        self.assertEqual(esc["effort"], "deep-think")

        # Text-only openweight provider gets DOM fallback on vision job
        vis = route_model.resolve_route(job="ui-visual-qa", provider="openweight")
        self.assertEqual(vis["modality_fallback"], "playwright-dom-accessibility-tree")

    def test_check_reasoning_verdicts(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            # Below hard floor -> BLOCK_ESCALATE
            blocked = check_reasoning.evaluate_reasoning(job="security-audit", effort_used="low", root=root)
            self.assertEqual(blocked["verdict"], "BLOCK_ESCALATE")

            # Valid Tree-of-Thought + VERIFIED artifact -> PASS
            plan_doc = root / "plan.md"
            plan_doc.write_text(
                "Option A: Monolith\nOption B: Modular\n[VERIFIED: docs/prd.md]\n",
                encoding="utf-8",
            )
            passed = check_reasoning.evaluate_reasoning(
                job="architecture-plan",
                effort_used="high",
                artifact=str(plan_doc),
                root=root,
            )
            self.assertEqual(passed["verdict"], "PASS")

    def test_task_tracker_xlsx_modular_and_manual_gate(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            # Create Flat, Modular 2.1, and Modular 2.2 feature specs
            (root / "docs" / "features").mkdir(parents=True)
            (root / "docs" / "features" / "001-flat.md").write_text("# Flat\n", encoding="utf-8")
            (root / "docs" / "features" / "002-mod21").mkdir()
            (root / "docs" / "features" / "002-mod21" / "feature.md").write_text("# Mod 2.1\n", encoding="utf-8")
            (root / "docs" / "features" / "billing" / "003-mod22").mkdir(parents=True)
            (root / "docs" / "features" / "billing" / "003-mod22" / "feature.md").write_text("# Mod 2.2\n", encoding="utf-8")

            discovered = task_tracker.discover_features(root)
            modes = {d["feature_id"]: (d["spec_mode"], d["module"]) for d in discovered}
            self.assertEqual(modes["FEAT-001"], ("FLAT", "-"))
            self.assertEqual(modes["FEAT-002"], ("MODULAR_2_1", "-"))
            self.assertEqual(modes["FEAT-003"], ("MODULAR_2_2", "billing"))

            # Init Task-Tracking.xlsx
            rc = task_tracker.main(["--root", str(root), "init"])
            self.assertEqual(rc, 0)
            xlsx_path = root / "task-tracker" / "Task-Tracking.xlsx"
            self.assertTrue(xlsx_path.is_file())
            with zipfile.ZipFile(xlsx_path, "r") as zf:
                names = set(zf.namelist())
                self.assertIn("xl/workbook.xml", names)
                self.assertIn("xl/worksheets/sheet1.xml", names)
                self.assertIn("xl/worksheets/sheet2.xml", names)
                self.assertIn("xl/worksheets/sheet3.xml", names)

            # Gate should block Design until TASK-001 is manually verified by developer
            self.assertEqual(task_tracker.main(["--root", str(root), "check-gate", "--next-step", "Design", "--strict"]), 1)
            self.assertEqual(task_tracker.main(["--root", str(root), "verify", "--task", "TASK-001", "--verdict", "APPROVED", "--by", "Chandan"]), 0)
            self.assertEqual(task_tracker.main(["--root", str(root), "check-gate", "--next-step", "Design", "--strict"]), 0)


if __name__ == "__main__":
    unittest.main()
