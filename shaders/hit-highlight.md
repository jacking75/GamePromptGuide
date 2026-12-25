# 피격·선택·상호작용 강조

**분류:** material / postprocess

## 언제 사용할까?

적 피격, 아이템 선택, 턴제 유닛 선택, 접근 가능 물체.

## 구현 방식과 필요한 입력

per-instance 상태/색 mask, 짧은 flash param, outline ID/stencil; 재질 복제보다 인스턴스 uniform. 이벤트 타이밍은 게임 로직; 시각·청각/진동 또는 아이콘 같이 제공.

## 에이전트 지시 예시 (복사하여 사용)

> 피격 시 60~120ms의 밝기/색 변화 예시를 적용하고 공격 예고·선택·피격 효과를 서로 다른 형태와 색으로 분리하라. 접근성 옵션에서 섬광 강도 낮추기/끄기. 콜라이더와 피해량을 쉐이더에서 결정하지 마라.

## 노출할 파라미터

flashIntensity, duration, selectionColor, maskId, reducedFlash.

값은 시작점 예시이며 실제 단위/범위는 엔진·게임 카메라와 장면을 기준으로 합의한다.

## 합격 조건

연속 피격, 무적/차단 상태, 다수 오브젝트, 색각 시뮬레이션, 실제 게임 이벤트 일치 확인.

## 비용/낮은 품질 대안

낮음: 인스턴스 param, 강조 대상을 제한. 저사양 단색 overlay/아이콘.

## 이런 구현은 피하자

과도한 전면 섬광, 피격과 선택 같은 색, 위치 판정 불일치.

## 참고 게임·표현 카드

- [액션 효과와 판정 가독성 / Combat VFX Readability](../graphics-techniques/combat-vfx-readability.md)
- [Absolum](../game-references/absolum.md)
- [Hades II](../game-references/hades-ii.md)
- [TEKKEN 8](../game-references/tekken-8.md)

게임은 관찰하는 화면 표현을 설명하기 위한 참조다. 출시 게임이 여기 제시한 특정 셰이더를 실제로 사용한다고 주장하지 않는다.

## 관련 공식 구현 문서

- [Three.js · WebGPU post-processing](https://threejs.org/manual/pages/webgpu-postprocessing.html) ([S152](../sources/README.md#s152))
- [Godot stable · Screen-reading shaders](https://docs.godotengine.org/en/stable/tutorials/shaders/screen-reading_shaders.html) ([S159](../sources/README.md#s159))
- [Unity · Fullscreen shader graph URP](https://docs.unity.com/en-us/engine/6000.0/manual/materials-and-shaders/built-in/shaders-in-universalrp/prebuilt-shader-graphs-urp/fullscreen) ([S154](../sources/README.md#s154))
- [Unreal Engine · Post Process Materials](https://dev.epicgames.com/documentation/unreal-engine/post-process-materials-in-unreal-engine) ([S164](../sources/README.md#s164))
- [Microsoft Learn · PIX timing captures](https://learn.microsoft.com/en-us/windows/pix/timing-captures/timing-captures-overview) ([S168](../sources/README.md#s168))

[엔진별 구현 선택](engine-mapping.md) · [성능·검수](qa-and-performance.md) · [장르별 레시피](request-recipes.md) · [요청 템플릿](../templates/shader-brief.md)
