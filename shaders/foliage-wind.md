# 잔디·나뭇잎 · Wind/Transmission

**분류:** vertex / material

## 언제 사용할까?

숲, 잔디, 나무, 깃발, 풀잎 움직임.

## 구현 방식과 필요한 입력

vertex 색/높이 mask로 뿌리 고정, world-space noise와 바람 방향·phase, normal 보정/잎 thin transmission 근사, alpha clip. instancing과 거리 LOD.

## 에이전트 지시 예시 (복사하여 사용)

> 잔디는 뿌리 고정, 끝이 바람 방향으로 굽히는 vertex shader와 per-instance phase를 적용하라. 그림자 pass에도 같은 변형을 사용하고 먼 잔디는 간소화. 나뭇가지와 잔디의 반응 속도를 분리.

## 노출할 파라미터

windDir, amplitude(m), frequency, gustScale, stiffnessMask, distanceLOD.

값은 시작점 예시이며 실제 단위/범위는 엔진·게임 카메라와 장면을 기준으로 합의한다.

## 합격 조건

정지/바람 세기 변화·그림자와 메시 일치, instanced phase와 원거리 shimmer 비교.

## 비용/낮은 품질 대안

낮음~중간: alpha overdraw 주의, 밀도/LOD, cutout shadow, 거리별 흔들림 단순화.

## 이런 구현은 피하자

뿌리째 이동, 개체 전체가 같은 시점에 흔들림, 충돌체나 그림자가 시각과 불일치.

## 참고 게임·표현 카드

- [광대한 자연 풍경 실사 / Natural Landscape Realism](../graphics-techniques/natural-landscape-realism.md)
- [Assassin's Creed Shadows](../game-references/assassins-creed-shadows.md)
- [Tiny Glade](../game-references/tiny-glade.md)
- [Crimson Desert](../game-references/crimson-desert.md)

게임은 관찰하는 화면 표현을 설명하기 위한 참조다. 출시 게임이 여기 제시한 특정 셰이더를 실제로 사용한다고 주장하지 않는다.

## 관련 공식 구현 문서

- [Three.js · ShaderMaterial](https://threejs.org/docs/pages/ShaderMaterial.html) ([S150](../sources/README.md#s150))
- [Three.js · WebGPURenderer](https://threejs.org/manual/pages/webgpurenderer) ([S151](../sources/README.md#s151))
- [Godot stable · Introduction to shaders](https://docs.godotengine.org/en/stable/tutorials/shaders/introduction_to_shaders.html) ([S158](../sources/README.md#s158))
- [Godot stable · VisualShaders](https://docs.godotengine.org/en/stable/tutorials/shaders/visual_shaders.html) ([S161](../sources/README.md#s161))
- [Unity 6.0 · URP Lit shader graph](https://docs.unity3d.com/6000.0/Documentation/Manual/urp/prebuilt-shader-graphs-urp-lit.html) ([S153](../sources/README.md#s153))
- [Unreal Engine · Shading Models](https://dev.epicgames.com/documentation/unreal-engine/shading-models-in-unreal-engine) ([S162](../sources/README.md#s162))
- [Unreal Engine · Material Instances](https://dev.epicgames.com/documentation/unreal-engine/instanced-materials-in-unreal-engine) ([S163](../sources/README.md#s163))

[엔진별 구현 선택](engine-mapping.md) · [성능·검수](qa-and-performance.md) · [장르별 레시피](request-recipes.md) · [요청 템플릿](../templates/shader-brief.md)
