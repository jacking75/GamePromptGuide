# 입자 · 연기/불꽃/스파크/마법

**분류:** material / compute (선택)

## 언제 사용할까?

먼지, 비, 연기, 불꽃, 발광 입자와 마법.

## 구현 방식과 필요한 입력

billboard/mesh particles에 flipbook, life color/size, emission, depth soft fade. simulation CPU/GPU는 별도; additive는 발광, premultiplied/alpha는 연기; depth sorting.

## 에이전트 지시 예시 (복사하여 사용)

> 연기는 알파 블렌드와 소프트 파티클로 벽 교차를 완화하고 발광 입자는 additive로 분리하라. flipbook으로 애니메이션, 화면에 큰 입자 수·지속시간·밀도를 제한해 핵심 캐릭터를 가리지 마라.

## 레이싱 특화: Snow spray / Exhaust flames

타이어 눈가루는 ground contact와 surface type, 이동 속도/슬립에 따라 기존 이벤트에서 방출한다. 정지·비접지·마른 지면에서는 발생 중단, 입자 수/화면 점유율 상한. 배기 불꽃은 게임의 부스트·변속 연출 이벤트에 연결된 배기구 socket에서 교차 쿼드 또는 짧은 테이퍼 메시 + scroll/flipbook emissive를 사용한다. 과도한 raymarch·동적 조명보다 먼저 비교하며, 원래 물리와 기존 게임 규칙은 보존한다. [상세 프롬프트와 검수](visual-quality-budget.md).

## 노출할 파라미터

particleLifetime, maxCount, sizeCurve, emissionRate, softDepthDistance, flipbookFPS.

값은 시작점 예시이며 실제 단위/범위는 엔진·게임 카메라와 장면을 기준으로 합의한다.

## 합격 조건

연기 뒤 인물, 벽 교차, 실내 최대 입자와 다수 동시 발생, GPU pass 시간 비교.

## 비용/낮은 품질 대안

중간~높음: fill-rate/overdraw, half-res smoke 가능, low 수량/크기 조절.

## 이런 구현은 피하자

연기에 additive만 적용, 거대한 투명 입자 남발, 게임 판정과 입자 모양 혼동.

## 참고 게임·표현 카드

- [액션 효과와 판정 가독성 / Combat VFX Readability](../graphics-techniques/combat-vfx-readability.md)
- [SAROS](../game-references/saros.md)
- [DOOM: The Dark Ages](../game-references/doom-the-dark-ages.md)
- [Phantom Blade Zero](../game-references/phantom-blade-zero.md)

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
