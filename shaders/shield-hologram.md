# 방어막·홀로그램 · Fresnel/Scanline

**분류:** material

## 언제 사용할까?

SF 보호막, 스킬 범위, 홀로그램 표시.

## 구현 방식과 필요한 입력

Fresnel(N·V), 선택적 scanline, depth intersection fade, hit ripple uniform/UV, additive vs alpha. 실제 공격 판정과 에너지 수치는 게임 상태가 권한.

## 에이전트 지시 예시 (복사하여 사용)

> 반투명 방어막은 정면에서는 내부가 보이고 측면 테두리만 밝게 하라. 충돌 이벤트 위치에 짧은 파문, 에너지 상태를 무늬/밝기와 색으로 구분하고 HUD에 영향 금지.

## 노출할 파라미터

fresnelPower, opacity, rimColor, impactPosition/time, scanlineScale.

값은 시작점 예시이며 실제 단위/범위는 엔진·게임 카메라와 장면을 기준으로 합의한다.

## 합격 조건

앞/뒤/교차 오브젝트, 여러 보호막 겹침, 색각 대비·실제 방어막 상태 일치 확인.

## 비용/낮은 품질 대안

중간: 투명 overdraw, 얕은 겹침, low는 rim만.

## 이런 구현은 피하자

너무 많은 전면 발광으로 인물을 숨김, 화면 전체 bloom.

## 원리 비교 이미지

[Shader Study Lab의 S15 패널](../examples/shader-lab/README.md) · [실제 GLSL 캡처](../examples/shader-lab/shader-atlas.png). 직접 실행한 수학적 표면의 교육용 근사 예제다. 실제 특정 엔진 구현/게임의 기술을 증명하지 않는다.

## 참고 게임·표현 카드

- [액션 효과와 판정 가독성 / Combat VFX Readability](../graphics-techniques/combat-vfx-readability.md)
- [PRAGMATA](../game-references/pragmata.md)
- [Marvel Rivals](../game-references/marvel-rivals.md)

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
