# 정점 변형 · 구부림/출렁임/흔들림

**분류:** vertex

## 언제 사용할까?

깃발, 물체 스쿼시, 풀, 천 연출, 스타일화 동작.

## 구현 방식과 필요한 입력

시간/위치/마스크 기반 vertex displacement, bounds 확대, normal/tangent 재계산 또는 근사, depth/shadow pass 일치; 스켈레탈과 충돌 동기화는 별도.

## 에이전트 지시 예시 (복사하여 사용)

> 고무처럼 휘는 판넬/깃발은 고정점 마스크와 진폭(m), 주파수, 위상으로 변형하라. 그림자도 같은 vertex 변형. 상호작용 물체의 충돌·모션은 게임 로직이 처리하고 shader는 시각 전용일 때 명시.

## 노출할 파라미터

amplitude, frequency, pivotMask, phase, boundsPadding.

값은 시작점 예시이며 실제 단위/범위는 엔진·게임 카메라와 장면을 기준으로 합의한다.

## 합격 조건

시간 0/최대 변형/반복, frustum 경계에서 사라짐, 그림자와 실루엣, 충돌 차이 검사.

## 비용/낮은 품질 대안

낮음~중간: 정점 수·sin/noise 계산 비용; 낮은 LOD 단순 변형.

## 이런 구현은 피하자

정점 수가 부족한데 실루엣 부드러움을 약속, physics/Collider가 자동 바뀐다고 가정.

## 참고 게임·표현 카드

- [완구풍 3D 캐릭터/환경 / Toy-like Stylized 3D](../graphics-techniques/stylized-toy-materials.md)
- [ASTRO BOT](../game-references/astro-bot.md)
- [Donkey Kong Bananza](../game-references/donkey-kong-bananza.md)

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
