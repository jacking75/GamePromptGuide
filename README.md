# GamePromptGuide · AI 게임 개발 요청 가이드

**AI coding agents를 위한 게임 개발 프롬프트·그래픽 레퍼런스·검증 지식 베이스**

AI가 게임을 만들 수 있다는 것과 내가 원하는 게임을 만든다는 것은 다르다. 장르, 그래픽, 조작, 게임플레이, UI/UX, 카메라, 애니메이션, 성능을 명확하게 설명하는 법을 실제 개발 사례와 공개 자료에서 수집·종합했다. 단순 프롬프트 모음이 아니라 요구사항을 **관찰 가능한 실행 결과**로 바꾸는 것이 목표다.

> English: A searchable, engine-agnostic reference for directing AI coding agents to build the intended game, with visual style cards, genre patterns, prompt templates, worked examples and acceptance checks. Korean-first text with English identifiers and keywords.

## 바로 사용하기

```bash
git clone https://github.com/jacking75/GamePromptGuide.git
cd GamePromptGuide
python tools/search.py "애니풍 셀셰이딩" --category art-style
python tools/search.py "racing drift camera" --category genre
python tools/search.py "UI 포커스"
python tools/search.py --id art-anime-cel-shaded
```

파이썬 3.10+ 표준 라이브러리만 사용. 결과는 기본 JSON 형식으로 카드 ID, 키워드, 파일 경로, 이미지와 출처 ID를 반환한다. 실제 카드를 읽고 적용 기준만 골라 쓴다. 단순 키워드 매칭이며 임베딩이나 외부 API는 사용하지 않는다. 에이전트가 필요하면 `catalog/index.json`에서 직접 찾거나 한/영 검색어를 바꾸어 사용한다.

**에이전트에게 그대로 전달할 요청**

> 게임 개발 요청을 작성·개선할 때 GamePromptGuide 저장소의 AGENTS.md와 catalog/index.json을 참고해라. 내 목표에 맞는 게임 장르, 그래픽 스타일, 카메라·조작, UI, 검증 카드를 찾아서 구체적인 개발 요구로 바꿔라. 참조 그림은 관찰한 특징만 적용하고 실제 게임 플레이와 화면을 검증해라. 불필요한 기능을 임의로 추가하지 마라.

[게임 브리프](templates/game-brief.md) · [그래픽 브리프](templates/visual-brief.md) · [기존 게임 수정 요청](templates/change-request.md) · [코딩 에이전트 스킬](SKILL.md)

## 최신 콘솔·PC 게임의 그래픽 표현 (2024~2026 + 2023 기준작)

실제 공식 공개 이미지로 게임 91개를 비교하고, 구현에 활용할 표현 기법 22개를 정리했다. 각 카드에는 화면 관찰, 구현 요청 예시, 검수 조건과 공식 이미지 출처가 있다. 생성 콘셉트 아틀라스와 별개이며, 원본 게임 이미지 파일은 복제하지 않는다.

- [게임별 실제 사례 91개](game-references/README.md) · [2026 갤러리](game-references/gallery-2026.md) · [2025 갤러리](game-references/gallery-2025.md) · [2024 갤러리](game-references/gallery-2024.md)
- [그래픽 표현 기법 22개](graphics-techniques/README.md) · 실사 인물, 자연 환경, 애니메이션풍 3D, 카툰, 픽셀 2.5D, 스포츠, 레이싱, 공포, 시뮬레이션, 그래픽 UI 등
- AI 검색 예시: `python tools/search.py "Forza Horizon 6" --category game-reference`, `python tools/search.py "cinematic character" --category graphics-technique`.

**평가 리뷰 (2026-12-25):** [누락 및 평가 근거 보고서](reviews/graphics-coverage-2026-12-25.md). 59개 게임의 시상·전문가 선정/리뷰 근거를 연결했다. 나머지는 일반 표현 참고작. `python tools/search.py "lighting" --category game-reference --recognition technical-selection` 또는 `--recognition any`로 검색한다. [2023 기준작](game-references/gallery-2023.md).

## 셰이더(쉐이더) 선택 및 구현 가이드 · 36종

원하는 그래픽 표현에 따라 기본 재질, 정점/표면 셰이더, 화면 후처리, 렌더러 기능, compute를 구분한다. 36종 카드마다 언제 사용하고 어떻게 요청할지, 입력/파라미터, 실제 검수 조건과 성능·fallback을 제공한다.

