# 비·젖은 표면 · Wetness/Puddles

**분류:** material / renderer

## 언제 사용할까?

비 오는 도로, 젖은 옷, 습한 벽·돌, 웅덩이.

## 구현 방식과 필요한 입력

wetness mask와 시간·비 노출, 거칠기 감소/적절한 albedo 변화(재질별), puddle planar/depth/mask, normal ripple. 빗방울·빗물 흐름은 별도 particle/decal/UV flow.

## 에이전트 지시 예시 (복사하여 사용)

> 비 오는 레이싱 도로는 아스팔트 재질에 따른 wetness를 시간으로 변화시키고 고인 물은 지형 저점/마스크로 제한하라. 마른 부분과 젖은 부분 비교, 미러 반사를 모든 벽에 적용 금지.

## 노출할 파라미터

wetness 0~1, dry/wetRoughness, puddleMask, rippleSpeed, drainTime.

값은 시작점 예시이며 실제 단위/범위는 엔진·게임 카메라와 장면을 기준으로 합의한다.

## 합격 조건

맑음→비→건조 상태 같은 카메라 비교. 미끄럼 물리는 별도 확인, 지나친 반사·물기 경계 검수.

## 비용/낮은 품질 대안

중간: SSR 지원시만, low에서는 roughness/normal+probe.

## 이런 구현은 피하자

비가 오면 전부 검게/반짝이게 변경, 웅덩이를 경사 전체에 생성.

## 원리 비교 이미지

[Shader Study Lab의 S13 패널](../examples/shader-lab/README.md) · [실제 GLSL 캡처](../examples/shader-lab/shader-atlas.png). 직접 실행한 수학적 표면의 교육용 근사 예제다. 실제 특정 엔진 구현/게임의 기술을 증명하지 않는다.

## 실전 A/B 요청 및 캡처

[실전 그래픽 개선 프롬프트](visual-boost-prompts.md)에서 짧은 요청, 구체화 및 합격 조건을 확인한다. 같은 장면의 교육용 실제 렌더링 비교:

- [wetness OFF/ON 비교](../examples/visual-boost-lab/captures/wetness.png)

## 참고 게임·표현 카드

- [시간대·날씨·대기 표현 / Lighting, Weather & Time](../graphics-techniques/lighting-weather-time.md)
- [Forza Horizon 6](../game-references/forza-horizon-6.md)
- [Phantom Blade Zero](../game-references/phantom-blade-zero.md)
- [Silent Hill 2 (2024 remake)](../game-references/silent-hill-2.md)

게임은 관찰하는 화면 표현을 설명하기 위한 참조다. 출시 게임이 여기 제시한 특정 셰이더를 실제로 사용한다고 주장하지 않는다.

## 관련 공식 구현 문서

- [Khronos · glTF PBR material guide](https://www.khronos.org/gltf/pbr/) ([S145](../sources/README.md#s145))
- [Khronos · glTF 2.0 specification](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) ([S146](../sources/README.md#s146))
- [Three.js · MeshStandardMaterial](https://threejs.org/docs/pages/MeshStandardMaterial.html) ([S148](../sources/README.md#s148))
- [Three.js · materials](https://threejs.org/manual/pages/materials.html) ([S147](../sources/README.md#s147))
- [Unity 6.0 · URP Lit shader graph](https://docs.unity3d.com/6000.0/Documentation/Manual/urp/prebuilt-shader-graphs-urp-lit.html) ([S153](../sources/README.md#s153))
- [Unreal Engine · Shading Models](https://dev.epicgames.com/documentation/unreal-engine/shading-models-in-unreal-engine) ([S162](../sources/README.md#s162))
- [Three.js · Color Management](https://threejs.org/manual/pages/color-management.html) ([S149](../sources/README.md#s149))

[엔진별 구현 선택](engine-mapping.md) · [성능·검수](qa-and-performance.md) · [장르별 레시피](request-recipes.md) · [요청 템플릿](../templates/shader-brief.md)
