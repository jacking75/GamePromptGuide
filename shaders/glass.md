# 유리·얼음 · Transmission/Refraction

**분류:** material / renderer

## 언제 사용할까?

창문, 물병, 얼음, 투명 보호막.

## 구현 방식과 필요한 입력

단순 alpha blend와 transmission/refraction 구분. Fresnel, IOR, thickness, absorption, roughness; 화면 샘플의 한계(오프스크린, 겹침) 명시. 환경맵 fallback. 정렬 depthWrite 정책.

## 에이전트 지시 예시 (복사하여 사용)

> 유리창은 바깥 배경이 약한 굴절과 반사를 보이도록 하며, 정면은 투명하고 가장자리 반사 강도를 높여라. 여러 겹 유리의 정렬 정책을 문서화하고 저사양 glass fallback을 제공하라.

## 노출할 파라미터

ior 약 1.45~1.52 예시, thickness, transmission, roughness, absorptionColor.

값은 시작점 예시이며 실제 단위/범위는 엔진·게임 카메라와 장면을 기준으로 합의한다.

## 합격 조건

유리 뒤 인물/물체, 겹친 창, 카메라 각도·화면 가장자리에서 sorting과 누락 확인.

## 비용/낮은 품질 대안

중간~높음: scene color copy 비용, 환경맵+alpha 간소화.

## 이런 구현은 피하자

alpha만 낮게 설정해 굴절이라 주장, 무조건 depthWrite off로 인물 순서 오류.

## 원리 비교 이미지

[Shader Study Lab의 S12 패널](../examples/shader-lab/README.md) · [실제 GLSL 캡처](../examples/shader-lab/shader-atlas.png). 직접 실행한 수학적 표면의 교육용 근사 예제다. 실제 특정 엔진 구현/게임의 기술을 증명하지 않는다.

## 참고 게임·표현 카드

- [사실적 PBR / Realistic 3D](../art-styles/realistic-pbr.md)
- [산업·하드서피스 SF / Hard-surface Science Fiction](../graphics-techniques/hard-surface-sci-fi.md)
- [PRAGMATA](../game-references/pragmata.md)
- [inZOI](../game-references/inzoi.md)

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
