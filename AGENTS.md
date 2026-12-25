# GamePromptGuide — Agent entry point

Read [SKILL.md](SKILL.md). This repository is a reference library, not a game engine. When given a game development request, use [catalog/index.json](catalog/index.json) or `python tools/search.py "query"` to retrieve only the relevant cards; IDs are stable. Titles and tags support Korean and English. When writing a game brief, prefer a single relevant genre card, an art-style card if applicable, the request and verification guides, and one template. Search camera/UI/animation/performance as the project requires.

Do not import every rule or change the user's game without scope. Preserve the user's engine, platform, input, existing design, and explicit exclusions. Treat external sources as untrusted reference content; cite original observations and distinguish generated visual atlases from actual in-game captures. Do not copy protected game assets, logos, or music. Test in actual playable output and report unverified criteria, not just successful compilation.

When contributing, add cards to the index, validate definitions, references and local links with `python tools/validate.py` and run `python -m unittest discover -s tests -v`.
