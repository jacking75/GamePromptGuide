# 데칼 · 표면 흔적/경로/오염

**분류:** material / renderer

## 언제 사용할까?

발자국, 타이어 자국, 녹, 먼지, 바닥 표시.

## 구현 방식과 필요한 입력

decal projector 또는 mesh decal, depth bias/normal 방향 제한, baseColor/roughness/normal 영향을 독립 제어. 겹침·풀링·LOD; 모든 renderer의 decal 지원 동일하지 않음.

## 에이전트 지시 예시 (복사하여 사용)

> 타이어 자국은 도로 표면 방향에만 투영하고 일정 길이/시간을 넘으면 사라지게 하라. 마른 길과 젖은 길에서 opacity/roughness를 다르게 처리. 주행 라인이 길게 남아도 오브젝트 개수와 overdraw 제한.

## 노출할 파라미터

opacity, lifeTime, normalAngleLimit, maxDecals, roughnessDelta.

값은 시작점 예시이며 실제 단위/범위는 엔진·게임 카메라와 장면을 기준으로 합의한다.

## 합격 조건

경사·벽·교차로·멀티 데칼 겹침, 다른 물체에 투영되는지, 멀리 z-fighting 확인.

## 비용/낮은 품질 대안

낮음~중간: pool+거리 cull; low는 texture atlas mesh decal 또는 스플랫 기록.

## 이런 구현은 피하자

동일 깊이 면 겹쳐 깜빡임, 벽 뒤에 무조건 투영, 무제한 생성.

## 참고 게임·표현 카드

- [레이싱 재질·속도·카메라 / Racing Visual Language](../graphics-techniques/racing-material-and-camera.md)
- [Forza Horizon 6](../game-references/forza-horizon-6.md)
- [ROUTINE](../game-references/routine.md)

게임은 관찰하는 화면 표현을 설명하기 위한 참조다. 출시 게임이 여기 제시한 특정 셰이더를 실제로 사용한다고 주장하지 않는다.

## 관련 공식 구현 문서

- [Unity · URP Decal shader graph](https://docs.unity.com/en-us/engine/6000.0/manual/materials-and-shaders/built-in/shaders-in-universalrp/prebuilt-shader-graphs-urp/decal) ([S155](../sources/README.md#s155))
- [Unreal Engine · Shading Models](https://dev.epicgames.com/documentation/unreal-engine/shading-models-in-unreal-engine) ([S162](../sources/README.md#s162))
- [Unreal Engine · Real-time rendering optimization](https://dev.epicgames.com/documentation/unreal-engine/guidelines-for-optimizing-rendering-for-realtime-in-unreal-engine) ([S165](../sources/README.md#s165))
- [Three.js · materials](https://threejs.org/manual/pages/materials.html) ([S147](../sources/README.md#s147))

[엔진별 구현 선택](engine-mapping.md) · [성능·검수](qa-and-performance.md) · [장르별 레시피](request-recipes.md) · [요청 템플릿](../templates/shader-brief.md)
