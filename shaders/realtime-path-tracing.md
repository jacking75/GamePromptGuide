# 실시간 패스 트레이싱 · RE ENGINE에서 얻을 수 있는 실전 교훈

**검색:** path tracing, 패스 트레이싱, 레이트레이싱, global illumination, 간접광, G-Buffer, RayQuery, DXR, NEE, Streaming RIS, MIS, BSDF, ReSTIR GI, Ray Reconstruction, BVH, SER.

2026-12-30 [4Gamer 기사 원문](https://www.4gamer.net/games/512/G051239/20261226003/)이 소개한 GDC 2026 발표를 [CAPCOM 기술연구소 공식 슬라이드](https://docswell.com/s/CAPCOM_RandD/5DM2NL-gdc2026-implementing-real-time-path-tracing-in-re-engine)와 대조했다. 아래는 자체 엔진과 기존 게임의 그래픽을 개선할 때 가치가 있는 기술만 선별한 **독자적인 구현/요청 가이드**다. RE ENGINE을 복제하라는 요청이 아니며 자체 실기기 패스 트레이싱 테스트는 수행하지 않았다.

## 1. 왜 쓸까? 어떤 화면에서 차이가 나는가?

레이트레이싱은 광선을 이동시키며 3D 형상과의 교차를 찾는 기술이다. 패스 트레이싱은 이를 사용해 광원이 물체 여러 곳에서 반사·투과된 결과를 확률적으로 적분한다. 물체 간 색 번짐, 창을 통과한 빛이 방 전체를 밝히는 간접광, 화면 밖 물체가 거울에 비치는 현상, 재질에 맞는 반사/그림자가 자연스러워진다. 게임의 실시간 RT는 그림자, 반사, GI 등 일부 효과를 독립적으로 사용하기도 한다.

의미가 큰 장면: 실내/복도/창을 통해 비치는 빛, 젖은 도로·거울·유리·광택 금속, 다양한 발광 간판이 있는 야간 도시, 인물의 머리카락·천·피부. 맑은 야외에서도 지면 반사색의 차이는 보일 수 있지만 대규모 식생 AS 구축·동적 업데이트 비용과 균형을 맞춰야 한다. **저폴리 모델이나 빈약한 재질을 그대로 두고 PT만 켠다고 AAA급이 되지는 않는다.** 법선, 실측 비율, 표면 재질, 적절한 광원, 노출 제어가 먼저다.

### 실제 개발사 비교 자료

- [CAPCOM GDC 2026 슬라이드](https://docswell.com/s/CAPCOM_RandD/5DM2NL-gdc2026-implementing-real-time-path-tracing-in-re-engine), 6~8페이지: 기존 RT와 PT 화면 및 그림자/반사/차폐 디테일 비교. 9~12페이지: 파이프라인과 직접광 샘플링. 30~35페이지: DLSS RR 가이드 버퍼로 개선하는 시간적 오류 사례.
- [CAPCOM 엔지니어 인터뷰 — NVIDIA](https://developer.nvidia.com/blog/qa-how-capcom-brought-path-tracing-to-re-engine-across-pragmata-and-resident-evil-requiem): 두 타이틀의 실제 제작 경험, 소재/법선 검수와 조명의 관계.
- [PRAGMATA](../game-references/pragmata.md), [Resident Evil Requiem](../game-references/resident-evil-requiem.md): 화면 표현 참고 카드. 원본 발표/게임 이미지는 복제하지 않는다. 개발사 비교 슬라이드이지 이 저장소의 독립 벤치마크나 특정 그래픽 카드의 FPS 증명이 아니다.

## 2. RE ENGINE 사례에서 유용한 기술 선택

CAPCOM 발표에서 두 렌더 모드는 공통 재질 평가와 RayQuery를 재사용한다. 주요 가시 표면은 래스터 G-Buffer로 찾고 PT 모드의 lighting 단계는 직접광까지 대체하며, BVH 작업은 별도 큐를 활용한다. 광원 선택에 Streaming RIS를 사용하고, ReSTIR GI는 선택적이며 DLSS Ray Reconstruction이 노이즈 처리를 담당한다. 이 사실은 공개 발표 범위에 해당한다. DXR 지원 자체가 두 게임의 PT 메뉴 활성화나 성능을 보장하지 않는다.

| 기술 | 무엇이 좋아지는가 | 적용할 가치가 큰 경우 |
|---|---|---|
| Hybrid raster + PT | 가시 표면은 빠르게 찾고 실제 반사/간접광을 추적할 수 있다 | 자체 deferred renderer에서 동일한 material 데이터를 재활용할 때 |
| NEE / 중요도 샘플링 / MIS | 적은 샘플로 작은 광원과 반짝이는 재질을 더 안정되게 계산한다 | emissive 간판이나 실내 조명의 노이즈가 심할 때 |
| Streaming RIS / Light Grid | 관련 있는 많은 광원 중 적은 후보를 확률적으로 검토하고 모든 후보의 저장을 줄인다 | 복수 광원이 성능 병목인 장면에 한정 |
| BSDF / PDF / Russian Roulette | 거칠기·반사·투과에 맞춰 추적하고 영향이 작은 경로를 확률적으로 종료한다 | 일반 PBR 기반 path integrator 구현·개선 |
| ReSTIR GI | 현재/과거/근처 경로 후보를 재사용하여 제한된 ray budget으로 간접광 안정성 개선 | 간접광 노이즈·잔상이 측정된 고급 PT 모드 |
| Denoising / Ray Reconstruction | 작은 spp의 noisy radiance에서 움직임 속에서도 안정적으로 화면 복원 | 실시간 PT에 필수적인 품질 작업, 단 SDK 지원 확인 |
| BVH + RayQuery / SER | 광선 교차/재질 제어 및 GPU 실행 효율 개선 가능 | 자체 DXR 렌더러에서 실제 AS/셰이더 병목이 있는 경우 |

NEE/MIS/BSDF/ReSTIR의 일반 원리는 [PBRT 4판](https://www.pbr-book.org/4ed/Light_Transport_I_Surface_Reflection/A_Better_Path_Tracer), [ReSTIR DI 논문](https://research.nvidia.com/publication/2020-07_spatiotemporal-reservoir-resampling-real-time-ray-tracing-dynamic-direct), [ReSTIR GI 논문](https://research.nvidia.com/publication/2021-06_restir-gi-path-resampling-real-time-path-tracing) 참조. 아래 구현 접근은 일반적인 제안으로, 발표 자료에 없는 엔진 내부 구현을 사실처럼 서술하지 않는다.

## 3. AI 에이전트에게 복사하여 요청할 프롬프트

### P1. 기존 게임에서의 그래픽 개선 (가장 일반적인 요청)

> 현재 엔진, 렌더링 경로 및 실제 목표 GPU를 먼저 확인해 줘. 동일한 장면에서 낮은 조도의 실내, 창부터 들어오는 간접광, 화면 밖 물체의 반사, 유리와 금속, 작은 발광 조명을 자연스럽게 표현해 줘. 기존 PBR 재질/조명/노출을 유지하고 RTX 지원을 가정하지 말아 줘. 지원되는 native RT/PT 경로가 있다면 사용하고, 없으면 probe·lightmap·SSR·소프트 섀도 또는 기존 GI로 목표에 가까운 품질을 구현해 줘. Low/Medium/High에 맞는 효과를 선택하고 실제 플레이에서 이동 중 잔상과 반사, 그림자, GPU 프레임 시간까지 비교해. 새 렌더러를 만드는 일은 필요한 경우에만 제안해 줘.

### P2. 자체 렌더링 엔진에서 광수송 개선 (고급)

> 기존 raster/PBR 재질을 보존하면서 RT/PT 경로를 선택형으로 추가해 줘. 실제 API/하드웨어 기능을 검사하고 primary visible surface, depth, normal, material ID, velocity를 기존 G-Buffer에서 활용할 수 있는지 확인해. BVH/AS, shadow와 continuation ray, BSDF sampling 및 PDF, NEE/MIS, emissive geometry와 환경광, depth cap/Russian Roulette, HDR radiance와 temporal denoising을 분리 검증해. 처음에는 작은 실내 기준 장면과 CPU/offline 고샘플 reference를 맞추고, 정확성 확인 후 shader/AS/GPU memory를 최적화해. 실시간 모드가 예산을 넘기면 hybrid나 baked fallback을 유지하고, 기능 미지원 장치에서 강제하지 말아 줘.

### P3. 다수 광원 및 간접광 노이즈 개선 (PT 엔진이 이미 있을 때)

> 동적 광원과 작은 emissive 표면의 직접광/간접광에서 발생하는 노이즈가 실제 병목인지 측정해. 먼저 light sampling의 PDF 및 NEE/MIS를 검증하고, 다수 광원은 light grid/cluster 또는 light tree로 관련 후보를 줄여. 후보 생성과 선택 확률, reservoir 가중치를 올바르게 유지하는 streaming RIS는 기존 방식 대비 오차/비용으로 검증하고, ReSTIR GI는 간접광 노이즈가 남는 경우에만 선택 옵션으로 비교해. 움직이는 조명·차폐·카메라 cut·disocclusion 및 재질 변화에서 이전 정보가 잘못 재사용되지 않게 해.

### P4. 레이 재구성과 시간적 안정성 (실제 지원 SDK일 때)

> 입력 noisy radiance와 선형 depth, normal, roughness, motion vector, 관련 diffuse/specular 정보의 계약을 사용 중인 Ray Reconstruction/denoiser SDK의 버전에 맞춰 검증해. 움직이는 피사체·거울·피부·반투명 유리·비 입자의 세부가 사라지거나 잔상이 생기지 않는지 확인해. 지원되는 guide/mask를 올바르게 공급하고 카메라 컷·해상도 변경·장면 reset 때 history를 무효화해. RR 활성 여부와 업스케일링/프레임 생성은 별도로 표시해. 미지원 GPU에서는 검증된 denoiser 또는 기존 RT/raster 모드를 사용해.

## 4. 기술별 구현 및 실패 방지

### 4.1 Primary hit / G-Buffer / RayQuery / BVH

- 기존 렌더러가 이미 제공하는 depth, view/world position 재구성, geometric/shading normal, material ID 및 motion vector의 정합성을 확인한다. 표면 해석과 roughness/normal map의 의미를 경로별로 공유하고 같은 albedo와 lighting input으로 비교한다.
- Inline ray tracing은 DXR의 RayQuery 기능이다. 일반 compute/shader에서 교차 결과를 얻고 hit shading을 직접 제어한다. DXR의 TraceRay + shader table 방식과 비용/기능을 비교할 수 있지만 무조건 더 빠르다고 보장하지 않는다. API feature query, shader target, AS 주소와 descriptor lifetime, alpha cutout, winding, geometry mask를 테스트한다.
- BLAS(개별 메시), TLAS(인스턴스) 빌드/업데이트와 메모리·동적 스키닝 비용을 separately 기록한다. 비동기 작업은 queue fence/resource barrier와 lifetime 정확성이 먼저이며 CPU/GPU 겹침으로 실제 개선되는지 측정한다.
- 바운스마다 작업 분할하는 방식과 여러 바운스를 한 kernel에서 처리하는 방식은 dispatch/memory traffic, register pressure/spill, occupancy, divergence가 다르다. 작은 고정 장면에서 GPU capture로 선택. SER은 지원되는 API/SM/driver/device에서만 비교, 비지원 fallback 보존. 특정 발표의 향상 수치를 자신의 프로젝트에 약속하지 않는다.

### 4.2 NEE + BSDF + MIS

- NEE(Next Event Estimation): 현재 표면에서 광원 샘플을 직접 선정하고 visibility ray로 차폐 여부를 확인하여 직접 조명을 추정한다. 작은 발광체의 우연한 hit만 기다리면 분산이 크다. 실제 emissive mesh는 면적/색/세기에 맞춘 직접 샘플러를 고려한다.
- BSDF는 반사/투과 산란을 포괄한다. diffuse cosine, GGX 등 기존 재질에 맞는 sample/evaluate/pdf 일치가 핵심이다. throughput을 일반적인 의미에서 `beta *= f * abs(dot(n, wi)) / pdf`로 갱신한다. 실제 lobe, delta distribution, eta, shading-normal 보정 등의 세부는 integrator에 맞게 처리한다. 새로운 방향의 샘플링 확률이 0인 경우를 포함해 NaN/Inf를 검증한다.
- MIS(Multiple Importance Sampling): 서로 다른 직접광 추정법이 동일한 경로에 기여할 수 있다. 두 방법의 PDF를 **동일한 measure**(예: solid angle)로 변환하여 weight를 계산한다. 무가중 합산하면 조명이 이중 계산되므로 금지한다. delta light/specular는 별도 처리한다.
- Russian Roulette(경로 확률 종료): 초기 바운스가 지난 뒤 throughput에 맞게 경로를 확률적으로 종료하고 남긴 경로의 weight를 생존 확률로 나눈다. 일괄 darkness threshold로 잘라 내면 편향이 생길 수 있다. maximum depth는 별도 품질 절충이다. Ray Reconstruction과 약어 RR이 같아 혼동하지 않는다.
- 테스트: 검정 방, 흰 면의 한 광원, 색 면 앞 흰 물체, 작은 emissive 패널, 광택/거친 두 구, 거울에만 보이는 영역. 직접광만/간접광 포함, NEE off/on, MIS off/on, 각기 실제 reference energy 및 variance 비교.

### 4.3 여러 광원, Streaming RIS, ReSTIR GI

- 광원 공간 인덱스는 후보를 줄이는 도구다. 제한 범위의 광원은 위치/범위별 grid/cluster를 사용하거나 tree를 고려한다. 방향광/환경광은 영향을 받는 영역 특성이 다르므로 별도로 처리할 수 있다. 관련 없는 광원을 제거하되 실제 기여가 있는 광원 누락을 검출한다.
- Reservoir의 기초는 후보별 가중치와 누적 weight의 유지, 확률적으로 하나를 선택하는 것이다. 모든 후보를 저장할 필요가 없지만 후보 PDF, 총 weight 및 estimator 보정은 필요하다. 최고 밝기 광원만 선택하는 것은 RIS가 아니다. 작은 후보 수로 시작하고 1/16/32 등 변화는 자신의 장면에서 GPU ms/오차를 측정하며 결정한다.
- **Streaming RIS는 전체 ReSTIR DI가 아니다.** 개발사 사례를 참고하더라도 직접광 후보의 단일 표면 내 선택과 공간·시간 reservoir reuse는 다른 범위이며, 후자에 필요한 history와 검증 비용을 따로 판단한다.
- ReSTIR GI는 기존 간접광에 재사용 결과를 추가 가산하는 트릭이 아니라 간접 경로 추정 효율을 개선하는 알고리즘이다. 공간/시간의 이전 후보를 재평가/재사용할 때 geometry/visibility/material/history 유효성 검사와 weight/estimators가 필요하다. 이전 조명 이동·깜박임·차폐·카메라 급회전에서 stale light leak, ghosting, bias가 생기지 않는지 high-spp 기준으로 비교한다.
- 실용적 판단: 광원 수가 적으면 일반 직접광 샘플링/기존 GI가 더 단순할 수 있다. ReSTIR까지 억지로 구현하지 않는다. 여러 광원이 밀집한 장면에서 이점이 입증될 때 채택한다.

### 4.4 Ray Reconstruction / denoising

- 실시간 ray budget에서는 raw radiance noise가 생기므로 temporal/spatial reconstruction을 고려한다. 일반 temporal accumulation + edge-aware spatial filter도 기본 대안이다. Motion vector convention, linear depth, surface normals/roughness, color/exposure, history reset, valid pixels, specular motion 등 필요한 입력은 선택 SDK 공식 문서를 따른다. SDK 미사용 상태의 blur는 RR이 아니다.
- 피부/흐린 유리 등 렌더 단계가 별도인 효과, 물결·비·머리카락 등 작은 움직이는 요소를 검증한다. 가이드 buffer/mask의 지원 여부를 확인하고 잘못된 motion/noisy history가 세부를 지우거나 ghosting을 만들지 않게 한다. [NVIDIA Streamline 통합 안내](https://developer.nvidia.com/blog/how-to-integrate-nvidia-dlss-4-into-your-game-with-nvidia-streamline)에 맞추어 SDK별 입력을 확인한다.
- DLSS Super Resolution(업스케일) / Ray Reconstruction(광선 노이즈 복원) / Frame Generation(표시 프레임 보간·생성)은 다르다. 입력 해상도와 실제 렌더 프레임 수, latency까지 분리해서 표시한다. FSR이나 DLSS를 켰다고 PT 또는 RR을 자동으로 지원한다고 추정하지 않는다. [기존 FSR/DLSS 가이드](upscaling-fsr-dlss.md).

## 5. 성능 예산에 따른 추천 (실용적인 순서)

| 목표 | 추천 경로 |
|---|---|
| Low / 웹 3D | 좋은 모델과 PBR, baked lighting/lightmap·probe·간접색·그림자/접지, 환경맵, 제한적 SSR 또는 planar가 정말 유용할 때만. 실제 PT 강제하지 않음. |
| Mid / 일반 PC | 지원되는 기존 hybrid RT/GI/반사 중 필요한 효과부터. SPP·ray count·internal scale와 denoiser history를 제어. 기존 raster fallback. |
| High / ray-tracing 지원 PC | 검증된 PT 옵션을 선택형으로 도입. 적은 rays/bounces로 시작해서 reference와 비교한 후 성능·노이즈를 개선. RR은 실제 GPU/SDK 지원 때만. |
| Film / 정지 포토모드 | progressive accumulation/offline 고샘플 기준 이미지 또는 정지 물체 검토. 조작 중 실시간 플레이와 별도로 성능 표기. |

예산은 프로젝트의 실제 대상 GPU와 해상도, CPU/RAM, VRAM, 프레임 시간(60fps 기준 전체 16.67ms, 30fps 33.33ms)에 맞춘다. PT 자체는 단일 shader 효과보다 큰 아키텍처 변경이다. 기존 엔진이 지원하는 기능을 우선 사용한다.

- Unreal: [Path Tracer](https://dev.epicgames.com/documentation/en-us/unreal-engine/path-tracer-in-unreal-engine)와 [Lumen](https://dev.epicgames.com/documentation/en-us/unreal-engine/lumen-technical-details-in-unreal-engine) 경로의 목적/기능 차이. 엔진 버전별 실제 모드와 지원 플랫폼을 확인한다. Lumen을 full PT라고 부르지 않는다.
- Three.js/web: 기본 PBR + 최적화된 raster lighting. [three-gpu-pathtracer](https://github.com/gkjohnson/three-gpu-pathtracer)의 실제 버전·호환성을 확인하여 정지 검토/별도 렌더 옵션으로 비교할 수 있으나, 해당 방식은 네이티브 DXR RayQuery의 동등 구현이 아니다. WebGPU/WebGL 기능과 동적 객체/애니메이션 지원 및 실제 프레임을 확인한다.
- D3D12 자체 엔진: [DXR functional specification](https://microsoft.github.io/DirectX-Specs/d3d/Raytracing.html)의 feature query/inline raytracing/AS/precision/SER 조건과 vendor SDK 문서를 기준으로 구현. 지원 확인 없이 외부 라이브러리 설치/렌더러 교체하지 않는다.
- 다른 엔진도 공식 지원하는 GI/반사/denoiser와 target을 먼저 확인한다. unsupported 명시, 파일 출력 또는 낮은 품질 경로를 구분.

## 6. 실제 플레이 기준 검수

한 장의 눈에 띄는 스크린샷 대신 비교 장면을 하나 정한다: 작은 숲가 집(외부, 실제 창/문으로 진입, 실내 밝은 창과 어두운 벽, 목재 가구, 광택 물체, 작은 발광 조명, 유리, 화면 밖 반사 대상). 낮/저녁과 고정 카메라 경로, 거칠기·재질·노출/톤 매핑, seed, 거리 LOD를 기록한다. 같은 조건으로 baseline raster/hybrid/PT 결과를 저장한다.

1. actual renderer 및 hardware/API/driver, 내장·출력 해상도, spp/바운스/shadow-ray 수, NR/RR/SR/FG 상태, exposure/camera/seed/material/geometry 버전 명시. PT on/off 외의 설정은 동일하게 하거나 변경을 별도 기록.
2. 고샘플 reference 또는 offline 결과와 동일한 장면 비교: 직접광·간접광·색 번짐·반사/그림자·복잡한 실내 geometry 관계, alpha cutout/얇은 식생/유리. 구조·재질 품질을 PT 기능 자체에서 분리한다.
3. **움직이는 경로**: 걷기, 회전, camera cut, 움직이는 인물, 동적 광원, 문 여닫기 및 off-screen 대상. 정지 따로, motion 따로 비교. 노이즈·flicker·ghosting·light leak·LOD 전환 확인. 기존 조작·게임 규칙·HUD는 보존.
4. 실제 CPU/GPU 프레임 p50/p95/p99/max, BVH build/update, direct/indirect lighting, denoise, memory, latency를 비교한다. frame generation을 켰을 때 표시 FPS와 실제 렌더 FPS/입력 지연을 따로 기재한다. 실제 하드웨어 시험이 안 됐다면 NOT RUN. 개발사 이미지/고샘플 정지 이미지로 60fps를 주장하지 않는다.
5. AI는 실제 결과의 결함 하나를 식별한 뒤 관련 재질/조명/샘플링/버퍼만 수정하고 같은 위치에서 다시 캡처한다. 정확한 원인과 효과/비용을 기록한다. 기존 renderer/API의 큰 변경이 없으면 더 단순한 효과를 선택한다.

## 7. 출처와 범위

- [S190](../sources/README.md#s190) 사용자 제공 4Gamer 기사 (해설/2차 출처); [S191](../sources/README.md#s191) CAPCOM GDC 2026 발표 (개발사 1차 자료), [S192](../sources/README.md#s192) CAPCOM 엔지니어 Q&A.
- [S193](../sources/README.md#s193) DXR spec, [S194](../sources/README.md#s194) PBRT, [S195](../sources/README.md#s195) ReSTIR DI, [S196](../sources/README.md#s196) ReSTIR GI.
- [S180](../sources/README.md#s180), [S181](../sources/README.md#s181) NVIDIA Streamline 공식 자료, [S197](../sources/README.md#s197) Unreal Path Tracer, [S198](../sources/README.md#s198) Unreal Lumen, [S199](../sources/README.md#s199) three-gpu-pathtracer 프로젝트.
- 기존 [반사](reflection.md), [PBR](pbr.md), [GPU compute](gpu-compute.md), [성능/검수](qa-and-performance.md), [그래픽 효과 선택](visual-quality-budget.md) 문서와 함께 사용한다.

**채택하지 않은 내용:** 다른 게임에 CAPCOM의 특정 grid 크기/후보 수/바운스 수/성능 수치를 강제하지 않는다. 최신 고사양 렌더 경로를 저사양·2D·스타일 게임에 억지로 추가하지 않는다. 공개 발표에서 확인되지 않은 내부 코드, 출시 게임별 PT 설정/지원 GPU/성능은 추정하지 않는다. 기술의 가치는 같은 장면에서 관찰 가능한 품질·시간·성능의 개선으로 판정한다.
