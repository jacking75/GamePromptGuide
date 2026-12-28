# 피사계 심도 · Depth of Field

**분류:** postprocess

## 언제 사용할까?

대화·연출·디오라마·포토 모드, 원거리 배경 분리.

## 구현 방식과 필요한 입력

linear depth와 초점 거리/CoC, near/far 분리, foreground occlusion/blur. 집중 연출용; 실제 플레이 핵심 적/도로/텍스트에는 끄거나 약하게. UI 별도.

## 에이전트 지시 예시 (복사하여 사용)

> 컷신 인물에게 초점을 두고 배경만 자연스럽게 흐리게 하라. 플레이에서는 이동 경로와 중요 상호작용이 선명하도록 기본 off 또는 매우 약하게, 포토 모드에서 강도 조절. 카메라 거리 단위와 near/far 범위 지정.

## 노출할 파라미터

focusDistance(m), aperture 또는 fStop, maxCoC(px), gameplayStrength.

값은 시작점 예시이며 실제 단위/범위는 엔진·게임 카메라와 장면을 기준으로 합의한다.

## 합격 조건

앞/뒤 물체 겹침·초점 변경·HUD·플레이 목표 가독성, 화면 가장자리 bleeding 확인.

## 비용/낮은 품질 대안

중간~높음: depth+blur pass, downsample, low off.

## 이런 구현은 피하자

항상 배경 과도한 blur, 경계 halo, 포토 모드 화면을 일반 게임 품질 증거로 사용.

## 실전 A/B 요청 및 캡처

[실전 그래픽 개선 프롬프트](visual-boost-prompts.md)에서 짧은 요청, 구체화 및 합격 조건을 확인한다. 같은 장면의 교육용 실제 렌더링 비교:

- [dof OFF/ON 비교](../examples/visual-boost-lab/captures/dof.png)

## 참고 게임·표현 카드

- [수공예 모형·디오라마 3D / Handcrafted Diorama](../graphics-techniques/handcrafted-diorama.md)
- [시네마틱 인물 실사 / Cinematic Character Realism](../graphics-techniques/cinematic-character-realism.md)
- [Tiny Glade](../game-references/tiny-glade.md)
- [Harold Halibut](../game-references/harold-halibut.md)

게임은 관찰하는 화면 표현을 설명하기 위한 참조다. 출시 게임이 여기 제시한 특정 셰이더를 실제로 사용한다고 주장하지 않는다.

## 관련 공식 구현 문서

- [Three.js · WebGPU post-processing](https://threejs.org/manual/pages/webgpu-postprocessing.html) ([S152](../sources/README.md#s152))
- [Godot stable · Screen-reading shaders](https://docs.godotengine.org/en/stable/tutorials/shaders/screen-reading_shaders.html) ([S159](../sources/README.md#s159))
- [Unity · Fullscreen shader graph URP](https://docs.unity.com/en-us/engine/6000.0/manual/materials-and-shaders/built-in/shaders-in-universalrp/prebuilt-shader-graphs-urp/fullscreen) ([S154](../sources/README.md#s154))
- [Unreal Engine · Post Process Materials](https://dev.epicgames.com/documentation/unreal-engine/post-process-materials-in-unreal-engine) ([S164](../sources/README.md#s164))
- [Microsoft Learn · PIX timing captures](https://learn.microsoft.com/en-us/windows/pix/timing-captures/timing-captures-overview) ([S168](../sources/README.md#s168))

[엔진별 구현 선택](engine-mapping.md) · [성능·검수](qa-and-performance.md) · [장르별 레시피](request-recipes.md) · [요청 템플릿](../templates/shader-brief.md)
