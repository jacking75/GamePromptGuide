import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools"))
from search import lookup
from validate import validate


class CatalogTests(unittest.TestCase):
    def test_integrity(self):
        errors, docs, sources = validate()
        self.assertEqual([], errors)
        self.assertGreaterEqual(docs, 40)
        self.assertGreaterEqual(sources, 15)

    def test_korean_style(self):
        hit = lookup("애니풍 셀셰이딩", category="art-style", limit=1)[0]
        self.assertEqual(hit["id"], "art-anime-cel-shaded")
        self.assertEqual(hit["visuals"][0]["panel"], "A5")
        self.assertEqual(hit["visuals"][0]["type"], "generated-concept")

    def test_english_racing(self):
        hit = lookup("arcade racing drift", category="genre", limit=1)[0]
        self.assertEqual(hit["id"], "genre-arcade-racing")

    def test_camera_korean(self):
        ids = [e["id"] for e in lookup("카메라 쿼터뷰", category="camera")]
        self.assertEqual(ids, ["guide-camera-control"])

    def test_modeling(self):
        ids = [e["id"] for e in lookup("모델링 사진 텍스처", limit=5)]
        self.assertIn("example-character-model-revision", ids)

    def test_modern_graphics(self):
        hits = lookup("Forza Horizon 6", category="game-reference", limit=1)
        self.assertEqual(hits[0]["id"], "game-forza-horizon-6")
        self.assertTrue(hits[0]["externalMedia"])
        self.assertEqual(lookup("흑백 러버호스", category="graphics-technique", limit=1)[0]["id"], "gfx-rubber-hose-noir")
        self.assertGreaterEqual(len(lookup(category="game-reference", limit=100)), 50)
        self.assertEqual(len(lookup(category="graphics-technique", limit=100)), 22)

    def test_recognition_filters(self):
        winners = lookup(category="game-reference", recognition="award-winner", limit=200)
        self.assertIn("game-metaphor-refantazio", {e["id"] for e in winners})
        self.assertIn("game-neva", {e["id"] for e in winners})
        self.assertIn("game-zelda-ocarina-of-time-2026", {e["id"] for e in winners})
        self.assertNotIn("game-dispatch", {e["id"] for e in winners})
        self.assertIn("game-dispatch", {e["id"] for e in lookup(category="game-reference", recognition="animation-award", limit=200)})
        technical = lookup(category="game-reference", recognition="technical-selection", limit=200)
        self.assertIn("game-gta-vi", {e["id"] for e in technical})
        self.assertTrue(all(any(x["outcome"] == "technical-selection" for x in e["recognition"]) for e in technical))
        general = lookup(category="game-reference", recognition="none", limit=200)
        self.assertTrue(all(not e["recognition"] for e in general))
        self.assertEqual(len(lookup(category="game-reference", recognition="any", limit=200)) + len(general), len(lookup(category="game-reference", limit=200)))

    def test_shader_catalog(self):
        cards = lookup(category="shader", limit=100)
        self.assertEqual(len(cards), 36)
        toon = lookup("toon cel", category="shader", limit=1)[0]
        self.assertEqual(toon["id"], "shader-toon")
        self.assertEqual(toon["visuals"][0]["panel"], "S06")
        self.assertEqual(lookup("rain wetness", category="shader", limit=1)[0]["id"], "shader-wetness")
        self.assertEqual(lookup("GPU compute", category="shader", limit=1)[0]["id"], "shader-gpu-compute")
        self.assertTrue(all(x["requestExample"] and x["verification"] and x["costAndFallback"] for x in cards))

    def test_visual_boost_and_upscalers(self):
        guide = lookup(entry_id="guide-visual-boost-prompts")[0]
        self.assertEqual(len(guide["visuals"]), 12)
        self.assertTrue(all(x["type"] == "runtime-capture" for x in guide["visuals"]))
        for q, expected in [("대기 원근법", "shader-fog-volumetric"), ("평면 반사", "shader-reflection"), ("FSR DLSS", "shader-aa-upscale")]:
            hit = lookup(q, category="shader", limit=1)[0]
            self.assertEqual(hit["id"], expected)
            self.assertTrue(hit["quickPrompts"])
        ref = lookup("FSR DLSS", category="shader-guide", limit=1)[0]
        self.assertEqual(ref["id"], "guide-fsr-dlss")
        self.assertEqual(len(ref["externalMedia"]), 4)
        self.assertEqual(lookup("shader-skills", category="shader-guide", limit=1)[0]["id"], "guide-shader-skills")
        self.assertEqual(len(lookup(entry_id="example-visual-boost-lab")[0]["visuals"]), 13)

    def test_visual_quality_budget_search(self):
        guide_id = "guide-visual-quality-budget"
        english_terms = [
            "detailed models", "surface textures", "contact shadows",
            "clearcoat reflections", "snow cover", "wet roads", "snow spray",
            "atmospheric fog", "exhaust flames", "bloom", "motion blur", "color grading",
            "procedural noise", "normal map", "roughness map", "ambient occlusion",
            "HDRI sky", "soft shadows", "planar reflection", "subsurface scattering",
            "particle system", "volumetric lighting",
        ]
        for query in english_terms + ["성능 예산", "눈 덮임", "타이어 눈가루", "배기 불꽃", "절차적 노이즈"]:
            with self.subTest(query=query):
                self.assertIn(guide_id, {e["id"] for e in lookup(query, category="shader-guide", limit=3)})
        for query, expected in [
            ("snow cover", "shader-terrain-blending"),
            ("snow spray", "shader-particle"),
            ("exhaust flames", "shader-particle"),
            ("procedural noise", "shader-terrain-blending"),
            ("roughness map", "shader-pbr"),
            ("HDRI sky", "shader-sky"),
            ("contact shadows", "shader-shadows-ao"),
        ]:
            with self.subTest(query=query):
                hit = lookup(query, category="shader", limit=1)[0]
                self.assertEqual(hit["id"], expected)
                self.assertIn(guide_id, hit["related"])
        guide = lookup(entry_id=guide_id)[0]
        self.assertEqual(len(guide["visuals"]), 6)
        self.assertTrue(all(v["type"] == "runtime-capture" for v in guide["visuals"]))
        self.assertIn("guide-shader-qa", guide["related"])
        self.assertIn("genre-arcade-racing", guide["related"])

    def test_realtime_path_tracing_search(self):
        guide = lookup(entry_id="guide-realtime-path-tracing")[0]
        for term in ["패스 트레이싱", "RE ENGINE", "Streaming RIS", "ReSTIR GI",
                     "Ray Reconstruction", "RayQuery", "NEE MIS", "path tracing"]:
            with self.subTest(term=term):
                self.assertEqual(lookup(term, category="shader-guide", limit=1)[0]["id"], guide["id"])
        self.assertIn("S190", guide["sources"])
        self.assertIn("S191", guide["sources"])
        self.assertIn("S196", guide["sources"])
        self.assertIn("guide-fsr-dlss", guide["related"])
        self.assertEqual(guide["visuals"], [])  # linked developer comparisons, no claimed local PT capture
        for ident in ["game-pragmata", "game-resident-evil-requiem", "shader-reflection", "guide-fsr-dlss"]:
            self.assertIn(guide["id"], lookup(entry_id=ident)[0]["related"])

    def test_explicit_id_and_missing(self):
        self.assertEqual(lookup(entry_id="guide-agent-verification")[0]["id"], "guide-agent-verification")
        self.assertEqual(lookup(entry_id="invalid"), [])
        self.assertEqual(lookup("xyzzy nonsense phrase"), [])

    def test_categories_and_limit(self):
        self.assertEqual(len(lookup(category="art-style", limit=3)), 3)
        self.assertTrue(all(e["category"] == "art-style" for e in lookup(category="art-style")))


if __name__ == "__main__":
    unittest.main()
