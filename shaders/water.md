# 물 · 바다/강/호수/수중

**분류:** material / vertex / renderer

## 언제 사용할까?

수면, 바다 레이싱, 개울과 폭포, 수중 경관.

## 구현 방식과 필요한 입력

물결은 vertex Gerstner/sine(큰 파형)와 normal(잔물결) 분리. Fresnel·환경 reflection, depth 기반 색 흡수·shore foam. 실제 굴절/반사 입력 요구. 물리 충돌/부력은 별도.

## 에이전트 지시 예시 (복사하여 사용)

> 광활한 호수에 대형 파형 2~4개, 미세 정상 맵을 조합하고 해안에서 깊이에 따라 색과 거품을 변화시켜라. 카메라 각도에서 반사가 달라지게 하되 낮은 세팅은 환경맵과 단순 depth 흡수만. 부력과 시각 파동은 동기화 계획 별도.

## 노출할 파라미터

waveAmplitude(m), wavelength(m), speed, normalStrength, foamDepth, absorption, fresnel.

값은 시작점 예시이며 실제 단위/범위는 엔진·게임 카메라와 장면을 기준으로 합의한다.

## 합격 조건

해안/수면 위/수중, 카메라 높이 변경, 파도와 실제 물리 부유물 비교. 반사 off-screen 오류 및 프레임 검사.

## 비용/낮은 품질 대안

중간~높음: planar reflection은 추가 렌더, screen sample/다수 wave 제한; low normal-only.

## 이런 구현은 피하자

단일 sin 이동만으로 바다 전체 구현, 물이 배를 관통, 화면 가장자리 검은 반사.

## 원리 비교 이미지

[Shader Study Lab의 S11 패널](../examples/shader-lab/README.md) · [실제 GLSL 캡처](../examples/shader-lab/shader-atlas.png). 직접 실행한 수학적 표면의 교육용 근사 예제다. 실제 특정 엔진 구현/게임의 기술을 증명하지 않는다.

## 참고 게임·표현 카드

- [광대한 자연 풍경 실사 / Natural Landscape Realism](../graphics-techniques/natural-landscape-realism.md)
- [시간대·날씨·대기 표현 / Lighting, Weather & Time](../graphics-techniques/lighting-weather-time.md)
- [Assassin's Creed Black Flag Resynced](../game-references/assassins-creed-black-flag-resynced.md)
- [Sword of the Sea](../game-references/sword-of-the-sea.md)

게임은 관찰하는 화면 표현을 설명하기 위한 참조다. 출시 게임이 여기 제시한 특정 셰이더를 실제로 사용한다고 주장하지 않는다.

## 관련 공식 구현 문서

- [Three.js · WebGPU post-processing](https://threejs.org/manual/pages/webgpu-postprocessing.html) ([S152](../sources/README.md#s152))
- [Godot stable · Screen-reading shaders](https://docs.godotengine.org/en/stable/tutorials/shaders/screen-reading_shaders.html) ([S159](../sources/README.md#s159))
- [Unity · Fullscreen shader graph URP](https://docs.unity.com/en-us/engine/6000.0/manual/materials-and-shaders/built-in/shaders-in-universalrp/prebuilt-shader-graphs-urp/fullscreen) ([S154](../sources/README.md#s154))
- [Unreal Engine · Post Process Materials](https://dev.epicgames.com/documentation/unreal-engine/post-process-materials-in-unreal-engine) ([S164](../sources/README.md#s164))
- [Microsoft Learn · PIX timing captures](https://learn.microsoft.com/en-us/windows/pix/timing-captures/timing-captures-overview) ([S168](../sources/README.md#s168))

[엔진별 구현 선택](engine-mapping.md) · [성능·검수](qa-and-performance.md) · [장르별 레시피](request-recipes.md) · [요청 템플릿](../templates/shader-brief.md)
