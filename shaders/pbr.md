# PBR 표면 · 금속/거칠기

**분류:** material

## 언제 사용할까?

실사풍 금속·돌·나무·플라스틱·의복, 대부분의 3D 게임.

## 구현 방식과 필요한 입력

기존 엔진 PBR/Lit 재질을 우선한다. base color(색), linear metallic/roughness/normal/AO(데이터), HDRI 또는 reflection probe와 조명을 분리. glTF의 roughness G, metallic B 채널을 지키고 엔진별 normal Y 방향 확인.

## 에이전트 지시 예시 (복사하여 사용)

> 자동차·벽·나무에 같은 PBR 조명 환경을 쓰되 금속/비금속을 마스크로 분리하고 거칠기를 0~1로 조절할 수 있게 하라. 그림자를 색 텍스처에 굽지 말고 명암을 조명으로 만들며, 임의로 새 커스텀 BRDF를 만들지 마라.

## 재질 구분: surface textures / roughness map

매끈한 도장, 고무, 마른 돌, 물에 젖은 도로가 동일 조명에서 각기 다른 하이라이트를 가지도록 roughness를 설정한다. 마모/습기 마스크는 linear 데이터로 읽는다. 물체에 고정된 UV/object-space 및 베이크/packed map을 우선하며 텍스처 크기는 실제 화면 점유율에 맞춘다. [선택 프롬프트](visual-quality-budget.md).

## 노출할 파라미터

baseColor, metallic 0/1 중심, roughness 0.1~0.9, normalStrength, environmentIntensity.

값은 시작점 예시이며 실제 단위/범위는 엔진·게임 카메라와 장면을 기준으로 합의한다.

## 합격 조건

무광·금속·플라스틱 구를 동일한 광원과 카메라에서 3종 비교. 회전 시 반사 변화, sRGB/linear, 과도한 광택·검은 금속 확인.

## 비용/낮은 품질 대안

낮음~중간: 표준 Lit을 유지, 채널 팩과 텍스처 공유; 저사양은 normal/환경 반사를 줄인다.

## 이런 구현은 피하자

모든 물체를 metallic=1 또는 roughness=0으로 설정, 색상 텍스처를 normal/roughness처럼 해석, 그림자를 이중 적용.

## 원리 비교 이미지

[Shader Study Lab의 S01 패널](../examples/shader-lab/README.md) · [실제 GLSL 캡처](../examples/shader-lab/shader-atlas.png). 직접 실행한 수학적 표면의 교육용 근사 예제다. 실제 특정 엔진 구현/게임의 기술을 증명하지 않는다.

## 실전 A/B 요청 및 캡처

[실전 그래픽 개선 프롬프트](visual-boost-prompts.md)에서 짧은 요청, 구체화 및 합격 조건을 확인한다. 같은 장면의 교육용 실제 렌더링 비교:

- [pbr OFF/ON 비교](../examples/visual-boost-lab/captures/pbr.png)

## 참고 게임·표현 카드

- [회화적 사실주의 / High-fidelity Painterly](../graphics-techniques/painterly-realism.md)
- [Grand Theft Auto VI](../game-references/gta-vi.md)
- [Crimson Desert](../game-references/crimson-desert.md)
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

고급 실시간 광수송·패스 트레이싱을 검토할 경우 [RE ENGINE 사례 및 요청/검수 가이드](realtime-path-tracing.md)를 참고한다. 기존 렌더러와 실제 타깃 지원, 품질 및 프레임 비용을 확인한다.
