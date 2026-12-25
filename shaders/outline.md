# 외곽선 · Inverted Hull / Screen Edge

**분류:** material / postprocess

## 언제 사용할까?

애니풍 인물, 선택 가능 물체, 만화풍 환경, 실루엣 강조.

## 구현 방식과 필요한 입력

캐릭터에 확장 메시 back-face pass 또는 화면의 depth/normal edge detector. 메시 노멀·정점, 카메라 거리 보정, 화면 픽셀 폭을 구분. 선택 강조는 ID/stencil mask.

## 에이전트 지시 예시 (복사하여 사용)

> 캐릭터는 1080p 기준 1~2픽셀 목표의 안정된 윤곽선을 만들고 거리와 해상도에 따라 폭을 제어하라. 눈·입 등 내부 선은 아트 마스크로 별도 처리. 선택된 오브젝트만 별색 외곽선, UI에는 적용 금지.

## 노출할 파라미터

widthPx, maxDistance, depthThreshold, normalThreshold, maskId.

값은 시작점 예시이며 실제 단위/범위는 엔진·게임 카메라와 장면을 기준으로 합의한다.

## 합격 조건

근거리/원거리·가려짐·교차·1440p/1080p에서 떨림, 검은 면, 잘못된 내부 선 확인.

## 비용/낮은 품질 대안

낮음~중간: hull은 추가 draw, screen edge는 depth/normal pass; LOD와 마스크 제한.

## 이런 구현은 피하자

메시 전체를 검은 선으로 복제해 밀림, 화면 가장자리나 HUD까지 검은 선.

## 원리 비교 이미지

[Shader Study Lab의 S07 패널](../examples/shader-lab/README.md) · [실제 GLSL 캡처](../examples/shader-lab/shader-atlas.png). 직접 실행한 수학적 표면의 교육용 근사 예제다. 실제 특정 엔진 구현/게임의 기술을 증명하지 않는다.

## 참고 게임·표현 카드

- [애니메이션 셀 셰이딩 / Anime Toon 3D](../art-styles/anime-cel-shaded.md)
- [코믹북 / Graphic Novel](../art-styles/comic-book.md)
- [애니풍 3D 캐릭터·포즈 / Toon 3D Motion](../graphics-techniques/anime-3d-motion.md)
- [The Legend of Zelda: Ocarina of Time (2026 remake)](../game-references/zelda-ocarina-of-time-2026.md)

게임은 관찰하는 화면 표현을 설명하기 위한 참조다. 출시 게임이 여기 제시한 특정 셰이더를 실제로 사용한다고 주장하지 않는다.

## 관련 공식 구현 문서

- [Three.js · WebGPU post-processing](https://threejs.org/manual/pages/webgpu-postprocessing.html) ([S152](../sources/README.md#s152))
- [Godot stable · Screen-reading shaders](https://docs.godotengine.org/en/stable/tutorials/shaders/screen-reading_shaders.html) ([S159](../sources/README.md#s159))
- [Unity · Fullscreen shader graph URP](https://docs.unity.com/en-us/engine/6000.0/manual/materials-and-shaders/built-in/shaders-in-universalrp/prebuilt-shader-graphs-urp/fullscreen) ([S154](../sources/README.md#s154))
- [Unreal Engine · Post Process Materials](https://dev.epicgames.com/documentation/unreal-engine/post-process-materials-in-unreal-engine) ([S164](../sources/README.md#s164))
- [Microsoft Learn · PIX timing captures](https://learn.microsoft.com/en-us/windows/pix/timing-captures/timing-captures-overview) ([S168](../sources/README.md#s168))

[엔진별 구현 선택](engine-mapping.md) · [성능·검수](qa-and-performance.md) · [장르별 레시피](request-recipes.md) · [요청 템플릿](../templates/shader-brief.md)
