# 모션 블러 · 카메라/물체 속도

**분류:** postprocess / renderer

## 언제 사용할까?

고속 레이싱, 컷신, 액션 (선택적).

## 구현 방식과 필요한 입력

화면 velocity buffer 또는 camera motion 근사, shutter angle/time과 max pixels; camera cut에서 history reset. UI·조준점 제외. 속도감은 카메라/애니메이션/환경으로 먼저 구성.

## 에이전트 지시 예시 (복사하여 사용)

> 레이싱 고속 구간에만 약한 물체/카메라 모션 블러, 도로와 핸들 조작이 읽히도록 최대 픽셀과 강도 제한, 옵션 off 제공. 정지 프레임과 카메라 컷에서 잔상 없어야 함.

## 노출할 파라미터

shutterAngle(예 90°~180°), maxBlurPx, strength, cutReset.

값은 시작점 예시이며 실제 단위/범위는 엔진·게임 카메라와 장면을 기준으로 합의한다.

## 합격 조건

정지→가속→감속, 카메라 컷, 30/60/120Hz에서 눈부심·HUD 안정성 확인.

## 비용/낮은 품질 대안

중간: velocity pass와 sample 수 비용; low off. 프레임 시간 대비 블러 정규화.

## 이런 구현은 피하자

효과로 느린 프레임 숨김, UI/카메라 모든 방향 강제 blur.

## 참고 게임·표현 카드

- [레이싱 재질·속도·카메라 / Racing Visual Language](../graphics-techniques/racing-material-and-camera.md)
- [Forza Horizon 6](../game-references/forza-horizon-6.md)
- [REMATCH](../game-references/rematch.md)
- [007 First Light](../game-references/007-first-light.md)

게임은 관찰하는 화면 표현을 설명하기 위한 참조다. 출시 게임이 여기 제시한 특정 셰이더를 실제로 사용한다고 주장하지 않는다.

## 관련 공식 구현 문서

- [Three.js · WebGPU post-processing](https://threejs.org/manual/pages/webgpu-postprocessing.html) ([S152](../sources/README.md#s152))
- [Godot stable · Screen-reading shaders](https://docs.godotengine.org/en/stable/tutorials/shaders/screen-reading_shaders.html) ([S159](../sources/README.md#s159))
- [Unity · Fullscreen shader graph URP](https://docs.unity.com/en-us/engine/6000.0/manual/materials-and-shaders/built-in/shaders-in-universalrp/prebuilt-shader-graphs-urp/fullscreen) ([S154](../sources/README.md#s154))
- [Unreal Engine · Post Process Materials](https://dev.epicgames.com/documentation/unreal-engine/post-process-materials-in-unreal-engine) ([S164](../sources/README.md#s164))
- [Microsoft Learn · PIX timing captures](https://learn.microsoft.com/en-us/windows/pix/timing-captures/timing-captures-overview) ([S168](../sources/README.md#s168))

[엔진별 구현 선택](engine-mapping.md) · [성능·검수](qa-and-performance.md) · [장르별 레시피](request-recipes.md) · [요청 템플릿](../templates/shader-brief.md)
