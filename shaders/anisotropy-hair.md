# 비등방성 반사 · 머리카락/헤어

**분류:** material

## 언제 사용할까?

머리카락, 브러시드 금속, 섬유, 방향성 반사.

## 구현 방식과 필요한 입력

tangent/bitangent 방향에 따라 specular highlight가 길어지도록. 헤어는 카드/가닥 geometry, 알파 마스크와 정렬, 여러 lobes 요구시 엔진 hair model 활용.

## 에이전트 지시 예시 (복사하여 사용)

> 머리카락은 모발 흐름과 tangent를 따라 긴 하이라이트가 이동하도록 하라. 금속 브러시 방향과 헤어 방향 맵을 구분하고 헤어 볼륨/실루엣 먼저 구현하라.

## 노출할 파라미터

anisotropy, tangent map, roughness, strand alpha cutoff, specularTint.

값은 시작점 예시이며 실제 단위/범위는 엔진·게임 카메라와 장면을 기준으로 합의한다.

## 합격 조건

인물 머리 회전, 역광, 옆면 및 머리 끝 겹침에서 반사가 따라가는지와 투명 정렬 확인.

## 비용/낮은 품질 대안

중간~높음: 카드 수/overdraw 제한, 낮은 LOD에는 opaque/alpha clip 또는 단순 specular.

## 이런 구현은 피하자

사진 헤어 텍스처로 볼륨 대체, 원형 specular만 반복, 무리한 다중 투명 레이어.

## 원리 비교 이미지

[Shader Study Lab의 S04 패널](../examples/shader-lab/README.md) · [실제 GLSL 캡처](../examples/shader-lab/shader-atlas.png). 직접 실행한 수학적 표면의 교육용 근사 예제다. 실제 특정 엔진 구현/게임의 기술을 증명하지 않는다.

## 참고 게임·표현 카드

- [시네마틱 인물 실사 / Cinematic Character Realism](../graphics-techniques/cinematic-character-realism.md)
- [Senua’s Saga: Hellblade II](../game-references/hellblade-ii.md)
- [Stellar Blade](../game-references/stellar-blade.md)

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
