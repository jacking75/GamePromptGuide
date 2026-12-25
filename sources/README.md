# 출처 목록 / Source registry

공개 원문을 읽고 활용할 원칙만 요약했다. **공식 문서·연구, 실무자 가이드, 개발 일지, 참고 화면 사이트**를 구분한다. 제작자 경험은 본인의 보고이며, 일반적인 효과를 검증한 연구 결과가 아니다. 원문 프롬프트, 영상·스크린샷을 대량 전재하지 않는다. 구체적인 구현과 검증 카드는 본 저장소의 독자적 종합이다.

링크는 2026-12-25 확인. 태그와 출처 유형은 [JSON 레지스트리](registry.json)에서 검색한다.

<a id="s01"></a>
## S01 · OpenAI — Codex Prompting Guide

- 원문: https://developers.openai.com/cookbook/examples/gpt-5/codex_prompting_guide
- 유형: official
- 참고할 점: 작업별 목표와 저장소 공통 지침을 분리하고 관련 테스트와 결과를 확인한다.
- 태그: workflow, agents

<a id="s02"></a>
## S02 · OpenAI — Rethinking skills and prompts for GPT-6 Astra

- 원문: https://developers.openai.com/blog/rethinking-skills-and-prompts-for-gpt-6-astra
- 유형: official
- 참고할 점: AGENTS.md와 Skill은 반복되는 결정 규칙만 담고 불필요한 컨텍스트를 줄인다.
- 태그: workflow, agents

<a id="s03"></a>
## S03 · Unity — Video Game Art Styles

- 원문: https://unity.com/blog/game-art-styles-guide
- 유형: engine-vendor
- 참고할 점: 미술 스타일별 형태, 색과 일관성 유지 방법. 실제 예시 이미지 링크도 제공한다.
- 태그: art-style, graphics

<a id="s04"></a>
## S04 · Unity — 2D game art style reference

- 원문: https://docs.unity.com/en-us/engine/6000.3/manual/unity2d/2d-game-development/2d-game-art-syle-reference
- 유형: engine-doc
- 참고할 점: 스프라이트, 픽셀 아트, 벡터 등 2D 표현 선택의 참고. 실제 사례 이미지 원문에서 확인.
- 태그: art-style, graphics, 2d

<a id="s05"></a>
## S05 · Hunicke, LeBlanc, Zubek — MDA: A Formal Approach to Game Design and Game Research

- 원문: https://aaai.org/papers/ws04-04-001-mda-a-formal-approach-to-game-design-and-game-research/
- 유형: primary-paper
- 참고할 점: 플레이어 경험, 시스템에서 발생하는 행동 패턴, 규칙을 연결해 기획하고 반복 검증한다. MDA에서 Aesthetics는 감정적 경험이지 단순 그림풍이 아니다.
- 태그: gameplay, design

<a id="s06"></a>
## S06 · Meta — Iterative game dev cookbook

- 원문: https://dev.meta.ai/docs/cookbook/iterative-game-dev?project_id=1661600634933790&team_id=2096920474558192
- 유형: official
- 참고할 점: 공급 에셋 목록과 게임 환경을 명시하고 실제 플레이 및 화면 캡처로 반복 개선한다.
- 태그: workflow, gameplay, qa

<a id="s07"></a>
## S07 · Microsoft — Xbox Accessibility Guideline 112

- 원문: https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/112
- 유형: official
- 참고할 점: 일관된 포커스 이동, 지원 기기별 탐색, 오류 없이 뒤로 가기 등 UI 사용성 검증의 근거.
- 태그: ui, accessibility

<a id="s08"></a>
## S08 · Microsoft — Xbox Accessibility Guideline 102

- 원문: https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/102
- 유형: official
- 참고할 점: 텍스트와 중요 시각 요소의 대비, 색 이외의 상태 전달, 선택적 고대비 옵션을 점검.
- 태그: ui, accessibility, graphics

<a id="s09"></a>
## S09 · Zenva — AI Prompts for Game Development: How to Direct an AI Agent in Godot

- 원문: https://gamedevacademy.org/ai-prompts-for-game-development-tutorial/
- 유형: practitioner-guide
- 참고할 점: 기존 레이싱 씬의 트랙, 조명, 메뉴를 각각 관찰 가능한 결과로 지시하고 확인하는 튜토리얼.
- 태그: workflow, gameplay, racing

<a id="s10"></a>
## S10 · Helge Sverre — How I built Artisan Defense with Claude Code agents

- 원문: https://helgesver.re/articles/how-i-built-artisan-defense
- 유형: creator-devlog
- 참고할 점: 아트 작업을 재현 가능한 작업 단위로 구성하고 코드 검사와 사람의 시각 평가를 분리한 개발 경험.
- 태그: workflow, art-style, qa

