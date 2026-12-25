# Shader Study Lab · 실제 GLSL 시각 비교 16종

![WebGL2 shader study lab 실제 실행 캡처](shader-atlas.png)

## 실행

[index.html](index.html)을 다운로드하거나 저장소를 clone한 뒤 브라우저에서 연다. 외부 라이브러리/네트워크 요청 없이 동작하며 WebGL2 필요. 빛 방향, 효과 강도, 시간 재생을 조절할 수 있다. 기본 캡처는 정지 상태다.

이 비교는 수학적 구/평면을 하나의 fragment shader에서 패널마다 다르게 표현한 **교육용 실제 런타임**이다. 진짜 PBR BRDF, SSS pass, scene refraction, depth buffer, GI, 실제 물리 파도/구름, HDR bloom, 물체 충돌이나 게임 성능을 구현하지 않는다. 실제 게임용 구현에는 카드에 명시된 입력·렌더러·재질·성능 검증이 필요하다.

## 패널 위치

| 패널 | 설명 |
|---|---|
| S01 | [PBR-like diffuse](../../shaders/pbr.md) |
| S02 | [법선 방향 변화](../../shaders/normal-height.md) |
| S03 | [Clearcoat 근사](../../shaders/clearcoat-carpaint.md) |
| S04 | [방향성 반사 근사](../../shaders/anisotropy-hair.md) |
| S05 | [SSS-like wrap 근사](../../shaders/skin-sss.md) |
| S06 | [3단계 Toon](../../shaders/toon.md) |
| S07 | [외곽선 근사](../../shaders/outline.md) |
| S08 | [픽셀 및 색 양자화](../../shaders/pixel-retro.md) |
| S09 | [회화적 패턴](../../shaders/painterly.md) |
| S10 | [선택 발광 근사 (bloom 없음)](../../shaders/unlit-emissive.md) |
| S11 | [절차적 수면 패턴](../../shaders/water.md) |
| S12 | [Glass-like 배경 패턴 왜곡](../../shaders/glass.md) |
| S13 | [마른 표면/젖은 표면](../../shaders/wetness.md) |
| S14 | [노이즈 기반 소멸](../../shaders/dissolve.md) |
| S15 | [홀로그램 Fresnel·스캔라인](../../shaders/shield-hologram.md) |
| S16 | [거리층 안개](../../shaders/fog-volumetric.md)와 [CRT 스캔라인 근사](../../shaders/crt-film.md) |

## 검증 기록

2026-12-25 Chrome headless WebGL2(ANGLE SwiftShader 소프트웨어 렌더링), 1440×1240 캡처. Vertex 및 fragment GLSL compile/link 성공, 16패널 draw 후 5곳 RGBA 샘플 합이 모두 0보다 크며 12개 이상의 서로 다른 합, GPU error 없음: PASS. 샘플 합 (픽셀 경로의 가벼운 smoke 검사; 이미지 품질이나 실제 GPU 성능 증거가 아님): 2536,2458,1965,1987,2612,3054,2869,2369,2881,3273,2800,2458,2269,1643,1931,2273.

시각적으로 캡처를 검토했다. 실제 GPU, 모바일, 엔진별 shader graph, 조작 중 프레임 성능은 별도 검증해야 한다. 이 예제의 원본 코드는 저장소에서 생성한 독립적인 교육 자료이며 외부 게임의 보호되는 이미지/코드를 가져오지 않았다.
