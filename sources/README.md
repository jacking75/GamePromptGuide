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

<a id="s33"></a>
- **S33 · Forza Horizon 6** — [공식 게임 페이지](https://www.xbox.com/en-us/games/forza-horizon-6) · [공개 이미지 출처](https://store.steampowered.com/app/2483190/). 차량 도장 반사, 유리와 고무의 재질 구분, 도시·시골 랜드마크, 차와 배경의 대비. 주행 중 전방 도로와 차체가 읽히는지.

<a id="s34"></a>
- **S34 · Resident Evil Requiem** — [공식 게임 페이지](https://www.playstation.com/en-us/games/resident-evil-requiem/) · [공개 이미지 출처](https://store.steampowered.com/app/3764200/). 얼굴·옷의 실재 질감, 광원의 제한 때문에 생기는 명암 대비, 중요한 이동 경로의 읽기. 연출 컷과 조작 화면을 구분.

<a id="s35"></a>
- **S35 · PRAGMATA** — [공식 게임 페이지](https://www.playstation.com/en-us/games/pragmata/) · [공개 이미지 출처](https://store.steampowered.com/app/3357650/). 금속·도장·고무 등 다른 재질, 미래 산업 시설의 규모·기하형·조명, UI가 공간과 분리되는 방식.

<a id="s36"></a>
- **S36 · Marathon** — [공식 게임 페이지](https://www.playstation.com/en-us/games/marathon/) · [공개 이미지 출처](https://store.steampowered.com/app/3065800/). 고채도 포인트 컬러가 무채색 산업 공간에서 어떤 정보 역할을 하는지, 형태·타이포·재질의 간결성.

<a id="s37"></a>
- **S37 · Gears of War: E-Day** — [공식 게임 페이지](https://www.xbox.com/en-us/games/gears-of-war-eday) · [공개 이미지 출처](https://store.steampowered.com/app/3010850/). 파손된 도시 스케일, 재질의 큰 마모/먼지와 캐릭터 실루엣의 대비, 실제 플레이와 영화적 연출의 차이.

<a id="s38"></a>
- **S38 · Crimson Desert** — [공식 게임 페이지](https://www.playstation.com/en-us/games/crimson-desert/) · [공개 이미지 출처](https://store.steampowered.com/app/3321460/). 원경의 산세/지평선과 전경의 상세 스케일, 광원과 지형의 통일성, 넓은 지역에서 주요 경로를 읽게 하는 정보.

<a id="s39"></a>
- **S39 · Nioh 3** — [공식 게임 페이지](https://www.playstation.com/en-us/games/nioh-3/) · [공개 이미지 출처](https://store.steampowered.com/app/3681010/). 역사적 재질 및 정원/건축의 공간, 특수 효과와 인간/초자연적 존재의 실루엣, 전조의 판독.

<a id="s40"></a>
- **S40 · DRAGON QUEST VII Reimagined** — [공식 게임 페이지](https://www.playstation.com/en-us/games/dragon-quest-vii-reimagined/) · [공개 이미지 출처](https://store.steampowered.com/app/2499860/). 작은 세트의 스케일감, 둥근 캐릭터의 조형·재질, 피사계 심도와 필드의 가시성.

<a id="s41"></a>
- **S41 · MOUSE: P.I. For Hire** — [공식 게임 페이지](https://store.steampowered.com/app/2416450/MOUSE_P_I_For_Hire/) · [공개 이미지 출처](https://store.steampowered.com/app/2416450/). 검은 잉크/흰 색면, 과장된 가상 캐릭터 사지와 포즈, 1인칭 공간 안의 그림 캐릭터의 표현 차이.

<a id="s42"></a>
- **S42 · REPLACED** — [공식 게임 페이지](https://www.xbox.com/en-us/games/store/replaced/9nv3l234vgxd) · [공개 이미지 출처](https://store.steampowered.com/app/1663850/). 픽셀 기반 캐릭터와 깊이 있는 전후 레이어, 네온 국소색, 조명의 방향과 명암, 플레이 동선 대비.

<a id="s43"></a>
- **S43 · REANIMAL** — [공식 게임 페이지](https://www.playstation.com/en-us/games/reanimal/) · [공개 이미지 출처](https://store.steampowered.com/app/2129530/). 작은 인물과 거대한 환경 대비, 그림자·빈 공간의 사용, 두 사람이 공유하는 구도의 정보 우선순위.

<a id="s44"></a>
- **S44 · EA SPORTS FC 27** — [공식 게임 페이지](https://www.playstation.com/en-us/games/ea-sports-fc/) · [공개 이미지 출처](https://store.steampowered.com/app/4080220/). 실제 경기 카메라 거리에서 선수 실루엣·유니폼·공·잔디·경기장, 중계용 화면 정보와 리플레이 차이.

<a id="s45"></a>
- **S45 · NBA 2K27** — [공식 게임 페이지](https://www.playstation.com/en-us/games/nba-2k/) · [공개 이미지 출처](https://store.steampowered.com/app/4356430/). 실내 코트 목재 바닥, 라인과 선수 그림자, 관중과 코트의 조명 구분, 공의 비행 경로와 HUD.

<a id="s46"></a>
- **S46 · Slay the Spire 2** — [공식 게임 페이지](https://store.steampowered.com/app/2868840/Slay_the_Spire_2/) · [공개 이미지 출처](https://store.steampowered.com/app/2868840/). 카드 이미지·비용·설명·선택 정보 계층, 적/아군 일러스트와 맵 흐름. 카드와 실제 규칙의 연결.

<a id="s47"></a>
- **S47 · Clair Obscur: Expedition 33** — [공식 게임 페이지](https://store.steampowered.com/app/1903340/Clair_Obscur_Expedition_33/) · [공개 이미지 출처](https://store.steampowered.com/app/1903340/). 실사와 회화적 색채의 중간, 비일상적 공간과 컬러 대비, 실제 전투 시점에서 캐릭터/턴 명령의 분리.

<a id="s48"></a>
- **S48 · Kingdom Come: Deliverance II** — [공식 게임 페이지](https://www.playstation.com/en-us/games/kingdom-come-deliverance-ii/) · [공개 이미지 출처](https://store.steampowered.com/app/1771300/). 건축·의류·도구의 사용 맥락, 자연광과 일상 환경의 크기 차이, 같은 캐릭터의 플롯과 실제 플레이 시점.

<a id="s49"></a>
- **S49 · Monster Hunter Wilds** — [공식 게임 페이지](https://www.playstation.com/en-us/games/monster-hunter-wilds/) · [공개 이미지 출처](https://store.steampowered.com/app/2246340/). 거대한 크리처 크기를 사람과 비교, 피부·털·비늘의 조형, 날씨/지역의 색과 가독성 변화.

<a id="s50"></a>
- **S50 · DOOM: The Dark Ages** — [공식 게임 페이지](https://www.xbox.com/en-US/games/doom-the-dark-ages) · [공개 이미지 출처](https://store.steampowered.com/app/3017860/). 건축물 대형 스케일과 캐릭터 대비, 붉은/밝은 발광 포인트나 효과와 어두운 환경, 진행 시야.

<a id="s51"></a>
- **S51 · Battlefield 6** — [공식 게임 페이지](https://www.playstation.com/en-us/games/battlefield-6/) · [공개 이미지 출처](https://store.steampowered.com/app/2807960/). 건물/지형의 재질 단계, 작은 플레이 대상과 대형 환경, 먼지·파편의 레이어와 HUD 가독성.

<a id="s52"></a>
- **S52 · ARC Raiders** — [공식 게임 페이지](https://www.playstation.com/en-us/games/arc-raiders/) · [공개 이미지 출처](https://store.steampowered.com/app/1808500/). 낡은 산업 소품과 비일상적 기계의 형태 언어, 원거리 실루엣, 희소하고 넓은 공간의 색과 조명.

<a id="s53"></a>
- **S53 · Split Fiction** — [공식 게임 페이지](https://www.playstation.com/en-us/games/split-fiction/) · [공개 이미지 출처](https://store.steampowered.com/app/2001120/). 서로 다른 세계의 색·재질을 유지하면서 2개 화면의 주인공, 목표와 상호작용이 작은 영역에서도 읽히는지.

<a id="s54"></a>
- **S54 · South of Midnight** — [공식 게임 페이지](https://www.xbox.com/en-US/games/south-of-midnight) · [공개 이미지 출처](https://store.steampowered.com/app/1934570/). 천·목재·인형의 촉감, 큰 실루엣과 작품의 조명, 움직임의 의도적인 스타일과 입력 반응의 분리.

<a id="s55"></a>
- **S55 · REMATCH** — [공식 게임 페이지](https://www.playstation.com/en-us/games/rematch/) · [공개 이미지 출처](https://store.steampowered.com/app/2138720/). 사실적 방송 축구와 다른 플레이어 중심 구도, 단순화된 선수·구장과 공의 시각 대비.

<a id="s56"></a>
- **S56 · Hades II** — [공식 게임 페이지](https://www.supergiantgames.com/games/hades-ii/) · [공개 이미지 출처](https://store.steampowered.com/app/1145350/). 다크 환경·채색된 인물/효과, 아이소메트릭에 가까운 공간 읽기, 공격 구간의 색 대비.

<a id="s57"></a>
- **S57 · Hollow Knight: Silksong** — [공식 게임 페이지](https://store.steampowered.com/app/1030300/Hollow_Knight_Silksong/) · [공개 이미지 출처](https://store.steampowered.com/app/1030300/). 실루엣이 명확한 캐릭터, 어둡거나 섬세한 다층 배경, 실제 플랫폼 경계와 전경 겹침.

<a id="s58"></a>
- **S58 · Anno 117: Pax Romana** — [공식 게임 페이지](https://www.ubisoft.com/en-us/game/anno/117-pax-romana) · [공개 이미지 출처](https://store.steampowered.com/app/3274580/). 상공의 건물 형태와 도로망, 경제 활동 개체의 눈에 보이는 규모와 구역의 디자인 차이.

<a id="s59"></a>
- **S59 · Sid Meier's Civilization VII** — [공식 게임 페이지](https://civilization.2k.com/civ-vii/) · [공개 이미지 출처](https://store.steampowered.com/app/1295660/). 육각 타일의 접합, 지형/물/도시 크기와 유닛, 선택/이동 가능한 칸 구분.

<a id="s60"></a>
- **S60 · Two Point Museum** — [공식 게임 페이지](https://www.twopointstudios.com/games/two-point-museum/) · [공개 이미지 출처](https://store.steampowered.com/app/2185060/). 단순한 인물 비율, 장식과 기능성 전시의 명확한 차이, 상공 카메라의 배치 가독성.

<a id="s61"></a>
- **S61 · Blue Prince** — [공식 게임 페이지](https://store.steampowered.com/app/1569580/Blue_Prince/) · [공개 이미지 출처](https://store.steampowered.com/app/1569580/). 방 안의 형태와 문, 도면/선택지의 시각 언어, 단서와 장식의 명도·구도 차이.

<a id="s62"></a>
- **S62 · Frostpunk 2** — [공식 게임 페이지](https://store.steampowered.com/app/1601580/Frostpunk_2/) · [공개 이미지 출처](https://store.steampowered.com/app/1601580/). 차가운 환경의 온도 대비, 국소 불빛과 대기·눈의 밀도, 지구 배치와 자원 정보 계층.

<a id="s63"></a>
- **S63 · TEKKEN 8** — [공식 게임 페이지](https://www.playstation.com/en-us/games/tekken-8/) · [공개 이미지 출처](https://store.steampowered.com/app/1778820/). 게임 카메라의 두 캐릭터 비율, 얼굴·신체·의상 재질, 강한 효과 아래 읽히는 포즈와 배경 레이어.

<a id="s64"></a>
- **S64 · Marvel Rivals** — [공식 게임 페이지](https://www.playstation.com/en-us/games/marvel-rivals/) · [공개 이미지 출처](https://store.steampowered.com/app/2767030/). 여러 캐릭터 서로 다른 형태와 원거리 실루엣, 강한 색/선화 및 효과의 상태 정보 역할.

<a id="s65"></a>
- **S65 · MARVEL Tōkon: Fighting Souls** — [공식 게임 페이지](https://www.playstation.com/en-us/games/marvel-tokon-fighting-souls/) · [공개 이미지 출처](https://store.steampowered.com/app/3787240/). 한국/일본 애니메이션풍 굵은 색면, 움직이는 중에도 읽히는 포즈, 효과와 카메라 타이밍, 대전 화면 UI.

<a id="s66"></a>
- **S66 · Black Myth: Wukong** — [공식 게임 페이지](https://store.steampowered.com/app/2358720/Black_Myth_Wukong/) · [공개 이미지 출처](https://store.steampowered.com/app/2358720/). 고밀도 자연·건축과 독특한 캐릭터 실루엣, 섬세한 재질과 카메라 거리에서의 정보량.

<a id="s67"></a>
- **S67 · Senua’s Saga: Hellblade II** — [공식 게임 페이지](https://store.steampowered.com/app/2461850/Senuas_Saga_Hellblade_II/) · [공개 이미지 출처](https://store.steampowered.com/app/2461850/). 얼굴과 인체의 실제 3D 볼륨, 머리카락, 의상과 자연 광원, 클로즈업과 실제 이동 구도의 차이.

<a id="s68"></a>
- **S68 · Indiana Jones and the Great Circle** — [공식 게임 페이지](https://store.steampowered.com/app/2677660/Indiana_Jones_and_the_Great_Circle/) · [공개 이미지 출처](https://store.steampowered.com/app/2677660/). 실내·유적의 높이/크기와 재질, 인물·상호작용 물체의 화면 비율, 시야 전환.

<a id="s69"></a>
- **S69 · Microsoft Flight Simulator 2024** — [공식 게임 페이지](https://store.steampowered.com/app/2537590/Microsoft_Flight_Simulator_2024/) · [공개 이미지 출처](https://store.steampowered.com/app/2537590/). 높이별 지형 색·상세 밀도, 대기 원근, 구름과 광원, 콕핏/외부 카메라 대비.

<a id="s70"></a>
- **S70 · Planet Coaster 2** — [공식 게임 페이지](https://store.steampowered.com/app/2688950/Planet_Coaster_2/) · [공개 이미지 출처](https://store.steampowered.com/app/2688950/). 멀리서 읽히는 시설별 큰 실루엣과 색, 손님 군집과 건설 미리보기, 놀이기구의 재질.

<a id="s71"></a>
- **S71 · Balatro** — [공식 게임 페이지](https://store.steampowered.com/app/2379780/Balatro/) · [공개 이미지 출처](https://store.steampowered.com/app/2379780/). 평평한 카드와 차별적 효과, 제한 컬러/복고 표현, 계산 결과를 읽는 큰 정보 계층.

<a id="s72"></a>
- **S72 · Ghost of Yōtei** — [공식 게임 페이지](https://www.playstation.com/en-us/games/ghost-of-yotei/) · [공개 이미지 출처](https://www.playstation.com/en-us/games/ghost-of-yotei/). 넓은 풍경의 색 대비, 바람을 느끼게 하는 식생의 시각 연출, 캐릭터와 랜드마크 명암 비율. 포토모드와 기본 이동 화면 구분.

<a id="s73"></a>
- **S73 · Death Stranding 2: On The Beach** — [공식 게임 페이지](https://www.playstation.com/en-us/games/death-stranding-2-on-the-beach/) · [공개 이미지 출처](https://www.playstation.com/en-us/games/death-stranding-2-on-the-beach/). 큰 원경과 작은 인간의 스케일 대비, 바위·토양의 재질, 고립감을 만드는 여백과 캐릭터 가독성.

<a id="s74"></a>
- **S74 · SAROS** — [공식 게임 페이지](https://www.playstation.com/en-us/games/saros/) · [공개 이미지 출처](https://www.playstation.com/en-us/games/saros/). 발광 이펙트별 색·형태·크기, 어두운 SF 공간과 플레이어의 가시성, 다수 효과가 겹치는 장면.

<a id="s75"></a>
- **S75 · ASTRO BOT** — [공식 게임 페이지](https://www.playstation.com/en-us/games/astro-bot/) · [공개 이미지 출처](https://www.playstation.com/en-us/games/astro-bot/). 작은 주인공의 큰 실루엣·둥근 모서리, 광택/무광 재질 대비, 다채로운 공간의 동작 가능 오브젝트 구분.

<a id="s76"></a>
- **S76 · Mario Kart World** — [공식 게임 페이지](https://www.nintendo.com/us/store/products/mario-kart-world-switch-2/) · [공개 이미지 출처](https://www.nintendo.com/us/store/products/mario-kart-world-switch-2/). 캐릭터 차량의 과장된 실루엣, 색감이 풍부한 환경의 도로 경계, 속도/경기 목표 읽기.

<a id="s77"></a>
- **S77 · Donkey Kong Bananza** — [공식 게임 페이지](https://www.nintendo.com/us/gaming-systems/switch-2/featured-games/donkey-kong-bananza/) · [공개 이미지 출처](https://www.nintendo.com/us/store/products/nintendo-switch-2-donkey-kong-bananza-121485/). 파괴되는 색면의 층과 단단한/부드러운 부분의 시각 구분, 과장된 캐릭터 형태와 지형 스케일.

<a id="s78"></a>
- **S78 · Yoshi and the Mysterious Book** — [공식 게임 페이지](https://www.nintendo.com/us/store/products/yoshi-and-the-mysterious-book-switch-2/) · [공개 이미지 출처](https://www.nintendo.com/us/store/products/yoshi-and-the-mysterious-book-switch-2/). 생물 형태와 움직임의 구분, 책 페이지처럼 읽히는 연출, 배경과 상호작용의 일관성.

<a id="s79"></a>
- **S79 · Pokémon Pokopia** — [공식 게임 페이지](https://www.nintendo.com/us/store/products/pokemon-pokopia-switch-2/) · [공개 이미지 출처](https://www.nintendo.com/us/store/products/pokemon-pokopia-switch-2/). 간결한 블록 단위 지형과 가구, 캐릭터의 형태 대비, 환경 변화의 상태 전달.

<a id="s80"></a>
- **S80 · Rhythm Heaven Groove** — [공식 게임 페이지](https://www.nintendo.com/us/store/products/rhythm-heaven-groove-switch/) · [공개 이미지 출처](https://www.nintendo.com/us/store/products/rhythm-heaven-groove-switch/). 간결한 그림과 큰 변형/동작으로 타이밍을 전달하는 구조, 상태 정보의 과잉을 줄인 레이아웃.

<a id="s81"></a>
- **S81 · Metroid Prime 4: Beyond** — [공식 게임 페이지](https://www.nintendo.com/us/store/products/metroid-prime-4-beyond-switch/) · [공개 이미지 출처](https://www.nintendo.com/us/store/products/metroid-prime-4-beyond-switch/). 바이옴별 빛과 구조·문/상호작용의 시각 어휘, 플레이어 1인칭 화면과 공간의 대비.

<a id="s82"></a>
- **S82 · Monster Hunter Stories 3: Twisted Reflection** — [공식 게임 페이지](https://www.playstation.com/en-us/games/monster-hunter-stories-3-twisted-reflection/) · [공개 이미지 출처](https://store.steampowered.com/app/2852190/). 캐릭터·크리처의 큰 실루엣, 형태와 명암을 정리한 표현, 화사한 판타지 배경과 턴제 메뉴의 가독성.

<a id="s83"></a>
- **S83 · Arknights: Endfield** — [공식 게임 페이지](https://blog.playstation.com/2026/01/16/arknights-endfield-hits-ps5-on-january-22-new-action-rpg-gameplay-details-revealed/) · [공개 이미지 출처](https://blog.playstation.com/2026/01/16/arknights-endfield-hits-ps5-on-january-22-new-action-rpg-gameplay-details-revealed/). 애니풍 캐릭터와 정교한 산업 시설·지형의 표현 조율, 인물과 설비의 색·재질, 생산 경로의 화면 정보.

<a id="s84"></a>
- **S84 · NTE: Neverness to Everness** — [공식 게임 페이지](https://www.playstation.com/en-us/games/nte-neverness-to-everness/) · [공개 이미지 출처](https://blog.playstation.com/2024/07/17/neverness-to-everness-gameplay-showcases-supernatural-urban-open-world-rpg-coming-to-ps5/). 애니풍 캐릭터와 더 현실적인 도시 환경의 조화, 길과 건물의 스케일, 조명의 시간대와 정보 계층.

<a id="s85"></a>
- **S85 · inZOI** — [공식 게임 페이지](https://store.steampowered.com/app/2456740/inZOI/) · [공개 이미지 출처](https://store.steampowered.com/app/2456740/). 현실적 인체·의상·도시/실내 조명, 모형 비례와 실제 생활 행동, 편집 UI와 게임 내 공간의 연결.

<a id="s86"></a>
- **S86 · The Game Awards 2023 — Best Art Direction** — [출처](https://thegameawards.com/rewind/year-2023). 이 자료의 명시적인 수상·후보·선정 또는 언급 결과를 확인. 실제 런타임 측정값을 뜻하지 않는다.

<a id="s87"></a>
- **S87 · The Game Awards 2024 — Best Art Direction** — [출처](https://thegameawards.com/rewind/year-2024). 이 자료의 명시적인 수상·후보·선정 또는 언급 결과를 확인. 실제 런타임 측정값을 뜻하지 않는다.

<a id="s88"></a>
- **S88 · The Game Awards 2024 nominees (공식 발표 인용)** — [출처](https://www.gematsu.com/2024/11/the-game-awards-2024-nominees-announced). 이 자료의 명시적인 수상·후보·선정 또는 언급 결과를 확인. 실제 런타임 측정값을 뜻하지 않는다.

<a id="s89"></a>
- **S89 · The Game Awards 2025 — Best Art Direction** — [출처](https://origin-stage.thegameawards.com/news/the-game-awards-2025-breaks-record-171-million-livestreams). 이 자료의 명시적인 수상·후보·선정 또는 언급 결과를 확인. 실제 런타임 측정값을 뜻하지 않는다.

<a id="s90"></a>
- **S90 · The Game Awards 2026 — Best Art Direction** — [출처](https://thegameawards.com/winners/best-art-direction). 이 자료의 명시적인 수상·후보·선정 또는 언급 결과를 확인. 실제 런타임 측정값을 뜻하지 않는다.

<a id="s91"></a>
- **S91 · BAFTA Games 2024 — Artistic Achievement** — [출처](https://www.bafta.org/awards/games/artistic-achievement/). 이 자료의 명시적인 수상·후보·선정 또는 언급 결과를 확인. 실제 런타임 측정값을 뜻하지 않는다.

<a id="s92"></a>
- **S92 · BAFTA Games 2025 — Artistic Achievement** — [출처](https://www.bafta.org/awards/games/?award-year=2025). 이 자료의 명시적인 수상·후보·선정 또는 언급 결과를 확인. 실제 런타임 측정값을 뜻하지 않는다.

<a id="s93"></a>
- **S93 · BAFTA Games 2026 — Artistic Achievement** — [출처](https://www.bafta.org/awards/games/?award-year=2026). 이 자료의 명시적인 수상·후보·선정 또는 언급 결과를 확인. 실제 런타임 측정값을 뜻하지 않는다.

<a id="s94"></a>
- **S94 · BAFTA Games 2025 — Technical Achievement** — [출처](https://www.bafta.org/awards/games/?award-year=2025). 이 자료의 명시적인 수상·후보·선정 또는 언급 결과를 확인. 실제 런타임 측정값을 뜻하지 않는다.

<a id="s95"></a>
- **S95 · BAFTA Games 2026 — Technical Achievement** — [출처](https://www.bafta.org/media-centre/press-releases/winners-2026-games-awards/). 이 자료의 명시적인 수상·후보·선정 또는 언급 결과를 확인. 실제 런타임 측정값을 뜻하지 않는다.

<a id="s96"></a>
- **S96 · BAFTA Games 2026 — Animation** — [출처](https://www.bafta.org/media-centre/press-releases/winners-2026-games-awards/). 이 자료의 명시적인 수상·후보·선정 또는 언급 결과를 확인. 실제 런타임 측정값을 뜻하지 않는다.

<a id="s97"></a>
- **S97 · D.I.C.E. Awards 2024 — Art Direction** — [출처](https://www.interactive.org/awards/2024_27th_annual_dice_awards_93E8dk2_.asp?tab=cat). 이 자료의 명시적인 수상·후보·선정 또는 언급 결과를 확인. 실제 런타임 측정값을 뜻하지 않는다.

<a id="s98"></a>
- **S98 · D.I.C.E. Awards 2025 — Art Direction** — [출처](https://www.interactive.org/awards/2025_28th_annual_dice_awards.asp). 이 자료의 명시적인 수상·후보·선정 또는 언급 결과를 확인. 실제 런타임 측정값을 뜻하지 않는다.

<a id="s99"></a>
- **S99 · D.I.C.E. Awards 2026 — Art Direction** — [출처](https://www.interactive.org/awards/2026_dice_awards_winners.asp). 이 자료의 명시적인 수상·후보·선정 또는 언급 결과를 확인. 실제 런타임 측정값을 뜻하지 않는다.

<a id="s100"></a>
- **S100 · Game Developers Choice Awards 2025 — Best Visual Art** — [출처](https://gamechoiceawards.com/archive-gdca-2025/). 이 자료의 명시적인 수상·후보·선정 또는 언급 결과를 확인. 실제 런타임 측정값을 뜻하지 않는다.

<a id="s101"></a>
- **S101 · Game Developers Choice Awards 2026 — Best Visual Art** — [출처](https://gamechoiceawards.com/recipients/). 이 자료의 명시적인 수상·후보·선정 또는 언급 결과를 확인. 실제 런타임 측정값을 뜻하지 않는다.

<a id="s102"></a>
- **S102 · Digital Foundry — Best Game Graphics of 2024** — [출처](https://shows.acast.com/digital-foundry-direct-weekly/episodes/69f9a66e68235ca3bc40af9f). 이 자료의 명시적인 수상·후보·선정 또는 언급 결과를 확인. 실제 런타임 측정값을 뜻하지 않는다.

<a id="s103"></a>
- **S103 · Digital Foundry — Best Game Graphics of 2025** — [출처](https://shows.acast.com/digital-foundry-direct-weekly/episodes/69f9a665d9139f13fbe00ac9). 이 자료의 명시적인 수상·후보·선정 또는 언급 결과를 확인. 실제 런타임 측정값을 뜻하지 않는다.

<a id="s104"></a>
- **S104 · Digital Foundry — Best Game Graphics of 2026** — [출처](https://shows.acast.com/digital-foundry-direct-weekly/episodes/df-direct-special-digital-foundrys-best-game-graphics-of-202). 이 자료의 명시적인 수상·후보·선정 또는 언급 결과를 확인. 실제 런타임 측정값을 뜻하지 않는다.

<a id="s105"></a>
- **S105 · Digital Foundry — Stellar Blade PS5 Tech Review** — [출처](https://www.youtube.com/watch?v=qhCXilVBVv0). 이 자료의 명시적인 수상·후보·선정 또는 언급 결과를 확인. 실제 런타임 측정값을 뜻하지 않는다.

<a id="s106"></a>
- **S106 · Nintendo Life — SHINOBI: Art of Vengeance review** — [출처](https://www.nintendolife.com/reviews/switch-eshop/shinobi-art-of-vengeance). 이 자료의 명시적인 수상·후보·선정 또는 언급 결과를 확인. 실제 런타임 측정값을 뜻하지 않는다.

<a id="s107"></a>
- **S107 · Metaphor: ReFantazio — official game/media** — [출처](https://store.steampowered.com/app/2679460/). 종이 지도처럼 보이는 따뜻한 지형 위에 타이포그래피와 비대칭 탐색 표식. 대화창과 인물 초상, 화면 가장자리의 회화적 콜라주가 통합된다.

<a id="s108"></a>
- **S108 · Neva — official game/media** — [출처](https://store.steampowered.com/app/2420660/). 연두색 넓은 여백과 흰색 꽃, 작은 인물의 실루엣. 청록색 동굴, 어두운 전경과 밝은 원경의 깊이 대비.

<a id="s109"></a>
- **S109 · Animal Well — official game/media** — [출처](https://store.steampowered.com/app/813230/). 어두운 픽셀 공간에 발광 눈과 밝은 생물의 형태가 떠오른다. 보라색 타일·수직 구조·소형 발광 오브젝트가 공간을 조직한다.

<a id="s110"></a>
- **S110 · Elden Ring: Shadow of the Erdtree (DLC) — official game/media** — [출처](https://store.steampowered.com/app/2778580/). 거대한 발광 나무와 성곽이 먼 풍경의 중심을 차지한다. 숲과 부드러운 햇빛 속 작은 기마 인물, 길과 자연물 계층.

<a id="s111"></a>
- **S111 · Tiny Glade — official game/media** — [출처](https://store.steampowered.com/app/2198150/). 따뜻한 조명 아래 동화풍 석재·목재 집과 장식, 미니어처 구도. 차가운 밤과 창문의 점 조명; 여러 구조물이 하나의 마을로 읽힌다.

<a id="s112"></a>
- **S112 · Ultros — official game/media** — [출처](https://store.steampowered.com/app/2386310/). 선명한 라임색 발광 물체와 어두운 전경, 다색 유기적 장식. 강한 마젠타·녹색 발광과 검은 하단 실루엣이 교차한다.

<a id="s113"></a>
- **S113 · Harold Halibut — official game/media** — [출처](https://store.steampowered.com/app/924750/). 조그만 인물과 실내 모형, 녹색 창과 따뜻한 실용광. 인형 얼굴과 옷의 물리적인 표면, 얕은 배경 심도.

<a id="s114"></a>
- **S114 · Still Wakes the Deep — official game/media** — [출처](https://store.steampowered.com/app/1622910/). 녹색 계열 자연스러운 실내, 책상·문·난간 등 현실적인 배치. 파란 조명과 밝은 문이 어둠 속에서 공간의 깊이를 만든다.

<a id="s115"></a>
- **S115 · Final Fantasy VII Rebirth — official game/media** — [출처](https://store.steampowered.com/app/2909400/). 밝은 야외 풍경 속 각기 다른 파티 실루엣. 청록색 공간과 보라색 공격 효과가 겹치는 3D 액션 장면.

<a id="s116"></a>
- **S116 · Silent Hill 2 (2024 remake) — official game/media** — [출처](https://store.steampowered.com/app/2124490/). 습한 도로의 반사와 자동차, 먼 거리의 짙은 회색 안개. 어두운 복도에서 국소 광원이 공간의 끝을 강조한다.

<a id="s117"></a>
- **S117 · Dispatch — official game/media** — [출처](https://store.steampowered.com/app/2592160/). 다양한 실루엣의 애니풍 인물과 하단 대화 선택지. 청록색 지도·작전 구역·인물 카드가 한 화면에 모인다.

<a id="s118"></a>
- **S118 · Absolum — official game/media** — [출처](https://store.steampowered.com/app/1904480/). 회색 석재 배경에서 보라색 공격 궤적과 밝은 명중 효과. 대도시 입구의 원근과 밝은 바닥, 작은 캐릭터 실루엣.

<a id="s119"></a>
- **S119 · Keeper — official game/media** — [출처](https://store.steampowered.com/app/3043580/). 노을 역광과 등대 실루엣, 넓은 여백 속 자연물. 마젠타·보라색 풍경과 수면, 원경의 큰 유기적 형태.

<a id="s120"></a>
- **S120 · Sword of the Sea — official game/media** — [출처](https://store.steampowered.com/app/2453160/). 청록 물결과 황금 피라미드, 밝은 수평선 위 이동 피사체. 길게 내려오는 빛과 청록색 이동 궤적, 수직 공간.

<a id="s121"></a>
- **S121 · The Midnight Walk — official game/media** — [출처](https://store.steampowered.com/app/2863640/). 푸른 밤 하늘과 비틀린 건물, 따뜻한 작은 불빛. 붉은 지붕과 푸른 어둠 속 작은 인물·모닥불 대비.

<a id="s122"></a>
- **S122 · CONTROL Resonant — official game/media** — [출처](https://store.steampowered.com/app/3669870/). 회색 도시에서 붉은 발광 인물과 효과가 강한 대비를 만든다. 기하학적으로 뒤틀린 도시와 황색 빛, 인물의 작은 실루엣.

<a id="s123"></a>
- **S123 · Phantom Blade Zero — official game/media** — [출처](https://store.steampowered.com/app/4115450/). 비에 젖은 회청색 공간과 서로 대비되는 인물 실루엣. 불꽃의 주황색이 어두운 흙·연기와 분리되어 보인다.

<a id="s124"></a>
- **S124 · SHINOBI: Art of Vengeance — official game/media** — [출처](https://store.steampowered.com/app/2361770/). 먹색과 옅은 종이색 배경에 황색과 붉은 포인트. 눈 덮인 푸른 흑백풍 공간에 불꽃과 강한 캐릭터 윤곽.

<a id="s125"></a>
- **S125 · Stellar Blade — official game/media** — [출처](https://store.steampowered.com/app/3489700/). 차가운 원형 구조 조명과 인물 의상·머리카락의 질감 대비. 먼지 낀 넓은 도시 폐허와 중앙의 기계적 대형 구조물.

<a id="s126"></a>
- **S126 · The Legend of Zelda: Ocarina of Time (2026 remake) — official game/media** — [출처](https://www.nintendo.com/en-gb/Games/Nintendo-Switch-2-games/The-Legend-of-Zelda-Ocarina-of-Time-3115664.html). 따뜻한 숲속 광원과 요정 빛, 작은 인물과 나무의 조형. 3인칭 전경 인물, 밝은 마을의 길과 지붕·상점 원경.

<a id="s127"></a>
- **S127 · Grand Theft Auto VI — official game/media** — [출처](https://www.rockstargames.com/VI/launch-gallery). 밝은 구름과 청록 바다, 해안선 위 비행기의 크기 대비. 도심 도로, 차량과 점포, 강한 낮 빛과 그림자의 대비.

<a id="s128"></a>
- **S128 · Alan Wake 2 — official game/media** — [출처](https://www.playstation.com/en-us/games/alan-wake-2/). 따뜻한 역광이 나무 사이를 비추고 원경이 안개로 분리된다. 자주색 광원 아래 어두운 인물 실루엣과 국소광.

<a id="s129"></a>
- **S129 · Dragon's Dogma 2 — official game/media** — [출처](https://store.steampowered.com/app/2054970/). 울창한 숲 위로 보이는 산맥과 성의 원경. 인물 얼굴과 천 소재, 손의 작은 발광 광원.

<a id="s130"></a>
- **S130 · Riven (2024 remake) — official game/media** — [출처](https://store.steampowered.com/app/1712350/). 호박색 창과 반복 금속 프레임의 복도. 푸른 하늘과 암벽, 계단과 목재·석재의 질감 대비.

<a id="s131"></a>
- **S131 · Dragon Age: The Veilguard — official game/media** — [출처](https://store.steampowered.com/app/1845910/). 청색 발광 바위와 어두운 숲/건축의 거대한 형태. 도시 골목의 냉·난색 조명과 전투 UI.

<a id="s132"></a>
- **S132 · Penny's Big Breakaway — official game/media** — [출처](https://store.steampowered.com/app/1955230/). 분홍색 외벽과 초록 발판, 단순하고 대비 높은 기하 형태. 주황·갈색 구역의 용암과 도약 가능한 발판.

<a id="s133"></a>
- **S133 · Star Wars Outlaws — official game/media** — [출처](https://store.steampowered.com/app/2842040/). 금속·주황 조명·사람들이 모인 생활 공간. 햇빛 아래 황갈색 지형과 원경 산맥, 작은 이동 피사체.

<a id="s134"></a>
- **S134 · ROUTINE — official game/media** — [출처](https://store.steampowered.com/app/606160/). 실물 기기처럼 보이는 버튼·금속·디스플레이. 녹색 계열 방과 화면 안의 기기, 물리적 제어 장치.

<a id="s135"></a>
- **S135 · Earthion — official game/media** — [출처](https://store.steampowered.com/app/3597580/). 작은 기체와 하늘·수목·지면이 픽셀 레이어로 구분된다. 밝은 구름이 반복되는 배경과 거대한 적 기체, 작은 탄환.

<a id="s136"></a>
- **S136 · Silent Hill f — official game/media** — [출처](https://store.steampowered.com/app/2947440/). 짙은 회색 일본 마을 거리와 전선, 축소된 시야. 중앙의 작은 인물을 둘러싼 붉은 꽃의 강렬한 패턴.

<a id="s137"></a>
- **S137 · Mafia: The Old Country — official game/media** — [출처](https://store.steampowered.com/app/1941540/). 역광이 들어오는 석재 아치형 공간과 걷는 인물들. 낮 광원의 오래된 석벽과 거리, 시대 소품.

<a id="s138"></a>
- **S138 · Dying Light: The Beast — official game/media** — [출처](https://store.steampowered.com/app/3008130/). 밝은 원경 산악 지역과 건물 지붕, 1인칭 시점의 공간감. 석재·목재 벽 사이 좁은 도시 골목의 낮 빛.

<a id="s139"></a>
- **S139 · Assassin's Creed Shadows — official game/media** — [출처](https://store.steampowered.com/app/3159330/). 노을과 산맥, 여러 겹으로 이어진 원경. 눈 덮인 성곽과 인물, 밝은 지면에서 명확한 실루엣.

<a id="s140"></a>
- **S140 · Assassin's Creed Black Flag Resynced — official game/media** — [출처](https://store.steampowered.com/app/3751950/). 청록색 바닷물과 해안 식생, 높이에서 내려다보는 배. 수중의 푸른 색감과 산호, 인물과 깊이감.

<a id="s141"></a>
- **S141 · 007 First Light — official game/media** — [출처](https://store.steampowered.com/app/3768760/). 밝은 역광과 두 인물의 명확한 측면 키포즈. 황색 차량과 도시 도로, 이동 방향과 속도 흐름.

<a id="s142"></a>
- **S142 · Halo: Campaign Evolved — official game/media** — [출처](https://store.steampowered.com/app/2806050/). 어두운 거대한 SF 건축과 밝은 구름, 큰 스케일 대비. 따뜻한 석양 아래 황갈색 지형·차량·보라색 발광 효과.

<a id="s143"></a>
- **S143 · Star Wars: Galactic Racer — official game/media** — [출처](https://store.steampowered.com/app/4078430/). 따뜻한 역광의 사막과 바위, 부유 레이싱 기체. 밝은 링 구조물과 물 위 주행, 주황색 광량 대비.

<a id="s144"></a>
- **S144 · Ace Combat 8: Wings of Theve — official game/media** — [출처](https://store.steampowered.com/app/2288340/). 고도 높은 하늘의 강한 태양광과 조종사·캐노피 실루엣. 활주로, 여러 기체의 외형과 원거리 HUD 표식.

<a id="s145"></a>
- **S145 · Khronos · glTF PBR material guide** — [공식 문서](https://www.khronos.org/gltf/pbr/). PBR maps, roughness, metallic, normal, transmission.

<a id="s146"></a>
- **S146 · Khronos · glTF 2.0 specification** — [공식 문서](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html). Color channel and texture encoding, alpha and material interoperability.

<a id="s147"></a>
- **S147 · Three.js · materials** — [공식 문서](https://threejs.org/manual/pages/materials.html). Built-in standard, physical, toon, unlit, custom materials.

<a id="s148"></a>
- **S148 · Three.js · MeshStandardMaterial** — [공식 문서](https://threejs.org/docs/pages/MeshStandardMaterial.html). Metalness and roughness, maps, environment.

<a id="s149"></a>
- **S149 · Three.js · Color Management** — [공식 문서](https://threejs.org/manual/pages/color-management.html). Linear working color space, sRGB and non-color textures.

<a id="s150"></a>
- **S150 · Three.js · ShaderMaterial** — [공식 문서](https://threejs.org/docs/pages/ShaderMaterial.html). WebGL custom shader uniform and attribute inputs.

<a id="s151"></a>
- **S151 · Three.js · WebGPURenderer** — [공식 문서](https://threejs.org/manual/pages/webgpurenderer). TSL, node materials, backend limitations, WebGPU / WebGL2 fallback.

<a id="s152"></a>
- **S152 · Three.js · WebGPU post-processing** — [공식 문서](https://threejs.org/manual/pages/webgpu-postprocessing.html). Node-based post, buffers, tone mapping and anti-aliasing.

<a id="s153"></a>
- **S153 · Unity 6.0 · URP Lit shader graph** — [공식 문서](https://docs.unity3d.com/6000.0/Documentation/Manual/urp/prebuilt-shader-graphs-urp-lit.html). Vertex/fragment context, material graph settings.

<a id="s154"></a>
- **S154 · Unity · Fullscreen shader graph URP** — [공식 문서](https://docs.unity.com/en-us/engine/6000.0/manual/materials-and-shaders/built-in/shaders-in-universalrp/prebuilt-shader-graphs-urp/fullscreen). Full-screen effect, blend and depth inputs.

<a id="s155"></a>
- **S155 · Unity · URP Decal shader graph** — [공식 문서](https://docs.unity.com/en-us/engine/6000.0/manual/materials-and-shaders/built-in/shaders-in-universalrp/prebuilt-shader-graphs-urp/decal). Projection material inputs and channel controls.

<a id="s156"></a>
- **S156 · Unity 6 · URP Sprite Custom Lit** — [공식 문서](https://docs.unity3d.com/kr/6000.0/Manual/urp/prebuilt-shader-graphs-urp-sprite-custom-lit.html). 2D custom lit and normal maps.

<a id="s157"></a>
- **S157 · Unity 6 · ShaderVariant** — [공식 문서](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/ShaderVariantCollection.ShaderVariant.html). Shader keyword variants and warming strategy context.

<a id="s158"></a>
- **S158 · Godot stable · Introduction to shaders** — [공식 문서](https://docs.godotengine.org/en/stable/tutorials/shaders/introduction_to_shaders.html). Spatial, CanvasItem, particle, sky, fog stages.

<a id="s159"></a>
- **S159 · Godot stable · Screen-reading shaders** — [공식 문서](https://docs.godotengine.org/en/stable/tutorials/shaders/screen-reading_shaders.html). Screen/depth sampling constraints.

<a id="s160"></a>
- **S160 · Godot stable · CanvasItem shaders** — [공식 문서](https://docs.godotengine.org/en/stable/tutorials/shaders/shader_reference/canvas_item_shader.html). Sprite masks, 2D texture and shader functions.

<a id="s161"></a>
- **S161 · Godot stable · VisualShaders** — [공식 문서](https://docs.godotengine.org/en/stable/tutorials/shaders/visual_shaders.html). Node shaders and custom expressions.

<a id="s162"></a>
- **S162 · Unreal Engine · Shading Models** — [공식 문서](https://dev.epicgames.com/documentation/unreal-engine/shading-models-in-unreal-engine). Lit, Unlit, skin, hair, clear coat and translucency models.

<a id="s163"></a>
- **S163 · Unreal Engine · Material Instances** — [공식 문서](https://dev.epicgames.com/documentation/unreal-engine/instanced-materials-in-unreal-engine). Master material instance parameters and shader recompilation.

<a id="s164"></a>
- **S164 · Unreal Engine · Post Process Materials** — [공식 문서](https://dev.epicgames.com/documentation/unreal-engine/post-process-materials-in-unreal-engine). Scene texture, blend ordering and render pass concerns.

<a id="s165"></a>
- **S165 · Unreal Engine · Real-time rendering optimization** — [공식 문서](https://dev.epicgames.com/documentation/unreal-engine/guidelines-for-optimizing-rendering-for-realtime-in-unreal-engine). Opaque/masked/translucent cost and material optimization.

<a id="s166"></a>
- **S166 · Microsoft Learn · HLSL programming guide** — [공식 문서](https://learn.microsoft.com/windows/win32/direct3dhlsl/dx-graphics-hlsl-pguide). Shader stages and language reference.

<a id="s167"></a>
- **S167 · Microsoft Learn · Direct3D 12 pipelines and shaders** — [공식 문서](https://learn.microsoft.com/en-us/windows/win32/direct3d12/pipelines-and-shaders-with-directx-12). Graphics and compute PSO and bindings.

<a id="s168"></a>
- **S168 · Microsoft Learn · PIX timing captures** — [공식 문서](https://learn.microsoft.com/en-us/windows/pix/timing-captures/timing-captures-overview). GPU/CPU timing captures, performance comparisons.

<a id="s169"></a>
- **S169 · Microsoft Learn · PIX shader profiling** — [공식 문서](https://learn.microsoft.com/en-us/windows/pix/gpu-captures/shader-profiling). Shader profiling and workload-level validation.

<a id="s170"></a>
- **S170 · Unity 6 · Reduce shader variants in URP** — [공식 문서](https://docs.unity.com/en-us/engine/6000.0/manual/materials-and-shaders/built-in/shaders-in-universalrp/shader-stripping). Variant stripping and render pipeline feature settings.

## 2026-12-28 · 실전 시각 효과, 업스케일링 및 GLSL 스킬

<a id="s171"></a>
- **S171 · Epic Games · Volumetric Fog** — [공식 자료](https://dev.epicgames.com/documentation/unreal-engine/volumetric-fog-in-unreal-engine). Participating media, light scattering, volumetric shadows and scalability.

<a id="s172"></a>
- **S172 · Three.js · Reflector** — [공식 자료](https://threejs.org/docs/pages/Reflector.html). Mirror-camera planar reflection and texture resolution.

<a id="s173"></a>
- **S173 · Three.js · FogExp2** — [공식 자료](https://threejs.org/docs/pages/FogExp2.html). Depth-dependent exponential squared fog.

<a id="s174"></a>
- **S174 · Three.js · BokehPass** — [공식 자료](https://threejs.org/docs/pages/BokehPass.html). Depth-of-field focus, aperture and maxblur.

<a id="s175"></a>
- **S175 · Three.js · UnrealBloomPass** — [공식 자료](https://threejs.org/docs/pages/UnrealBloomPass.html). Threshold and multiscale bloom blur.

<a id="s176"></a>
- **S176 · AMD GPUOpen · FSR SDK** — [공식 자료](https://gpuopen.com/amd-fsr-sdk/). Version-specific upscaling, analytical fallback, ML and Frame Generation support.

<a id="s177"></a>
- **S177 · AMD GPUOpen · FSR 2.2 game comparisons** — [공식 자료](https://gpuopen.com/news/meet-fsr2-2/). Official Need for Speed Unbound off/quality game comparison screenshots.

<a id="s178"></a>
- **S178 · AMD GPUOpen · FSR temporal upscaler** — [공식 자료](https://gpuopen.com/manuals/fidelityfx_sdk/techniques/super-resolution-upscaler/). Temporal feedback, motion vectors, reactive masks and integration.

<a id="s179"></a>
- **S179 · NVIDIA · DLSS versus spatial scaling (2021)** — [공식 자료](https://www.nvidia.com/en-us/geforce/news/nvidia-image-scaler-dlss-rtx-november-2021-updates/). Official Necromunda comparison with historical versions and settings.

<a id="s180"></a>
- **S180 · NVIDIA Developer · DLSS 4 integration with Streamline** — [공식 자료](https://developer.nvidia.com/blog/how-to-integrate-nvidia-dlss-4-into-your-game-with-nvidia-streamline). Super Resolution, Frame Generation, Ray Reconstruction integration and feature-specific support.

<a id="s181"></a>
- **S181 · NVIDIA Developer · Streamline SDK** — [공식 자료](https://developer.nvidia.com/rtx/streamline/get-started). Official SDK and temporal integration requirements including feature support and evaluation.

<a id="s182"></a>
- **S182 · gokayfem · Shader Skills** — [공식 자료](https://github.com/gokayfem/shader-skills/tree/6b5b79a60355a65126fede68501b22306bfc43be). External agent skill, procedural GLSL building blocks, bundler, checker, previews and docs.

<a id="s183"></a>
- **S183 · AMD GPUOpen · FSR Upscaling** — [공식 자료](https://gpuopen.com/amd-fsr-upscaling/). Upscaler support, current ML and analytical fallback distinctions.

<a id="s184"></a>
- **S184 · AMD GPUOpen · FSR Frame Generation** — [공식 자료](https://gpuopen.com/amd-fsr-framegeneration/). Frame interpolation, base FPS and feature-specific availability.

<a id="s185"></a>
- **S185 · AMD GPUOpen · FSR 2** — [공식 자료](https://gpuopen.com/fidelityfx-superresolution-2/). DEATHLOOP comparisons and temporal reconstruction for FSR 2.

## 2026-12-29 · 예산별 그래픽 및 날씨/VFX

<a id="s186"></a>
- **S186 · Epic Games · Contact Shadows** — [공식 자료](https://dev.epicgames.com/documentation/en-us/unreal-engine/contact-shadows-in-unreal-engine). Screen-space depth tracing for contact shadows; distinct from a baked or blob approximation.

<a id="s187"></a>
- **S187 · Unity URP 14 · TonemappingMode** — [공식 자료](https://docs.unity3d.com/kr/Packages/com.unity.render-pipelines.universal%4014.0/api/UnityEngine.Rendering.Universal.TonemappingMode.html). Neutral and ACES modes can differ in hue, saturation and contrast; renderer/version-specific behavior.

<a id="s188"></a>
- **S188 · Unity 6 · Particle System Renderer module** — [공식 자료](https://docs.unity3d.com/cn/6000.0/Manual/PartSysRendererModule.html). Billboard, stretched billboard and mesh rendering choices for particles.

<a id="s189"></a>
- **S189 · Unity 6 · ParticleSystem.textureSheetAnimation** — [공식 자료](https://docs.unity3d.com/ja/6000.0/ScriptReference/ParticleSystem-textureSheetAnimation.html). Particle texture flipbook animation support.

## 2026-12-30 · 실시간 패스 트레이싱과 RE ENGINE 사례

<a id="s190"></a>
- **S190 · 4Gamer · 2026년 RE ENGINE 패스 트레이싱 기술 해설** — [원문](https://www.4gamer.net/games/512/G051239/20261226003/). 사용자 제공 해설 기사. 핵심 적용 가능 기술을 선택하고 개발사 발표 및 공식 문서와 대조.

<a id="s191"></a>
- **S191 · CAPCOM R&D · GDC 2026 Implementing Real-Time Path Tracing in RE ENGINE** — [원문](https://docswell.com/s/CAPCOM_RandD/5DM2NL-gdc2026-implementing-real-time-path-tracing-in-re-engine). 공식 PT/RT 시각 비교 및 설계 발표. 공통 G-Buffer/material, light sampling, temporal reconstruction과 BVH 관리의 참고.

<a id="s192"></a>
- **S192 · NVIDIA · CAPCOM RE ENGINE path tracing Q&A** — [원문](https://developer.nvidia.com/blog/qa-how-capcom-brought-path-tracing-to-re-engine-across-pragmata-and-resident-evil-requiem/). 개발자 설명: reference renderer 검증, 실제 게임 렌더링과 소재 생산 파이프라인에 대한 교훈.

<a id="s193"></a>
- **S193 · Microsoft · DirectX Raytracing (DXR) Functional Spec** — [원문](https://microsoft.github.io/DirectX-Specs/d3d/Raytracing.html). RayQuery, AS, shader execution reordering 및 feature query 계약.

<a id="s194"></a>
- **S194 · Pharr, Jakob, Humphreys · Physically Based Rendering 4e: A Better Path Tracer** — [원문](https://www.pbr-book.org/4ed/Light_Transport_I_Surface_Reflection/A_Better_Path_Tracer). NEE와 BSDF 샘플링의 MIS, throughput, 정확한 광수송 평가.

<a id="s195"></a>
- **S195 · Bitterli et al. · Spatiotemporal Reservoir Resampling for Real-Time Ray Tracing with Dynamic Direct Lighting** — [원문](https://research.nvidia.com/publication/2020-07_spatiotemporal-reservoir-resampling-real-time-ray-tracing-dynamic-direct). ReSTIR 직접광의 reservoir 재샘플링과 시간·공간 후보 재사용; 단일 pixel RIS와 구분.

<a id="s196"></a>
- **S196 · Ouyang et al. · ReSTIR GI: Path Resampling for Real-Time Path Tracing** — [원문](https://research.nvidia.com/publication/2021-06_restir-gi-path-resampling-real-time-path-tracing). 간접광 multi-bounce path resampling; 논문 성능 수치를 임의 장면에 그대로 적용하지 않음.

<a id="s197"></a>
- **S197 · Epic Games · Path Tracer** — [원문](https://dev.epicgames.com/documentation/en-us/unreal-engine/path-tracer-in-unreal-engine). progressive path tracer, 하드웨어/플랫폼 지원 및 reference render 사용.

<a id="s198"></a>
- **S198 · Epic Games · Lumen Technical Details** — [원문](https://dev.epicgames.com/documentation/en-us/unreal-engine/lumen-technical-details-in-unreal-engine). 동적 GI와 반사 경로, 소프트웨어/하드웨어 방식 및 제약.

<a id="s199"></a>
- **S199 · Garrett Johnson · three-gpu-pathtracer** — [원문](https://github.com/gkjohnson/three-gpu-pathtracer). 웹 기반 path tracer의 별도 렌더 경로·지원 기능·버전/호환성 확인; 전 프로젝트 강제 금지.
