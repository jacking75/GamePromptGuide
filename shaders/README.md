# 게임 셰이더 선택 가이드: 언제 무엇을 요청할까?

셰이더는 GPU에서 표면의 빛/색, 정점 위치, 화면 효과 또는 데이터 계산을 처리하는 프로그램이다. 재질(Material)은 셰이더와 입력 값의 설정이다. **셰이더는 게임 그래픽의 핵심이지만, 모델링/텍스처/조명/카메라/애니메이션/UX를 대체하지 않는다.** 기존 엔진 기본 재질에도 이미 셰이더가 있으므로 목표에 맞는 내장 기능 우선, 필요한 특수 효과만 커스텀 셰이더로 구현한다.

[장르별 구현 레시피](request-recipes.md) · [엔진별 구현법](engine-mapping.md) · [성능/검수](qa-and-performance.md) · [복사할 요청 템플릿](../templates/shader-brief.md)

**빠르게 적용할 요청:** [12가지 실전 프롬프트와 런타임 A/B 캡처](visual-boost-prompts.md) · [FSR/DLSS 해상도와 프레임 생성](upscaling-fsr-dlss.md) · [GLSL 에이전트용 shader-skills](shader-skills-reference.md).

**효과 선택과 예산:** [성능 예산별 그래픽 개선·레이싱 날씨/VFX](visual-quality-budget.md) — 12개 영어 키워드, 추가 기술별 요청, 눈·비·배기 효과의 저비용 구현, 실제 플레이 검수. 모든 효과를 한 번에 적용하는 가이드가 아니다.

**고급 광수송 및 실제 게임 엔진 참고:** [실시간 패스 트레이싱 · RE ENGINE](realtime-path-tracing.md). Hybrid RT/PT, NEE/MIS, Streaming RIS 및 ReSTIR GI, Ray Reconstruction, BVH·RayQuery 최적화를 적용 상황과 GPU 예산에 맞춰 선택한다.

## 1. 문제부터 고른다

| 화면에서 하고 싶은 것 | 우선 선택 |
|---|---|
| 실제 자동차·플라스틱·목재·돌 구분 | [PBR 표준 재질](pbr.md) |
| 필름 같은 인물 피부, 얼굴·머리카락 | [피부 SSS](skin-sss.md), [방향성 헤어](anisotropy-hair.md), 실제 3D 조형 |
| 애니풍 캐릭터의 명확한 명암/윤곽선 | [Toon ramp](toon.md), [outline](outline.md), 얼굴용 마스크 |
| 비 오는 도로, 거친 땅, 빗물 반사 | [wetness](wetness.md), [terrain](terrain-blending.md), [reflection](reflection.md) |
| 자연스러운 물·날씨·하늘 | [water](water.md), [fog](fog-volumetric.md), [sky](sky.md), [foliage wind](foliage-wind.md) |
| 캐릭터 소멸, 스킬, 상태 피드백 | [dissolve](dissolve.md), [particle](particle.md), [hit highlight](hit-highlight.md), [shield](shield-hologram.md) |
| 픽셀 아트·아날로그·코믹북 | [pixel](pixel-retro.md), [sprite palette](sprite-palette.md), [CRT](crt-film.md), [halftone](hatching-halftone.md) |
| 콘솔풍 HUD·선명한 아이콘 | [UI SDF/MSDF](ui-sdf.md)와 실제 게임 UI/UX, 입력 포커스 |
| 전체 장면 밝기와 색, 원근감 | [color grading](color-grade.md), [shadows/AO](shadows-ao.md) |
| 고속 움직임·가독성/선명도 | [AA/upscale](aa-upscale.md), [motion blur](motion-blur.md) (선택), 카메라와 게임 움직임 |

즉, 대부분의 재질은 기본 Lit/PBR. 셀 셰이딩과 디졸브 등은 특수 표면 프로그램. Bloom·LUT·DOF는 화면 후처리, Shadow/SSR/Volumetric은 셰이더와 엔진 지원 버퍼/렌더 단계가 함께 필요한 기능이다.

## 2. 실제 실행한 원리 비교

![16종 WebGL2 셰이더 교육용 런타임 캡처](../examples/shader-lab/shader-atlas.png)