<a id="s11"></a>
## S11 · SproutForge — SHALLOWS: Directing the Agents

- 원문: https://sproutforge.itch.io/shallows/devlog/1779552/devlog-1-directing-the-agents
- 유형: creator-devlog
- 참고할 점: 설계 정합성, 맵 실제 이동과 막다른 길 등 자동 보행 검증을 활용한 개발자 사례.
- 태그: workflow, level-design, qa

<a id="s12"></a>
## S12 · SproutForge — SHALLOWS: Where the Agents Stall

- 원문: https://sproutforge.itch.io/shallows/devlog/1779567/devlog-3-where-the-agents-stall
- 유형: creator-devlog
- 참고할 점: 스타일과 실제 실행 화면의 차이, 복잡한 시각 및 편집기 작업에서 반복과 사람의 판단이 필요했던 사례.
- 태그: art-style, qa

<a id="s13"></a>
## S13 · TheCallofDiamond — The Rejected Hero, Glass Box dev log

- 원문: https://thecallofdiamond.itch.io/the-rejected-hero/devlog/1776953/the-rejected-hero-building-a-game-with-an-ai-agent-in-the-open-glass-box-dev-log
- 유형: creator-devlog
- 참고할 점: 디자인·개발·자산·검증 역할을 구분하고 애니메이션 타이밍, 화면과 움직임 검사를 했다는 제작자 보고.
- 태그: workflow, animation, qa

<a id="s14"></a>
## S14 · Barret Blake — Experiments with AI: Building a Roguelike Game

- 원문: https://barretblake.dev/posts/development/2026/03/ai-roguelike/
- 유형: creator-devlog
- 참고할 점: 초기 모호한 요청에서 던전 스타일, 스프라이트 출처를 정하고 단계마다 화면 확인한 관찰.
- 태그: workflow, roguelike, graphics

<a id="s15"></a>
## S15 · GDC Vault — Juice It or Lose It

- 원문: https://www.gdcvault.com/play/1016487/Juice-It-or-Lose
- 유형: creator-talk
- 참고할 점: 게임 피드백·애니메이션·시각 효과를 활용한 손맛 사례. 목적과 가독성에 맞춰 적용.
- 태그: game-feel, animation, feedback

<a id="s16"></a>
## S16 · Game UI Database

- 원문: https://www.gameuidatabase.com/
- 유형: reference-library
- 참고할 점: 실제 게임 UI 사례를 종류별로 탐색. 스크린샷은 원 사이트에서 확인하고 복제하지 않는다.
- 태그: ui, screenshots

<a id="s17"></a>
## S17 · Interface In Game

- 원문: https://interfaceingame.com/
- 유형: reference-library
- 참고할 점: 실제 게임의 HUD·메뉴 등 장르에 맞는 인터페이스를 탐색.
- 태그: ui, screenshots

<a id="s18"></a>
## S18 · GameUIReference

- 원문: https://github.com/jacking75/GameUIReference
- 유형: companion-repo
- 참고할 점: 게임의 UI가 일반 웹앱처럼 보이지 않도록 장르별 사례와 콘솔 중심 체크리스트를 제공.
- 태그: ui, genre

<a id="s19"></a>
## S19 · Liora Labs — Agentic Speed, Human Control in Game Dev

- 원문: https://lioralabs.dev/blog/agentic-speed-human-control/
- 유형: creator-devlog
- 참고할 점: 한 번의 거대한 프롬프트보다 반복 사용 가능한 구조와 어휘, 작업별 소유권을 강조하는 개인 경험.
- 태그: workflow, design

<a id="s20"></a>
## S20 · Microsoft Community — From Zero to 16 Games in 2 Hours

- 원문: https://techcommunity.microsoft.com/blog/educatordeveloperblog/from-zero-to-16-games-in-2-hours/4492813
- 유형: practitioner-guide
- 참고할 점: 게임 유형, 시각 설명, 조작, 규칙, 승패와 점수 같은 필수 요소를 구체화한 학습 사례.
- 태그: workflow, gameplay

<a id="s21"></a>
## S21 · Celeste — Maddy Makes Games

- 원문: https://maddymakesgamesinc.itch.io/celeste
- 유형: official-game-visual-reference
- 참고할 점: 실제 2D 플랫포머의 픽셀 크기, 캐릭터와 장애물 가독성을 스크린샷에서 관찰.
- 태그: art-pixel-art, screenshots, art-style

<a id="s22"></a>
## S22 · Cuphead — Studio MDHR Press Kit