- [전체 셰이더 선택표](shaders/README.md) · [장르별 조합](shaders/request-recipes.md) · [엔진별 구현](shaders/engine-mapping.md) · [검수·성능](shaders/qa-and-performance.md)
- **[그래픽 개선 실전 프롬프트 12종 + 전후 비교 스크린샷](shaders/visual-boost-prompts.md)** · [실제 3D ON/OFF 비교 13종](examples/visual-boost-lab/README.md)
- **[성능 예산별 그래픽 개선·레이싱 날씨/VFX](shaders/visual-quality-budget.md)** · 12개 영어 키워드 및 12가지 기술 요청, Low/Medium/High, 눈 덮임·타이어 눈가루·저비용 배기 불꽃. 실제 플레이와 GPU 예산으로 선택.
- 검색: `python tools/search.py "snow spray" --category shader-guide`, `python tools/search.py "procedural noise" --category shader-guide`.
- **[실시간 패스 트레이싱과 RE ENGINE의 실전 교훈](shaders/realtime-path-tracing.md)** · CAPCOM GDC 2026 원본 발표 기반, NEE/MIS·Streaming RIS·ReSTIR GI·Ray Reconstruction·GPU 최적화의 선택 기준과 실제 플레이 검수. 모든 프로젝트에 PT 도입을 강제하지 않음.
- [FSR/DLSS 설명과 공식 게임 비교](shaders/upscaling-fsr-dlss.md) · [Shader Skills (gokayfem) 사용 가이드](shaders/shader-skills-reference.md)
- [셰이더 요청 템플릿](templates/shader-brief.md) · [실행 가능한 GLSL 16종 비교](examples/shader-lab/README.md)
- AI 검색: `python tools/search.py "toon" --category shader`, `python tools/search.py "wetness" --category shader`

## 그래픽 스타일 비교 (12종)

같은 풍경의 표현을 바꾸어 시각 용어를 직관적으로 이해하기 위한 AI 생성 콘셉트 시안이다. **실제 게임·엔진 스크린샷이 아니다.** 12가지 스타일 각각에 대응하는 출시 게임의 공식 스크린샷· 미술 사례는 [시각 아틀라스 안내](assets/visual-atlas/README.md)에서 공식 원문 및 게임 화면 레퍼런스 사이트로 연결한다.

![Atlas A: 픽셀, 손그림, HD-2D, 로우폴리, 셀 셰이딩, 스타일화 페인터리](assets/visual-atlas/styles-a.png)

| A1 [픽셀 아트](art-styles/pixel-art.md) | A2 [손그림 2D](art-styles/hand-drawn-2d.md) | A3 [HD-2D](art-styles/hd-2d.md) |
|---|---|---|
| A4 [로우폴리](art-styles/low-poly.md) | A5 [Anime 셀 셰이딩](art-styles/anime-cel-shaded.md) | A6 [Stylized Painterly](art-styles/stylized-painterly-3d.md) |

![Atlas B: 사실풍, 레트로 3D, 수채화, 코믹북, 클레이, 벡터](assets/visual-atlas/styles-b.png)

| B1 [사실적 PBR](art-styles/realistic-pbr.md) | B2 [PS1풍](art-styles/psx-retro-3d.md) | B3 [수채화](art-styles/watercolor-storybook.md) |
|---|---|---|
| B4 [코믹북](art-styles/comic-book.md) | B5 [클레이](art-styles/clay-stop-motion.md) | B6 [미니멀 벡터](art-styles/minimalist-vector.md) |

스타일 카드에는 시각 특징·구체적인 요청·실패 사례·실행 화면 검증을 각각 넣었다. 화풍은 장르 및 카메라와 독립적으로 선택한다.

## 주제별 문서

| 주제 | 가이드 |
|---|---|
| workflow | [게임 개발 요청의 기본 구조](guides/request-framework.md) |
| graphics | [그래픽 방향을 정확하게 요청하는 법](guides/visual-direction.md) |
| gameplay | [게임플레이와 규칙, 손맛](guides/gameplay-loop.md) |
| camera | [카메라·시점·조작](guides/camera-control.md) |
| ui | [게임다운 UI/UX와 콘솔 조작](guides/console-ui-ux.md) |
| animation | [캐릭터 모델·텍스처·애니메이션](guides/assets-animation.md) |
| level-design | [레벨·맵·세계·콘텐츠 요청](guides/level-world.md) |
| feedback | [사운드·이펙트·피드백](guides/sound-feedback.md) |
| qa | [성능·품질 목표·프로파일링](guides/performance-quality.md) |
| workflow | [스크린샷·영상 레퍼런스 → 구현 요구](guides/reference-evidence.md) |
| qa | [에이전트 자체 검증과 사람의 플레이테스트](guides/agent-verification.md) |

## 장르 카드 (16종)

