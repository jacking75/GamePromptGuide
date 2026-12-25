# 픽셀·레트로 PSX · 해상도/양자화

**분류:** material / postprocess / vertex

## 언제 사용할까?

2D 픽셀, 8·16비트, PS1풍 3D, HD-2D.

## 구현 방식과 필요한 입력

2D: 논리 해상도 고정·nearest·정수 스케일/letterbox. 3D: 선택적 vertex snap, affine-like UV, 색 양자화/dither, 거리 안개. HD-2D는 캐릭터 픽셀 유지하면서 3D 배경 조명 별도.

## 에이전트 지시 예시 (복사하여 사용)

> 픽셀 스프라이트는 320x180 논리 해상도를 기준으로 정수 배율을 우선하고 UI 폰트는 분리하라. PSX 효과는 옵션이며 정점 스냅·디더 강도를 따로 제어하고 화면 흔들림이 조작을 방해하지 않게 하라.

## 노출할 파라미터

logicalResolution, nearest, paletteSteps, ditherStrength, snapGrid.

값은 시작점 예시이며 실제 단위/범위는 엔진·게임 카메라와 장면을 기준으로 합의한다.

## 합격 조건

1080p·1440p·비정수 창 크기에서 픽셀 안정성, 이동 시 떨림, Aim/UI 판독 검사.

## 비용/낮은 품질 대안

낮음: 저해상도 버퍼; full-screen 양자화는 추가 pass, 낮은 설정은 dither off.

## 이런 구현은 피하자

선형 필터로 블러, UI까지 픽셀화, 의도치 않은 shader aliasing을 레트로라 주장.

## 원리 비교 이미지

[Shader Study Lab의 S08 패널](../examples/shader-lab/README.md) · [실제 GLSL 캡처](../examples/shader-lab/shader-atlas.png). 직접 실행한 수학적 표면의 교육용 근사 예제다. 실제 특정 엔진 구현/게임의 기술을 증명하지 않는다.

## 참고 게임·표현 카드

- [픽셀 아트 / Pixel Art](../art-styles/pixel-art.md)
- [PS1풍 레트로 3D / Retro Low-res](../art-styles/psx-retro-3d.md)
- [HD-2D / Pixel sprites in 3D](../art-styles/hd-2d.md)
- [Earthion](../game-references/earthion.md)
- [Animal Well](../game-references/animal-well.md)
- [REPLACED](../game-references/replaced.md)

게임은 관찰하는 화면 표현을 설명하기 위한 참조다. 출시 게임이 여기 제시한 특정 셰이더를 실제로 사용한다고 주장하지 않는다.

## 관련 공식 구현 문서

- [Three.js · WebGPU post-processing](https://threejs.org/manual/pages/webgpu-postprocessing.html) ([S152](../sources/README.md#s152))
- [Godot stable · Screen-reading shaders](https://docs.godotengine.org/en/stable/tutorials/shaders/screen-reading_shaders.html) ([S159](../sources/README.md#s159))
- [Unity · Fullscreen shader graph URP](https://docs.unity.com/en-us/engine/6000.0/manual/materials-and-shaders/built-in/shaders-in-universalrp/prebuilt-shader-graphs-urp/fullscreen) ([S154](../sources/README.md#s154))
- [Unreal Engine · Post Process Materials](https://dev.epicgames.com/documentation/unreal-engine/post-process-materials-in-unreal-engine) ([S164](../sources/README.md#s164))
- [Microsoft Learn · PIX timing captures](https://learn.microsoft.com/en-us/windows/pix/timing-captures/timing-captures-overview) ([S168](../sources/README.md#s168))

[엔진별 구현 선택](engine-mapping.md) · [성능·검수](qa-and-performance.md) · [장르별 레시피](request-recipes.md) · [요청 템플릿](../templates/shader-brief.md)
