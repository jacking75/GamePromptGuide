# 피부·왁스 · Subsurface Scattering (SSS)

**분류:** material / renderer

## 언제 사용할까?

사실적 인물 피부, 귀, 잎, 밀랍, 부드러운 반투과 재질.

## 구현 방식과 필요한 입력

빛이 내부로 들어가 산란되는 현상을 근사; 실제 geometry, 색·roughness·normal, thickness/profile, backlight 필요. 엔진 지원 모델/SSS 패스 사용, 저사양 wrap lighting은 근사.

## 에이전트 지시 예시 (복사하여 사용)

> 얼굴과 귀의 입체 조형을 먼저 올바르게 만든 후 피부만 thickness/SSS 색과 거리(mm 또는 엔진 단위) 조절 가능하게 하라. 귀 뒤 역광이 은은하게 투과하되 얼굴 전체가 플라스틱처럼 빛나지 않도록 하라.

## 노출할 파라미터

subsurfaceWeight, scatteringRadius, thicknessMask, skinRoughness.

값은 시작점 예시이며 실제 단위/범위는 엔진·게임 카메라와 장면을 기준으로 합의한다.

## 합격 조건

정면/측면/귀 역광, 중립/따뜻한 조명과 회색 clay 비교; 광택 얼굴이나 붉은 과포화 검사.

## 비용/낮은 품질 대안

중간~높음: screen-space SSS 비용, 저사양 근사 diffuse/wrap 또는 표준 Lit.

## 이런 구현은 피하자

사진 투영으로 얼굴 형태를 대체, 전체 피부에 동일한 투과, 블룸으로 SSS 흉내.

## 원리 비교 이미지

[Shader Study Lab의 S05 패널](../examples/shader-lab/README.md) · [실제 GLSL 캡처](../examples/shader-lab/shader-atlas.png). 직접 실행한 수학적 표면의 교육용 근사 예제다. 실제 특정 엔진 구현/게임의 기술을 증명하지 않는다.

## 참고 게임·표현 카드

- [시네마틱 인물 실사 / Cinematic Character Realism](../graphics-techniques/cinematic-character-realism.md)
- [Resident Evil Requiem](../game-references/resident-evil-requiem.md)
- [Senua’s Saga: Hellblade II](../game-references/hellblade-ii.md)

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
