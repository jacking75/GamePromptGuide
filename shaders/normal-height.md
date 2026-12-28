# 노멀·높이·패럴랙스

**분류:** material

## 언제 사용할까?

돌 벽·벽돌·금속 흠집·도로의 미세 요철, 탑뷰·근접 시점.

## 구현 방식과 필요한 입력

Normal은 조명 방향을 바꾸지만 실루엣은 그대로. Height 기반 parallax는 UV 시차, POM은 샘플링 비용과 경계 문제. 실제 큰 돌출은 메시/vertex displacement가 필요.

## 에이전트 지시 예시 (복사하여 사용)

> 벽돌은 먼저 normal map으로 표면 방향을 표현하고 근접에서 깊이가 필요한 영역만 POM을 적용하라. 스케일을 미터와 UV 기준으로 명시하고 먼 거리에는 normal-only로 전환하라.

## 노출할 파라미터

normalScale, heightScale(미터 또는 UV 명시), min/max POM steps, distanceFade.

값은 시작점 예시이며 실제 단위/범위는 엔진·게임 카메라와 장면을 기준으로 합의한다.

## 합격 조건

비스듬한 각도·정면·근거리/원거리에서 깊이와 UV 떨림 확인. 실루엣이 변해야 하는 물체에서는 실제 메시와 비교.

## 비용/낮은 품질 대안

중간~높음: POM 반복·가려짐 비용, 낮은 LOD normal-only.

## 이런 구현은 피하자

텍스처만 붙인 평면을 입체 메시라 주장, 과도한 height로 표면이 뒤틀림.

## 원리 비교 이미지

[Shader Study Lab의 S02 패널](../examples/shader-lab/README.md) · [실제 GLSL 캡처](../examples/shader-lab/shader-atlas.png). 직접 실행한 수학적 표면의 교육용 근사 예제다. 실제 특정 엔진 구현/게임의 기술을 증명하지 않는다.

## 실전 A/B 요청 및 캡처

[실전 그래픽 개선 프롬프트](visual-boost-prompts.md)에서 짧은 요청, 구체화 및 합격 조건을 확인한다. 같은 장면의 교육용 실제 렌더링 비교:

- [normal OFF/ON 비교](../examples/visual-boost-lab/captures/normal.png)

## 참고 게임·표현 카드

- [사실적 PBR / Realistic 3D](../art-styles/realistic-pbr.md)
- [산업·하드서피스 SF / Hard-surface Science Fiction](../graphics-techniques/hard-surface-sci-fi.md)
- [Riven (2024 remake)](../game-references/riven.md)
- [Indiana Jones and the Great Circle](../game-references/indiana-jones.md)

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
