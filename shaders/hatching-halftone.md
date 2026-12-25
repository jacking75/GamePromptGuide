# 만화 잉크·해칭·하프톤

**분류:** material / postprocess

## 언제 사용할까?

코믹북, 흑백 만화, 2D 스타일 액션.

## 구현 방식과 필요한 입력

밝기에 따라 hatch/halftone 패턴 밀도를 조절; UV/world/screen 기준 중 하나를 명시. silhouette와 중요한 면 분리, 화면 픽셀 간격 anti alias. 외곽선 optional.

## 에이전트 지시 예시 (복사하여 사용)

> 흑백 카툰 장면의 암부는 잉크 해칭 또는 망점으로 표현하되 중간 밝기에서는 패턴 수를 줄여라. 캐릭터 실루엣과 HUD는 높은 대비 유지, 카메라 이동/해상도 변경에도 패턴이 떨리지 않게 하라.

## 노출할 파라미터

patternScale, rotation, densityRamp, inkColor, threshold, antialiasWidth.

값은 시작점 예시이며 실제 단위/범위는 엔진·게임 카메라와 장면을 기준으로 합의한다.

## 합격 조건

1080p/4K·근거리/원거리·카메라 패닝, 패턴 모아레와 동작 가독성 검사.

## 비용/낮은 품질 대안

낮음~중간: 패턴 텍스처 또는 수학적 ramp; fwidth 기반 안정화와 거리 fade.

## 이런 구현은 피하자

전 구역에 검은 망점 덮기, 움직이는 장면에서 패턴이 기어다님.

## 참고 게임·표현 카드

- [코믹북 / Graphic Novel](../art-styles/comic-book.md)
- [흑백 러버호스·잉크 카툰 / Rubber Hose Noir](../graphics-techniques/rubber-hose-noir.md)
- [MOUSE: P.I. For Hire](../game-references/mouse-pi-for-hire.md)
- [Dispatch](../game-references/dispatch.md)

게임은 관찰하는 화면 표현을 설명하기 위한 참조다. 출시 게임이 여기 제시한 특정 셰이더를 실제로 사용한다고 주장하지 않는다.

## 관련 공식 구현 문서

- [Three.js · WebGPU post-processing](https://threejs.org/manual/pages/webgpu-postprocessing.html) ([S152](../sources/README.md#s152))
- [Godot stable · Screen-reading shaders](https://docs.godotengine.org/en/stable/tutorials/shaders/screen-reading_shaders.html) ([S159](../sources/README.md#s159))
- [Unity · Fullscreen shader graph URP](https://docs.unity.com/en-us/engine/6000.0/manual/materials-and-shaders/built-in/shaders-in-universalrp/prebuilt-shader-graphs-urp/fullscreen) ([S154](../sources/README.md#s154))
- [Unreal Engine · Post Process Materials](https://dev.epicgames.com/documentation/unreal-engine/post-process-materials-in-unreal-engine) ([S164](../sources/README.md#s164))
- [Microsoft Learn · PIX timing captures](https://learn.microsoft.com/en-us/windows/pix/timing-captures/timing-captures-overview) ([S168](../sources/README.md#s168))

[엔진별 구현 선택](engine-mapping.md) · [성능·검수](qa-and-performance.md) · [장르별 레시피](request-recipes.md) · [요청 템플릿](../templates/shader-brief.md)
