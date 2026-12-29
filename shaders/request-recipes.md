# 장르·그래픽 목표별 셰이더 요청 레시피

각 조합은 공식 공개 게임의 관찰되는 시각적 특징에서 가져온 독자적 개발 예시다. 해당 게임이 동일한 구현 알고리즘을 사용한다는 의미는 아니다. 처음부터 모두 적용하지 않고 1차 필수 → A/B 검수 → 옵션 효과 순서로 구현한다.

요청자의 구체적인 한 문장 프롬프트와 실제 ON/OFF 예시는 [빠른 그래픽 개선 12종](visual-boost-prompts.md)에서 찾아 사용한다. [FSR/DLSS](upscaling-fsr-dlss.md) · [shader-skills](shader-skills-reference.md).

## 1. 현실적인 오프로드 레이싱 (Forza Horizon 6·Crimson Desert의 환경 사례)

[Forza Horizon 6](../game-references/forza-horizon-6.md) · [Crimson Desert](../game-references/crimson-desert.md)

> PC 3D 아케이드 레이싱. 기존 엔진과 물리·입력을 유지. PBR metallic/roughness 기본 재질, 차 도장은 clearcoat, 타이어 고무는 비금속/높은 roughness, 돌과 흙은 normal, terrain splat의 도로 마스크. 반사는 HDRI/probe부터, 젖은 구간만 wetness 및 웅덩이·타이어 흔적 추가. 낮/비/저녁 장면의 동일 주행 카메라 캡처를 제공. 모션 블러는 기본 끄거나 약하게 하고 속도감은 FOV·지형 통과·차체 애니메이션으로. GPU budget 목표에서 부족하면 고급 반사부터 줄인다.

필수: [PBR](pbr.md), [clear coat](clearcoat-carpaint.md), [terrain](terrain-blending.md), [weather](wetness.md), [reflection](reflection.md). 선택: [decals](decals.md), [motion blur](motion-blur.md).

**겨울·비·야간 레이싱 보강:** [성능 예산별 그래픽 개선·레이싱 날씨/VFX](visual-quality-budget.md)의 Low/Medium/High 비교표와 눈 덮임, 타이어 눈가루, 배기 불꽃 프롬프트를 필요한 상황에만 선택한다. 색·접지·도로 가독성 먼저. 실시간 반사·볼류메트릭은 실제 이점과 프레임 예산을 확인한 후 추가한다.

## 2. 일본 애니풍 3D 캐릭터·액션 RPG

[Monster Hunter Stories 3](../game-references/monster-hunter-stories-3.md) · [Marvel Tōkon](../game-references/marvel-tokon.md)

> 두상/몸·복식 조형과 표정 리그 먼저. 캐릭터 3단계 toon ramp, 얼굴은 별도 shadow mask, 머리카락은 단순한 하이라이트를 디자인. 1080p 기준 1~2px의 윤곽선은 캐릭터 중심, 배경은 hand-painted/lit로 비교. 림 라이트와 스킬 VFX는 제한 팔레트, 판정과 예고가 서로 구분되도록. 실제 카메라 회전, 걷기, 전투, 역광에서 모델과 명암 검수. 원작 캐릭터·의상 복제 금지.

필수: [Toon](toon.md), [outline](outline.md), [painterly](painterly.md). 선택: [hit highlight](hit-highlight.md), [particle](particle.md).

## 3. 겨울 비·안개가 많은 심리 공포

[Silent Hill 2](../game-references/silent-hill-2.md) · [Still Wakes the Deep](../game-references/still-wakes-the-deep.md)

> 현실적인 어두운 골목. 실제 건물 조형과 벽의 normal/roughness, 젖은 도로, 제한된 광원 및 height fog 조합. 손전등과 문·상호작용 가독성 우선. 카메라 이동에서 광원과 안개 깊이가 일치하며 검은 화면만 만들지 마라. 더 높은 세팅에서만 국소 volumetric과 선택 반사. vignette·grain·distortion은 개별 옵션, 강제 섬광 금지.

필수: [PBR](pbr.md), [wetness](wetness.md), [fog](fog-volumetric.md), [color grading](color-grade.md). 선택: [reflection](reflection.md), [CRT/film](crt-film.md).

## 4. 2D 픽셀 액션 · HD-2D

[Animal Well](../game-references/animal-well.md) · [REPLACED](../game-references/replaced.md) · [Earthion](../game-references/earthion.md)

> 논리 해상도와 정수 스케일 설정, nearest 스프라이트와 배경 패럴랙스 분리. 팀색과 상태는 팔레트 마스크, 발광 단서는 한정된 색·모양, 명확한 판정. 3D 배경이 필요한 HD-2D는 픽셀 캐릭터의 선명도를 유지하면서 배경 조명과 심도는 별도 층. UI는 실제 출력 해상도로 보존. 이동/줌 비교와 비정수 창크기 검수.

필수: [pixel retro](pixel-retro.md), [sprite palette](sprite-palette.md), [unlit-emissive](unlit-emissive.md). 선택: [2D hit highlight](hit-highlight.md), [DOF](depth-of-field.md).

## 5. 작은 모형과 동화풍 건축·경영

[Tiny Glade](../game-references/tiny-glade.md) · [Harold Halibut](../game-references/harold-halibut.md)

> 모형 같은 조형, 작은 비대칭 표면, 자연스러운 재질 구분. 페인터리/수공예 texture와 광원은 별도로, 접촉 그림자·AO를 적절히. diorama 카메라의 DOF는 보기 옵션, 실제 건축/편집 모드의 선택과 배치 가독성 우선. 낮밤에서 따뜻한 창문 발광과 실제 조명을 구분. 건물 변형 시 지형과의 접촉 및 그림자를 검수.

필수: [painterly](painterly.md), [shadows/AO](shadows-ao.md), [emissive](unlit-emissive.md); 선택: [DOF](depth-of-field.md), [vertex deformation](vertex-deform.md).

## 6. SF 현대 액션·아날로그 UI

[CONTROL Resonant](../game-references/control-resonant.md) · [PRAGMATA](../game-references/pragmata.md) · [ROUTINE](../game-references/routine.md)

> 금속 표면·기계 접합부는 PBR, 조명과 자체발광을 구분. 네온 지정 마스크만 bloom, 홀로그램은 테두리 Fresnel과 상태 표시, 도구 스크린 내부에만 scanline. 디졸브와 충격 효과의 ON/OFF가 게임 상태와 일치하도록 하고, 화면 전체 UI가 왜곡되거나 읽기 어려워지지 않게 한다.

필수: [PBR](pbr.md), [emissive](unlit-emissive.md), [shield/hologram](shield-hologram.md), [UI SDF](ui-sdf.md); 선택: [dissolve](dissolve.md), [distortion](distortion.md), [CRT](crt-film.md).

[전체 셰이더 카드](README.md) · [사용자 요청 서식](../templates/shader-brief.md)
