# 디졸브 · 생성/소멸/텔레포트

**분류:** material / vertex

## 언제 사용할까?

스폰, 사라짐, 포탈, 아이템 획득, 마법.

## 구현 방식과 필요한 입력

noise/mask 기준 clip/discard 또는 dithering; edge band emissive; progress 0→1. 색과 depth/shadow pass 일치. 실제 객체 lifecycle 및 collider는 CPU/게임 로직 담당.

## 에이전트 지시 예시 (복사하여 사용)

> 오브젝트가 0~1 진행도로 점차 사라지게 하고 노이즈 경계에 좁은 발광띠를 넣어라. 시작과 종료 프레임은 완전히 보임/안 보임, 그림자도 동시에 제거; 판정 로직은 게임 상태에 따르도록.

## 노출할 파라미터

progress, noiseScale, edgeWidth, edgeColor, durationSeconds.

값은 시작점 예시이며 실제 단위/범위는 엔진·게임 카메라와 장면을 기준으로 합의한다.

## 합격 조건

progress 0/0.5/1, 중단/역재생, 그림자·겹친 물체·GC/오브젝트 풀 검수.

## 비용/낮은 품질 대안

낮음~중간: alpha clip/노이즈 1~2샘플; low는 단순 fade/즉시 제거.

## 이런 구현은 피하자

시각만 사라지고 상호작용 유지, 임의 시간 기준 재생되지 않음.

## 원리 비교 이미지

[Shader Study Lab의 S14 패널](../examples/shader-lab/README.md) · [실제 GLSL 캡처](../examples/shader-lab/shader-atlas.png). 직접 실행한 수학적 표면의 교육용 근사 예제다. 실제 특정 엔진 구현/게임의 기술을 증명하지 않는다.

## 참고 게임·표현 카드

- [액션 효과와 판정 가독성 / Combat VFX Readability](../graphics-techniques/combat-vfx-readability.md)
- [Hades II](../game-references/hades-ii.md)
- [CONTROL Resonant](../game-references/control-resonant.md)
- [PRAGMATA](../game-references/pragmata.md)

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