[Shader Study Lab](../examples/shader-lab/README.md) · 원본 [HTML 예제](../examples/shader-lab/index.html) 다운로드 후 브라우저에서 열어 빛·효과 강도를 조절할 수 있다. PBR·SSS·반사/굴절·물은 각각의 원리를 표현한 근사이며 생산용 셰이더 또는 출시 게임의 실제 구현은 아니다.

## 3. AI 검색

~~~bash
python tools/search.py "셀 셰이딩" --category shader
python tools/search.py "rain wetness" --category shader
python tools/search.py "outline" --category shader
python tools/search.py "compute" --category shader
python tools/search.py --id shader-clearcoat-carpaint
~~~

결과에는 사용 상황, 파일/카드 ID, shaderFamily, 조절 파라미터, 비용/대안, 구체적인 요청 및 검수 조건이 있다. 먼저 목적에 맞는 카드 1~3개를 찾아서 실제 프로젝트 렌더러/플랫폼에 맞춘다. 같은 장르라도 원하는 표현과 실제 목표 GPU에 따라 조합이 달라진다.

## 4. 유형별 전체 카드 (36개)

| 셰이더·렌더 기법 | 단계 | 사용 상황 |
|---|---|---|
| [PBR 표면 · 금속/거칠기](pbr.md) | material | 실사풍 금속·돌·나무·플라스틱·의복, 대부분의 3D 게임 |
| [노멀·높이·패럴랙스](normal-height.md) | material | 돌 벽·벽돌·금속 흠집·도로의 미세 요철, 탑뷰·근접 시점 |
| [차량 도장 · Clear Coat](clearcoat-carpaint.md) | material | 자동차, 헬멧, 고광택 페인트, 래커 목재 |
| [비등방성 반사 · 머리카락/헤어](anisotropy-hair.md) | material | 머리카락, 브러시드 금속, 섬유, 방향성 반사 |
| [피부·왁스 · Subsurface Scattering (SSS)](skin-sss.md) | material / renderer | 사실적 인물 피부, 귀, 잎, 밀랍, 부드러운 반투과 재질 |
| [셀 셰이딩 · Toon / Cel](toon.md) | material | 일본 애니메이션풍 3D, 캐릭터, 카툰, 명암 단계 제어 |
| [외곽선 · Inverted Hull / Screen Edge](outline.md) | material / postprocess | 애니풍 인물, 선택 가능 물체, 만화풍 환경, 실루엣 강조 |
| [회화적 음영 · Stylized/Painterly](painterly.md) | material / postprocess | 손그림 같은 3D, 동화, 디오라마, 페인터리 액션 |
| [픽셀·레트로 PSX · 해상도/양자화](pixel-retro.md) | material / postprocess / vertex | 2D 픽셀, 8·16비트, PS1풍 3D, HD-2D |
| [2D 스프라이트 · 팔레트/노멀/마스크](sprite-palette.md) | material | 2D 캐릭터, 팀 색, 표정/피격, 2D 조명 |
| [Unlit · Emissive · 네온 발광](unlit-emissive.md) | material / postprocess | 네온 사인, 마법 룬, UI 아이콘, 에너지 효과 |
| [유리·얼음 · Transmission/Refraction](glass.md) | material / renderer | 창문, 물병, 얼음, 투명 보호막 |
| [물 · 바다/강/호수/수중](water.md) | material / vertex / renderer | 수면, 바다 레이싱, 개울과 폭포, 수중 경관 |
| [비·젖은 표면 · Wetness/Puddles](wetness.md) | material / renderer | 비 오는 도로, 젖은 옷, 습한 벽·돌, 웅덩이 |
| [지형 · Splat/Height/Triplanar](terrain-blending.md) | material | 산악·오프로드·오픈월드·잔디/돌/흙 전환 |
| [잔디·나뭇잎 · Wind/Transmission](foliage-wind.md) | vertex / material | 숲, 잔디, 나무, 깃발, 풀잎 움직임 |
| [디졸브 · 생성/소멸/텔레포트](dissolve.md) | material / vertex | 스폰, 사라짐, 포탈, 아이템 획득, 마법 |
| [방어막·홀로그램 · Fresnel/Scanline](shield-hologram.md) | material | SF 보호막, 스킬 범위, 홀로그램 표시 |
| [피격·선택·상호작용 강조](hit-highlight.md) | material / postprocess | 적 피격, 아이템 선택, 턴제 유닛 선택, 접근 가능 물체 |
| [입자 · 연기/불꽃/스파크/마법](particle.md) | material / compute (선택) | 먼지, 비, 연기, 불꽃, 발광 입자와 마법 |
| [열기·충격파 · Screen Distortion](distortion.md) | material / postprocess | 엔진 열기, 마법 공기 파동, 수면 왜곡, 순간 충격파 |
| [데칼 · 표면 흔적/경로/오염](decals.md) | material / renderer | 발자국, 타이어 자국, 녹, 먼지, 바닥 표시 |
| [안개 · 거리/높이/볼류메트릭](fog-volumetric.md) | renderer / postprocess | 숲, 공포, SF 실내, 산악 원경, 빛줄기 |
| [하늘 · 대기 산란/구름](sky.md) | renderer / material | 오픈월드, 항공·레이싱, 낮밤 시간대, 구름/노을 |
| [그림자·접촉 음영 · Shadow/AO](shadows-ao.md) | renderer / material | 물체가 공중에 떠 보임, 실내 접촉, 모델의 공간감 |
| [반사 · Probe/SSR/Planar/RT](reflection.md) | renderer / material | 유광 금속·차·물·유리·거울·실내, 실사풍 |
| [컬러 그레이딩 · HDR/Tone Mapping/LUT](color-grade.md) | postprocess / renderer | 영화적/애니/공포 분위기, 장면별 통일된 색감 |
| [피사계 심도 · Depth of Field](depth-of-field.md) | postprocess | 대화·연출·디오라마·포토 모드, 원거리 배경 분리 |
| [모션 블러 · 카메라/물체 속도](motion-blur.md) | postprocess / renderer | 고속 레이싱, 컷신, 액션 (선택적) |
| [안티앨리어싱/업스케일 · FXAA/TAA/MSAA/TSR](aa-upscale.md) | renderer / postprocess | 모서리 계단, temporal shimmering, 해상도 성능 타협 |
| [CRT·필름·비네트 · 스타일 후처리](crt-film.md) | postprocess | 레트로 아케이드, 아날로그 공포, 감시 모니터, 필름풍 |
| [UI · SDF/MSDF · 마스크와 프로그레스](ui-sdf.md) | material / postprocess (UI) | 콘솔형 UI, 텍스트/벡터 아이콘, 원형 게이지, 선택 효과 |
| [정점 변형 · 구부림/출렁임/흔들림](vertex-deform.md) | vertex | 깃발, 물체 스쿼시, 풀, 천 연출, 스타일화 동작 |
| [Compute Shader · 대량 입자/물결/시뮬레이션](gpu-compute.md) | compute / renderer | 대량 시각용 입자, 유체 근사, terrain compute, GPU culling |
| [만화 잉크·해칭·하프톤](hatching-halftone.md) | material / postprocess | 코믹북, 흑백 만화, 2D 스타일 액션 |
| [포탈·장면 전환 · Portal/Stencil](portal.md) | material / renderer | 마법 문, 텔레포트, 다른 세계 창, 전환 연출 |

## 5. 공통 구현 원칙

- 색 텍스처(sRGB)와 normal/roughness/metallic 등 data 텍스처(linear)를 구분한다. 엔진의 tonemapping/output transform을 중복하지 않는다.
- 셰이더의 입력·좌표계·uniform·단위와 default/range, blend/depth/cull, 버퍼 계약을 문서화한다.
- 게임 플레이의 판정/충돌/상태 수치는 게임 로직으로 유지하며 셰이더는 시각 표현. 실제 시각 geometry와 collider가 다른 경우 명시한다.
- 구현 후 동일 장면 A/B, 실제 플레이 화면/이동·여러 해상도·fallback·GPU 시간을 검증한다. 성능 예산은 타깃 GPU 기준으로 측정하며 숫자를 지어내지 않는다.