- 원문: https://studiomdhr.com/press-kits/
- 유형: official-game-visual-reference
- 참고할 점: 제작사 제공 게임 스크린샷에서 손그림 애니메이션 윤곽과 수채화 배경의 대비를 참고.
- 태그: art-hand-drawn-2d, screenshots, art-style

<a id="s23"></a>
## S23 · OCTOPATH TRAVELER II — Square Enix

- 원문: https://www.square-enix-games.com/en_US/news/octopath-traveler-ii
- 유형: official-game-visual-reference
- 참고할 점: 공식 화면에서 픽셀 캐릭터와 입체 환경, 조명과 원근 관계를 참고.
- 태그: art-hd-2d, screenshots, art-style

<a id="s24"></a>
## S24 · art of rally — 공식 모바일 퍼블리셔

- 원문: https://noodlecake.com/games/art-of-rally/
- 유형: official-game-visual-reference
- 참고할 점: 스타일화된 간결한 차량·배경 형태와 한눈에 읽히는 상공 시점 비교. 실제 모델 면수는 추정하지 않는다.
- 태그: art-low-poly, screenshots, art-style

<a id="s25"></a>
## S25 · Hi-Fi RUSH — Xbox Wire

- 원문: https://news.xbox.com/en-us/2023/01/25/hi-fi-rush-preview-out-now-hands-on/
- 유형: official-game-visual-reference
- 참고할 점: 공식 소개의 셀 셰이딩과 색면, 윤곽선, 게임 내 코믹한 연출을 참고. 음악을 재사용하지 않는다.
- 태그: art-anime-cel-shaded, screenshots, art-style

<a id="s26"></a>
## S26 · Kena: Bridge of Spirits — PlayStation

- 원문: https://www.playstation.com/en-us/games/kena-bridge-of-spirits/
- 유형: official-game-visual-reference
- 참고할 점: 스타일화 3D 캐릭터·환경의 과장된 실루엣과 부드러운 조명 비교(특정 텍스처 제작 방식은 단정하지 않는다).
- 태그: art-stylized-painterly-3d, screenshots, art-style

<a id="s27"></a>
## S27 · Gran Turismo 7 — PlayStation

- 원문: https://www.playstation.com/en-us/games/gran-turismo-7/
- 유형: official-game-visual-reference
- 참고할 점: 실사 지향 차량 외관과 재질·환경 반응을 참고. 포토모드와 실제 경기 화면을 분리해 관찰.
- 태그: art-realistic-pbr, screenshots, art-style

<a id="s28"></a>
## S28 · Dread Delusion — LovelyHellplace Steam page

- 원문: https://store.steampowered.com/app/1574240/Dread_Delusion/
- 유형: official-game-visual-reference
- 참고할 점: 공식 개발자 상점 화면의 레트로 3D 판타지 스타일, 낮은 밀도의 텍스처와 공간 실루엣 참고.
- 태그: art-psx-retro-3d, screenshots, art-style

<a id="s29"></a>
## S29 · GRIS — Devolver Digital

- 원문: https://www.devolverdigital.com/games/gris
- 유형: official-game-visual-reference
- 참고할 점: 공식 소개의 수채화 스타일 및 세밀한 애니메이션, 배경과 캐릭터의 명암 관계 참고.
- 태그: art-watercolor-storybook, screenshots, art-style

<a id="s30"></a>
## S30 · Rollerdrome — PlayStation

- 원문: https://www.playstation.com/en-us/games/rollerdrome/
- 유형: official-game-visual-reference
- 참고할 점: 공식 화면의 만화풍 스타일화 및 큰 색면과 전투/경기 공간 가독성 참고.
- 태그: art-comic-book, screenshots, art-style

<a id="s31"></a>
## S31 · Harold Halibut — Slow Bros. Press Kit

- 원문: https://press.slow-bros.com/harold_halibut/
- 유형: official-game-visual-reference
- 참고할 점: 실제 제작사가 만든 수공예 세트/캐릭터 기반의 촉감, 표면 질감·미니어처 시각 참고. 모든 자산이 점토라는 뜻은 아니다.
- 태그: art-clay-stop-motion, screenshots, art-style

<a id="s32"></a>
## S32 · Mini Metro — Dinosaur Polo Club Press Kit

- 원문: https://dinopoloclub.com/press/mini-metro/
- 유형: official-game-visual-reference
- 참고할 점: 미니멀 색·기하 형태로 기능 정보를 읽게 하는 실제 게임 화면 참고. 특정 벡터 기술 사용을 단정하지 않는다.
- 태그: art-minimalist-vector, screenshots, art-style
