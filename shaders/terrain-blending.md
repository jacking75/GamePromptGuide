# 지형 · Splat/Height/Triplanar

**분류:** material

## 언제 사용할까?

산악·오프로드·오픈월드·잔디/돌/흙 전환.

## 구현 방식과 필요한 입력

레이어 가중치 합 1(정규화), splat RGBA, slope/height/paint mask. 멀리 macro variation, 가까이 detail normal. 가파른 표면 triplanar로 늘어짐 완화, 세 방향 샘플 비용.

## 에이전트 지시 예시 (복사하여 사용)

> TerrainWorks 같은 지형 데이터의 grass/rock/sand/path 채널 규약을 읽고 단일 지형 재질에서 혼합하라. 가중치 합 0 처리, A 채널이 opacity가 아닌 path weight인지 검증. 높은 기울기에서만 triplanar, 주행 카메라에서 도로의 경계를 유지.

## 추가: 절차적 노이즈와 눈 덮임

월드 고정 지형은 world-space 또는 terrain UV에서 macro/micro variation을 혼합. 이동 물체는 UV/object-space로 고정해 무늬가 움직이지 않게 한다. 눈은 slope/height와 아트 마스크, 노출/실내, 트랙 흔적을 함께 고려해 snow cover를 표현한다. 눈더미가 실루엣을 바꾸면 실제 형상/height가 필요하다. 기존 물리·마찰은 사용자가 요구하지 않으면 변경하지 않는다. [눈 덮임 상세와 프로필](visual-quality-budget.md).

## 노출할 파라미터

splatWeights, slopeThreshold, tileMeters, heightBlendSharpness, macroScale, distanceFade.

값은 시작점 예시이며 실제 단위/범위는 엔진·게임 카메라와 장면을 기준으로 합의한다.

## 합격 조건

37×23 비대칭 마스크·절벽·경사·길 경계·원거리 테스트, 행렬 방향 및 UV 스케일 확인.

## 비용/낮은 품질 대안

중간~높음: 레이어당 샘플×3 제한, dominant-layer/macro-only LOD, texture array 지원 확인.

## 이런 구현은 피하자

splat 알파 가중치를 투명도로 해석, 모든 표면 triplanar로 처리, 반복 타일이 지나치게 눈에 띔.

## 참고 게임·표현 카드

- [고밀도 전략 지도·도시 / Dense Isometric Simulation](../graphics-techniques/dense-simulation-map.md)
- [광대한 자연 풍경 실사 / Natural Landscape Realism](../graphics-techniques/natural-landscape-realism.md)
- [Crimson Desert](../game-references/crimson-desert.md)
- [Forza Horizon 6](../game-references/forza-horizon-6.md)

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
