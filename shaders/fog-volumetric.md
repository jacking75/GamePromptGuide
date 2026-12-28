# 안개 · 거리/높이/볼류메트릭

**분류:** renderer / postprocess

## 언제 사용할까?

숲, 공포, SF 실내, 산악 원경, 빛줄기.

## 구현 방식과 필요한 입력

distance/height fog는 단순 가시거리·높이 감쇠; volumetric은 3D 매체와 조명 산란(볼륨/레이마치 등). linear depth, 카메라 near/far, 투명 오브젝트와 광원 일관성.

## 에이전트 지시 예시 (복사하여 사용)

> 호러 마을은 거리/높이 안개를 우선하고 가시거리를 명시하며, 실내에서 특정 광원만 국소 볼륨을 사용하라. 이동 경로와 물체는 일정 거리에서 읽히게 하고 볼륨 off fallback 허용.

## 노출할 파라미터

fogColor, density, start/end(m), heightFalloff, anisotropy g, volumeResolution.

값은 시작점 예시이며 실제 단위/범위는 엔진·게임 카메라와 장면을 기준으로 합의한다.

## 합격 조건

가까운 캐릭터와 먼 도로, 실내→실외, 역광·카메라 이동, 투명 오브젝트와의 일치 검사.

## 비용/낮은 품질 대안

낮음~높음: distance fog 저비용, volumetric 해상도/steps/광원 수 제한. low height fog만.

## 이런 구현은 피하자

화면 회색 오버레이로 안개라 주장, 깊이 값 비선형 처리, HUD까지 안개.

## 원리 비교 이미지

[Shader Study Lab의 S16 패널](../examples/shader-lab/README.md) · [실제 GLSL 캡처](../examples/shader-lab/shader-atlas.png). 직접 실행한 수학적 표면의 교육용 근사 예제다. 실제 특정 엔진 구현/게임의 기술을 증명하지 않는다.

## 실전 A/B 요청 및 캡처

[실전 그래픽 개선 프롬프트](visual-boost-prompts.md)에서 짧은 요청, 구체화 및 합격 조건을 확인한다. 같은 장면의 교육용 실제 렌더링 비교:

- [volumetric OFF/ON 비교](../examples/visual-boost-lab/captures/volumetric.png)

- [aerial OFF/ON 비교](../examples/visual-boost-lab/captures/aerial.png)

## 참고 게임·표현 카드

- [저조도 공포·영화적 조명 / Controlled Darkness](../graphics-techniques/controlled-darkness.md)
- [시간대·날씨·대기 표현 / Lighting, Weather & Time](../graphics-techniques/lighting-weather-time.md)
- [Silent Hill 2 (2024 remake)](../game-references/silent-hill-2.md)
- [Silent Hill f](../game-references/silent-hill-f.md)

게임은 관찰하는 화면 표현을 설명하기 위한 참조다. 출시 게임이 여기 제시한 특정 셰이더를 실제로 사용한다고 주장하지 않는다.

## 관련 공식 구현 문서

- [Three.js · WebGPU post-processing](https://threejs.org/manual/pages/webgpu-postprocessing.html) ([S152](../sources/README.md#s152))
- [Godot stable · Screen-reading shaders](https://docs.godotengine.org/en/stable/tutorials/shaders/screen-reading_shaders.html) ([S159](../sources/README.md#s159))
- [Unity · Fullscreen shader graph URP](https://docs.unity.com/en-us/engine/6000.0/manual/materials-and-shaders/built-in/shaders-in-universalrp/prebuilt-shader-graphs-urp/fullscreen) ([S154](../sources/README.md#s154))
- [Unreal Engine · Post Process Materials](https://dev.epicgames.com/documentation/unreal-engine/post-process-materials-in-unreal-engine) ([S164](../sources/README.md#s164))
- [Microsoft Learn · PIX timing captures](https://learn.microsoft.com/en-us/windows/pix/timing-captures/timing-captures-overview) ([S168](../sources/README.md#s168))

[엔진별 구현 선택](engine-mapping.md) · [성능·검수](qa-and-performance.md) · [장르별 레시피](request-recipes.md) · [요청 템플릿](../templates/shader-brief.md)
