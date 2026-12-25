# 열기·충격파 · Screen Distortion

**분류:** material / postprocess

## 언제 사용할까?

엔진 열기, 마법 공기 파동, 수면 왜곡, 순간 충격파.

## 구현 방식과 필요한 입력

scene color를 먼저 복사하고 noise/normal/impact radius로 UV offset; depth/ID 마스크, 화면 가장자리 clamp/fade; 오프스크린·투명 순서 제약.

## 에이전트 지시 예시 (복사하여 사용)

> 엔진 뒤 좁은 영역에 시간 기반 굴절을 적용하되 카메라/조준점과 UI는 움직이지 않게 하라. 효과 최대 픽셀 변위를 정하고 화면 가장자리에서 부드럽게 약화.

## 노출할 파라미터

strengthPx, noiseScale, speed, radius, edgeFade, depthMask.

값은 시작점 예시이며 실제 단위/범위는 엔진·게임 카메라와 장면을 기준으로 합의한다.

## 합격 조건

화면 가장자리·HUD·물체 가림, 왜곡 on/off 및 motion sickness 옵션 체크.

## 비용/낮은 품질 대안

중간: color copy와 추가 transparent pass; low는 입자 또는 약한 색띠.

## 이런 구현은 피하자

전체 화면 워핑 남발, 투명 레이어를 잘못 샘플링, UI가 왜곡됨.

## 참고 게임·표현 카드

- [액션 효과와 판정 가독성 / Combat VFX Readability](../graphics-techniques/combat-vfx-readability.md)
- [레이싱 재질·속도·카메라 / Racing Visual Language](../graphics-techniques/racing-material-and-camera.md)
- [SAROS](../game-references/saros.md)
- [Forza Horizon 6](../game-references/forza-horizon-6.md)

게임은 관찰하는 화면 표현을 설명하기 위한 참조다. 출시 게임이 여기 제시한 특정 셰이더를 실제로 사용한다고 주장하지 않는다.

## 관련 공식 구현 문서

- [Three.js · WebGPU post-processing](https://threejs.org/manual/pages/webgpu-postprocessing.html) ([S152](../sources/README.md#s152))
- [Godot stable · Screen-reading shaders](https://docs.godotengine.org/en/stable/tutorials/shaders/screen-reading_shaders.html) ([S159](../sources/README.md#s159))
- [Unity · Fullscreen shader graph URP](https://docs.unity.com/en-us/engine/6000.0/manual/materials-and-shaders/built-in/shaders-in-universalrp/prebuilt-shader-graphs-urp/fullscreen) ([S154](../sources/README.md#s154))
- [Unreal Engine · Post Process Materials](https://dev.epicgames.com/documentation/unreal-engine/post-process-materials-in-unreal-engine) ([S164](../sources/README.md#s164))
- [Microsoft Learn · PIX timing captures](https://learn.microsoft.com/en-us/windows/pix/timing-captures/timing-captures-overview) ([S168](../sources/README.md#s168))

[엔진별 구현 선택](engine-mapping.md) · [성능·검수](qa-and-performance.md) · [장르별 레시피](request-recipes.md) · [요청 템플릿](../templates/shader-brief.md)
