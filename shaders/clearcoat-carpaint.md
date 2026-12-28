# 차량 도장 · Clear Coat

**분류:** material

## 언제 사용할까?

자동차, 헬멧, 고광택 페인트, 래커 목재.

## 구현 방식과 필요한 입력

기본 도색 PBR 위에 유전체 코팅 층. base와 coat의 roughness 분리, 환경 반사/라이트 프로브; 금속 플레이크는 근거리 선택.

## 에이전트 지시 예시 (복사하여 사용)

> 자동차 외장은 기본 도장과 투명 코팅을 분리하라. 차체 곡면 반사는 환경맵에서 계산하고 흠집 마스크는 코팅 거칠기에만 제한적으로 적용하라. 도로·창·타이어와 동일 환경에서 검증하라.

## 노출할 파라미터

coatWeight 0~1, coatRoughness 0.05~0.35 예시, baseRoughness, flakeStrength.

값은 시작점 예시이며 실제 단위/범위는 엔진·게임 카메라와 장면을 기준으로 합의한다.

## 합격 조건

같은 차를 회전·정지·주행, 흐린 날/맑은 날에 평가; 과도한 미러 반사, 반사가 고정되는지 확인.

## 비용/낮은 품질 대안

중간: 모바일/저사양은 standard PBR+환경맵으로 대체; 실시간 평면 반사는 우선 피함.

## 이런 구현은 피하자

색 변경만으로 금속처럼 만드는 것, 전체 차에 bloom, 장면에 없는 반사가 나타남.

## 원리 비교 이미지

[Shader Study Lab의 S03 패널](../examples/shader-lab/README.md) · [실제 GLSL 캡처](../examples/shader-lab/shader-atlas.png). 직접 실행한 수학적 표면의 교육용 근사 예제다. 실제 특정 엔진 구현/게임의 기술을 증명하지 않는다.

## 실전 A/B 요청 및 캡처

[실전 그래픽 개선 프롬프트](visual-boost-prompts.md)에서 짧은 요청, 구체화 및 합격 조건을 확인한다. 같은 장면의 교육용 실제 렌더링 비교:

- [clearcoat OFF/ON 비교](../examples/visual-boost-lab/captures/clearcoat.png)

## 참고 게임·표현 카드

- [레이싱 재질·속도·카메라 / Racing Visual Language](../graphics-techniques/racing-material-and-camera.md)
- [Forza Horizon 6](../game-references/forza-horizon-6.md)
- [Star Wars: Galactic Racer](../game-references/star-wars-galactic-racer.md)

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
