# 포탈·장면 전환 · Portal/Stencil

**분류:** material / renderer

## 언제 사용할까?

마법 문, 텔레포트, 다른 세계 창, 전환 연출.

## 구현 방식과 필요한 입력

단순 surface UV/rim/dissolve vs 실제 반대 공간 보여주는 render texture/secondary camera + stencil clip + camera transform. 재귀·해상도/갱신 제한. 이동 판정은 게임 로직.

## 에이전트 지시 예시 (복사하여 사용)

> 포탈이 단순 연출인지 실제 건너편 공간이 보이는지 명확히 정하라. 실제 공간이면 대응 카메라를 사용하고 포탈 영역 stencil/mask 및 클리핑, 재귀 1단계 이하 및 저사양 정적 텍스처 제공. 통과 성공/실패는 게임 테스트로 확인.

## 노출할 파라미터

portalMask, renderTextureSize, cameraTransform, clipPlane, maxRecursion, rimStrength.

값은 시작점 예시이며 실제 단위/범위는 엔진·게임 카메라와 장면을 기준으로 합의한다.

## 합격 조건

닫힘/열림, 각도 변화/가려짐, 통과 전후 일치, 포탈 밖 렌더 누출, 비용 비교.

## 비용/낮은 품질 대안

중간~높음: 추가 scene render와 recursion 제한, visible-only; low animation texture.

## 이런 구현은 피하자

포탈 화면만 그려 실제 이동 구현이라 주장, 고정 카메라로 원근 불일치.

## 참고 게임·표현 카드

- [에이전트 자체 검증과 사람의 플레이테스트](../guides/agent-verification.md)
- [분할 화면·혼합 장르 연출 / Split-screen Composition](../graphics-techniques/split-screen-visual-hierarchy.md)
- [Split Fiction](../game-references/split-fiction.md)

게임은 관찰하는 화면 표현을 설명하기 위한 참조다. 출시 게임이 여기 제시한 특정 셰이더를 실제로 사용한다고 주장하지 않는다.

## 관련 공식 구현 문서

- [Three.js · WebGPU post-processing](https://threejs.org/manual/pages/webgpu-postprocessing.html) ([S152](../sources/README.md#s152))
- [Godot stable · Screen-reading shaders](https://docs.godotengine.org/en/stable/tutorials/shaders/screen-reading_shaders.html) ([S159](../sources/README.md#s159))
- [Unity · Fullscreen shader graph URP](https://docs.unity.com/en-us/engine/6000.0/manual/materials-and-shaders/built-in/shaders-in-universalrp/prebuilt-shader-graphs-urp/fullscreen) ([S154](../sources/README.md#s154))
- [Unreal Engine · Post Process Materials](https://dev.epicgames.com/documentation/unreal-engine/post-process-materials-in-unreal-engine) ([S164](../sources/README.md#s164))
- [Microsoft Learn · PIX timing captures](https://learn.microsoft.com/en-us/windows/pix/timing-captures/timing-captures-overview) ([S168](../sources/README.md#s168))

[엔진별 구현 선택](engine-mapping.md) · [성능·검수](qa-and-performance.md) · [장르별 레시피](request-recipes.md) · [요청 템플릿](../templates/shader-brief.md)