- [아케이드 레이싱 / Arcade Racing](genres/arcade-racing.md) — 출발→코너의 라인 선택→드리프트/부스트→추월→결승. 운전 조작에 즉시 반응하는 쾌감.
- [시뮬레이션 레이싱 / Sim Racing](genres/simulation-racing.md) — 연습→브레이킹 포인트→정확한 라인→랩 타임 개선.
- [스포츠 / Sports](genres/sports.md) — 공간과 타이밍을 판단→패스/슛/스윙→수비/교환→득점→다음 상황.
- [1인칭 슈터 / FPS](genres/fps.md) — 이동→시야/목표 판단→게임 내 교전→위치 변경 또는 재진입→목표 달성.
- [3인칭 액션 / Third-person Action](genres/third-person-action.md) — 이동→공간 확인→회피/공격 행동→피드백→다음 선택.
- [플랫포머 / Platformer](genres/platformer.md) — 관찰→점프/이동→착지→장애물 극복→체크포인트.
- [액션 RPG / ARPG](genres/action-rpg.md) — 탐색→전투와 자원 판단→보상→능력/장비 선택→다음 도전.
- [로그라이크·로그라이트 / Roguelike](genres/roguelike.md) — 런 시작→위험·보상 선택→조합 구성→실패 또는 클리어→새로운 런.
- [전략 / Strategy](genres/strategy.md) — 정보 파악→자원/배치/명령→상호작용→결과에 맞추어 다음 계획.
- [경영·생활 시뮬레이션 / Management Sim](genres/management-sim.md) — 계획→시설/일정/자원 배분→결과 관찰→개선·확장.
- [퍼즐 / Puzzle](genres/puzzle.md) — 관찰→규칙 추론→선택→결과 확인→해결/새 시도.
- [리듬 게임 / Rhythm](genres/rhythm.md) — 패턴 읽기→입력 타이밍→판정 피드백→연속 성공 및 난이도 변화.
- [오픈월드·탐험 / Open World](genres/open-world.md) — 관심 지점 발견→경로 판단→이동→발견/과제→다음 지점.
- [생존·호러 / Survival Horror](genres/survival-horror.md) — 탐색→위험 판단→회피/자원 선택→안전 지점→더 높은 긴장.
- [비주얼 노벨·서사 / Visual Novel](genres/visual-novel.md) — 장면 이해→선택→결과→새 정보/갈림길.
- [대전 격투 / Fighting](genres/fighting.md) — 거리/타이밍 판단→기본기·방어·반격 선택→라운드 승패.

## 복사하여 사용하기

- [게임 개발 브리프 / 신규 게임](templates/game-brief.md)
- [그래픽 스타일 브리프](templates/visual-brief.md)
- [기존 게임 수정 요청서](templates/change-request.md)
- [관찰 근거 카드 / Evidence](templates/reference-card.md)
- [게임 검증 보고서](templates/verification-report.md)
- [예시: 아케이드 레이싱 수직 조각](examples/racing-vertical-slice.md)
- [예시: 인물 3D 모델 조형 개선](examples/character-model-revision.md)
- [예시: 콘솔풍 FPS UI 전용 샘플](examples/ui-only-prototype.md)
- [예시: 스포츠 카메라와 연출 개선](examples/football-camera.md)

## AI가 읽기 쉬운 구조

```
AGENTS.md                  에이전트 진입점
SKILL.md                   필요한 자료를 선택하는 방식
catalog/index.json         207개 카드의 안정적인 ID, 분류, 한국어/영어 태그, 경로
catalog/schema.json        색인 형식
guides/                    요청 작성, 그래픽, 플레이, 조작, UI, QA
art-styles/                아틀라스 연결 12종
game-references/           91개 최신 게임 사례 및 공식 이미지 갤러리
shaders/                   36종 선택/요청 카드 + 엔진/장르/검수 가이드
graphics-techniques/       22개 그래픽 표현 기법
genres/                    장르별 게임 설계와 성공·실패 검증
templates/                 복사해 채울 문서
examples/                  완성된 프롬프트 예시
assets/visual-atlas/       원본 생성 시각 자료 및 출처
sources/                   189개 공개 출처와 요약/태그
tools/                     로컬 검색 및 색인 검사
tests/                     검색/색인 회귀 시험
```

검증: `python tools/validate.py`, `python -m unittest discover -s tests -v`.

## 자료 출처와 관련 프로젝트
[공개 자료 출처 목록](sources/README.md)에서 공식 문서/연구와 실제 제작자의 경험 글을 구분했다. 원문을 장황하게 복제하지 않고 요청에 적용할 부분을 요약·종합했다. [GameUIReference](https://github.com/jacking75/GameUIReference)는 장르 맞춤 콘솔 UI/UX에 특화된 관련 공개 자료다. 실제 게임 레퍼런스를 확인할 책임은 에이전트의 작업에 포함된다.

이 가이드는 특정 모델이나 엔진에 종속되지 않는다. 게임이 재미있는지는 사람이 직접 판단하고, 에이전트는 실제 조작·상태·시각·성능의 확인 가능한 증거를 제공한다. 생략한 기능과 미검증 조건은 숨기지 않는다.
