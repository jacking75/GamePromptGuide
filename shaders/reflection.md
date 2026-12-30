# 반사 · Probe/SSR/Planar/RT

**분류:** renderer / material

## 언제 사용할까?

유광 금속·차·물·유리·거울·실내, 실사풍.

## 구현 방식과 필요한 입력

IBL/probe: 환경의 근사 반사, low cost; SSR: 화면 밖/가려진 대상 누락; planar: 평면에 추가 렌더; ray tracing: 지원 GPU·가속구조·denoise 비용. 재질 roughness와 반사 시스템 연계.

## 에이전트 지시 예시 (복사하여 사용)

> 자동차/금속은 prefiltered HDRI와 위치별 probe 먼저. 웅덩이는 제한적으로 SSR+probe fallback, 실제 거울이 중요한 장면만 planar/RT. 화면 밖 반사 한계를 명확히 하고 지원 GPU를 확인하라.

## 노출할 파라미터

probeBlend, updateFrequency, roughnessCutoff, SSR maxSteps, planarResolution, rayBudget.

값은 시작점 예시이며 실제 단위/범위는 엔진·게임 카메라와 장면을 기준으로 합의한다.

## 합격 조건

카메라 회전·화면 밖 밝은 물체·여러 평면·거친 표면, artifact와 비용 비교.

## 비용/낮은 품질 대안

낮음~높음: baked probe 기본, SSR/planar/RT 선택적. 반사 렌더 빈도/해상도 제한.

## 이런 구현은 피하자

모든 재질에 ray tracing 켜기, SSR을 완전한 물리적 반사라 홍보.

## 실전 A/B 요청 및 캡처

[실전 그래픽 개선 프롬프트](visual-boost-prompts.md)에서 짧은 요청, 구체화 및 합격 조건을 확인한다. 같은 장면의 교육용 실제 렌더링 비교:

- [planar OFF/ON 비교](../examples/visual-boost-lab/captures/planar.png)

## 참고 게임·표현 카드

- [레이싱 재질·속도·카메라 / Racing Visual Language](../graphics-techniques/racing-material-and-camera.md)
- [시간대·날씨·대기 표현 / Lighting, Weather & Time](../graphics-techniques/lighting-weather-time.md)
- [Grand Theft Auto VI](../game-references/gta-vi.md)
- [PRAGMATA](../game-references/pragmata.md)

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
