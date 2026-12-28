# Unlit · Emissive · 네온 발광

**분류:** material / postprocess

## 언제 사용할까?

네온 사인, 마법 룬, UI 아이콘, 에너지 효과.

## 구현 방식과 필요한 입력

빛을 받지 않는 Unlit과 자체 발광 Emissive(표준 Lit에도 가능)를 구분. bloom은 HDR 밝은 영역에 후처리, 실제 주변 조명은 별도 light/GI 지원. 채도 클리핑 관리.

## 에이전트 지시 예시 (복사하여 사용)

> SF 패널은 지정 마스크만 HDR emission을 출력하고 bloom은 임계값·강도·반경 조절 가능하게 하라. LED 주변 벽에는 필요하면 작은 보조 광원, UI 텍스트와 밝은 하늘은 bloom 제외.

## 노출할 파라미터

emissionColor, intensity, bloomThreshold, radius, mask.

값은 시작점 예시이며 실제 단위/범위는 엔진·게임 카메라와 장면을 기준으로 합의한다.

## 합격 조건

발광 on/off, 암실·햇빛·HUD에서 눈부심/클리핑/주변 조명 차이 확인.

## 비용/낮은 품질 대안

낮음~중간: emissive 단순, bloom은 다운샘플·반경 제한; low는 선명한 emissive만.

## 이런 구현은 피하자

emissive가 모든 주변을 물리적으로 비춘다고 가정, 전체 화면 흐린 blur.

## 원리 비교 이미지

[Shader Study Lab의 S10 패널](../examples/shader-lab/README.md) · [실제 GLSL 캡처](../examples/shader-lab/shader-atlas.png). 직접 실행한 수학적 표면의 교육용 근사 예제다. 실제 특정 엔진 구현/게임의 기술을 증명하지 않는다.

## 실전 A/B 요청 및 캡처

[실전 그래픽 개선 프롬프트](visual-boost-prompts.md)에서 짧은 요청, 구체화 및 합격 조건을 확인한다. 같은 장면의 교육용 실제 렌더링 비교:

- [bloom OFF/ON 비교](../examples/visual-boost-lab/captures/bloom.png)

## 참고 게임·표현 카드

- [그래픽 디자인형 SF / Graphic Design-led Sci-Fi](../graphics-techniques/graphic-industrial-sci-fi.md)
- [Marathon](../game-references/marathon.md)
- [CONTROL Resonant](../game-references/control-resonant.md)
- [Animal Well](../game-references/animal-well.md)

게임은 관찰하는 화면 표현을 설명하기 위한 참조다. 출시 게임이 여기 제시한 특정 셰이더를 실제로 사용한다고 주장하지 않는다.

## 관련 공식 구현 문서

- [Three.js · WebGPU post-processing](https://threejs.org/manual/pages/webgpu-postprocessing.html) ([S152](../sources/README.md#s152))
- [Godot stable · Screen-reading shaders](https://docs.godotengine.org/en/stable/tutorials/shaders/screen-reading_shaders.html) ([S159](../sources/README.md#s159))
- [Unity · Fullscreen shader graph URP](https://docs.unity.com/en-us/engine/6000.0/manual/materials-and-shaders/built-in/shaders-in-universalrp/prebuilt-shader-graphs-urp/fullscreen) ([S154](../sources/README.md#s154))
- [Unreal Engine · Post Process Materials](https://dev.epicgames.com/documentation/unreal-engine/post-process-materials-in-unreal-engine) ([S164](../sources/README.md#s164))
- [Microsoft Learn · PIX timing captures](https://learn.microsoft.com/en-us/windows/pix/timing-captures/timing-captures-overview) ([S168](../sources/README.md#s168))

[엔진별 구현 선택](engine-mapping.md) · [성능·검수](qa-and-performance.md) · [장르별 레시피](request-recipes.md) · [요청 템플릿](../templates/shader-brief.md)
