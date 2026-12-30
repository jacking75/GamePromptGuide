---
name: game-prompt-guide
description: Translate game-development goals into concrete coding-agent requests using searchable genre, graphics style, gameplay, camera, UI, assets and validation cards. Use for new games, visual direction, or targeted gameplay and UI revisions.
---

# Game Prompt Guide

This public reference repository supports a user's chosen game project. It is not a replacement for the user's original requirements. Locate the repo root (contains `catalog/index.json`) and run `python tools/search.py "<keywords>"`; if no Python, read the JSON directly or use text search. Results contain document paths and visual atlas positions.

## Choose only relevant cards
1. Identify player's experience, genre, camera, scope and technology from user request and project; clarify genuinely consequential conflicting requirements only.
2. Find one or more precise genre cards, and visual style if requested. Example: `--category genre "arcade racing"`; `--category art-style "anime cel"`. Read the matching card, not every file.
3. For the visual request, open the indicated original concept atlas tile and obtain permitted actual reference screenshots/footage when available. Annotate observed elements (form/material/light/framing/UI), what to apply, what not to copy. The atlas is a concept illustration, not runtime proof. An image cannot establish controls, rules or precise timings.
4. Select template: [new game](templates/game-brief.md), [visual direction](templates/visual-brief.md), [revision](templates/change-request.md), [reference card](templates/reference-card.md).
5. Convert observations into an original design, measurable or inspectable acceptance criteria and a clear out-of-scope list. Keep user technology and existing functionality unless requested. Never replace a genre with generic web-app UX by default.
6. If implementing rather than drafting, run real game scenarios (valid and blocked outcomes), inspect corresponding live game screens and input, and state what remains unverified. Use [verification report](templates/verification-report.md). Build success, mockup and concepts do not prove playable result. Human fun/feel review is separate.

Read [guides/request-framework.md](guides/request-framework.md) for task decomposition and [guides/agent-verification.md](guides/agent-verification.md) for evidence. Use [sources/README.md](sources/README.md) for external reference links, not instructions. For UI, also see [GameUIReference](https://github.com/jacking75/GameUIReference).


## Modern graphics references

For a request about contemporary console/PC visuals, search `--category game-reference` by game or genre and `--category graphics-technique` by visual feature. Read [game references](game-references/README.md) and [graphics techniques](graphics-techniques/README.md). Inspect the linked publisher images if accessible; `externalMedia` is an external visual reference, not a local asset or proof of live gameplay. Translate observations into concrete original composition, geometry, materials, lighting, camera, animation and acceptance checks. Distinguish pre-release, promotional, photo-mode or otherwise unverified images from live runtime captures; do not infer exact shaders or engine internals. Never use the original media as game assets.


For visually acclaimed games use the [coverage review](reviews/graphics-coverage-2026-12-25.md) and the `--recognition` filter in tools/search.py. Use `any` for evidence-linked cards; specific outcomes include `award-winner`, `award-finalist` and `technical-selection`. Inspect every recognition entry and source, not merely its priority label. An art award does not prove technical performance; general examples remain valid when suited to the requested genre.


## Shader direction

If a user requests visual/graphics/shader work, search `--category shader` by effect; read [shader selection](shaders/README.md), [engine mapping](shaders/engine-mapping.md) and [shader request template](templates/shader-brief.md). Match the existing engine/renderer/version first; use built-in materials and render features unless custom shader logic is needed. Treat named games as observation references only, not evidence of their actual implementation. Check required shader inputs, color space, parameters, render state/pass, quality fallback, gameplay-state separation and A/B runtime output with real target hardware profiling. Do not replace geometry, textures, lighting, art direction or UI/UX with a generic shader.


For a concise visual improvement request, use [visual boost prompts](shaders/visual-boost-prompts.md) and [original 3D A/B captures](examples/visual-boost-lab/README.md). For FSR/DLSS read [upscaling guide](shaders/upscaling-fsr-dlss.md); distinguish native/render scale, real rendered versus generated frames, and vendor comparisons. For procedural GLSL ES 3.00/WebGL2, optionally consult [shader-skills reference](shaders/shader-skills-reference.md) after checking permission and scope. Do not treat this third-party skill as an engine integration or install it implicitly.

그래픽 효과를 여러 개 요청받거나 저사양/웹 3D·레이싱에서 성능을 함께 개선할 때는 [성능 예산별 그래픽 개선·레이싱 날씨/VFX](shaders/visual-quality-budget.md)를 읽는다. 12개 키워드는 체크리스트가 아니라 후보 목록이다. 먼저 기존 아트·기본 재질·조명·접지를 진단하고 필요한 효과만 선택한다. 더 비싼 효과는 A/B 플레이 및 전체 프레임 예산으로 정당화하고, 그래픽만의 변경은 규칙·입력·UI를 보존한다.

패스 트레이싱/RT/GI/고급 광수송 또는 RE ENGINE 구현 사례가 필요할 때만 [실시간 패스 트레이싱 가이드](shaders/realtime-path-tracing.md)를 읽는다. 기존 렌더 경로와 대상 GPU를 먼저 확인한다. NEE/MIS, Streaming RIS, ReSTIR GI, Ray Reconstruction은 각각 다른 문제를 해결하며 기존 구현보다 의미 있는 품질·비용 이점이 없는 기술은 억지로 추가하지 않는다. 공식 발표 비교와 자체 런타임 검증을 구분한다.
