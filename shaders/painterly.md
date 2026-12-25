# 회화적 음영 · Stylized/Painterly

**분류:** material / postprocess

## 언제 사용할까?

손그림 같은 3D, 동화, 디오라마, 페인터리 액션.

## 구현 방식과 필요한 입력

큰 색면과 조형을 먼저. baked hand-painted albedo + 제한적 diffuse ramp, 적정 specular, world-space/UV brush pattern; 화면 필터는 옵션. 빛·텍스처에 같은 명암을 중복하지 않는다.

## 에이전트 지시 예시 (복사하여 사용)

> 배경은 큰 색 덩어리와 부드러운 명암을 중심으로, 캐릭터는 색면과 윤곽을 보존하라. 붓 자국은 재질 공간에 고정하고 거칠기와 별개로 조절하며, 전체 화면에 노이즈 필터를 강제하지 마라.

## 노출할 파라미터

brushScale, paletteRamp, shadowTint, roughness, patternStrength.

값은 시작점 예시이며 실제 단위/범위는 엔진·게임 카메라와 장면을 기준으로 합의한다.

## 합격 조건

카메라 이동 시 붓 패턴이 표면에 붙는지, 줌 변화에서 모아레·경계 가독성 비교.

## 비용/낮은 품질 대안

낮음~중간: 메시/텍스처에서 기본 표현, 노이즈 샘플 한정.

## 이런 구현은 피하자

모든 화면을 수채화 후처리만 해서 형태·텍스트 판독 저하.

## 원리 비교 이미지

[Shader Study Lab의 S09 패널](../examples/shader-lab/README.md) · [실제 GLSL 캡처](../examples/shader-lab/shader-atlas.png). 직접 실행한 수학적 표면의 교육용 근사 예제다. 실제 특정 엔진 구현/게임의 기술을 증명하지 않는다.

## 참고 게임·표현 카드

- [스타일화 페인터리 3D / Stylized Painterly](../art-styles/stylized-painterly-3d.md)
- [수채화 스토리북 / Watercolor](../art-styles/watercolor-storybook.md)
- [회화적 사실주의 / High-fidelity Painterly](../graphics-techniques/painterly-realism.md)
- [Keeper](../game-references/keeper.md)
- [Clair Obscur: Expedition 33](../game-references/clair-obscur-expedition-33.md)

게임은 관찰하는 화면 표현을 설명하기 위한 참조다. 출시 게임이 여기 제시한 특정 셰이더를 실제로 사용한다고 주장하지 않는다.

## 관련 공식 구현 문서

- [Three.js · WebGPU post-processing](https://threejs.org/manual/pages/webgpu-postprocessing.html) ([S152](../sources/README.md#s152))
- [Godot stable · Screen-reading shaders](https://docs.godotengine.org/en/stable/tutorials/shaders/screen-reading_shaders.html) ([S159](../sources/README.md#s159))
- [Unity · Fullscreen shader graph URP](https://docs.unity.com/en-us/engine/6000.0/manual/materials-and-shaders/built-in/shaders-in-universalrp/prebuilt-shader-graphs-urp/fullscreen) ([S154](../sources/README.md#s154))
- [Unreal Engine · Post Process Materials](https://dev.epicgames.com/documentation/unreal-engine/post-process-materials-in-unreal-engine) ([S164](../sources/README.md#s164))
- [Microsoft Learn · PIX timing captures](https://learn.microsoft.com/en-us/windows/pix/timing-captures/timing-captures-overview) ([S168](../sources/README.md#s168))

[엔진별 구현 선택](engine-mapping.md) · [성능·검수](qa-and-performance.md) · [장르별 레시피](request-recipes.md) · [요청 템플릿](../templates/shader-brief.md)
