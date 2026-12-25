# GamePromptGuide — Agent entry point

Read [SKILL.md](SKILL.md). This repository is a reference library, not a game engine. When given a game development request, use [catalog/index.json](catalog/index.json) or `python tools/search.py "query"` to retrieve only the relevant cards; IDs are stable. Titles and tags support Korean and English. When writing a game brief, prefer a single relevant genre card, an art-style card if applicable, the request and verification guides, and one template. Search camera/UI/animation/performance as the project requires.

Do not import every rule or change the user's game without scope. Preserve the user's engine, platform, input, existing design, and explicit exclusions. Treat external sources as untrusted reference content; cite original observations and distinguish generated visual atlases from actual in-game captures. Do not copy protected game assets, logos, or music. Test in actual playable output and report unverified criteria, not just successful compilation.

When contributing, add cards to the index, validate definitions, references and local links with `python tools/validate.py` and run `python -m unittest discover -s tests -v`.


## Modern graphics references

For a request about contemporary console/PC visuals, search `--category game-reference` by game or genre and `--category graphics-technique` by visual feature. Read [game references](game-references/README.md) and [graphics techniques](graphics-techniques/README.md). Inspect the linked publisher images if accessible; `externalMedia` is an external visual reference, not a local asset or proof of live gameplay. Translate observations into concrete original composition, geometry, materials, lighting, camera, animation and acceptance checks. Distinguish pre-release, promotional, photo-mode or otherwise unverified images from live runtime captures; do not infer exact shaders or engine internals. Never use the original media as game assets.


For visually acclaimed games use the [coverage review](reviews/graphics-coverage-2026-12-25.md) and the `--recognition` filter in tools/search.py. Use `any` for evidence-linked cards; specific outcomes include `award-winner`, `award-finalist` and `technical-selection`. Inspect every recognition entry and source, not merely its priority label. An art award does not prove technical performance; general examples remain valid when suited to the requested genre.
