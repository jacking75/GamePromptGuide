# 컬러 그레이딩 · HDR/Tone Mapping/LUT

**분류:** postprocess / renderer

## 언제 사용할까?

영화적/애니/공포 분위기, 장면별 통일된 색감.

## 구현 방식과 필요한 입력

선형 광량→HDR tone mapping→표시 color transform 한 번만, LUT 적용 위치 지정. exposure/WB/contrast/saturation 제한, UI와 필수 표시 분리. 디스플레이 HDR 출력은 별도 호환성.

## 에이전트 지시 예시 (복사하여 사용)

> 공포 장면은 낮은 채도와 제한된 강조색, 코지 장면은 따뜻한 중간톤을 목표로 하고 노출·색온도·LUT 강도를 공개하라. 고정 테스트 광원과 카메라로 비교하며 sRGB 변환을 중복하지 않고 UI색을 보존하라.

## ACES와 그레이딩은 구분

ACES 계열 톤 매핑은 HDR 장면을 출력 범위에 매핑하는 색 관리 선택지이며 목적별 색 보정을 자동으로 대신하지 않는다. 엔진에 따라 구현과 색 변환 경로가 다르다. neutral 및 기존 스타일과 비교하며 블룸은 필요시 별도 제어한다. [예산별 선택](visual-quality-budget.md).

## 노출할 파라미터

exposure EV, whiteBalance, saturation, contrast, LUT strength, toneMapper.

값은 시작점 예시이며 실제 단위/범위는 엔진·게임 카메라와 장면을 기준으로 합의한다.

## 합격 조건

그레이카드·색상 패치·밝은 발광/어두운 피부를 비교; HDR/SDR, UI 색 및 이중 gamma 검사.

## 비용/낮은 품질 대안

낮음~중간: 1 pass 결합, LUT texture; low fixed tone mapping.

## 이런 구현은 피하자

과도한 채도·crushed blacks, 장면마다 랜덤 노출, linear/sRGB 이중 변환.

## 실전 A/B 요청 및 캡처

[실전 그래픽 개선 프롬프트](visual-boost-prompts.md)에서 짧은 요청, 구체화 및 합격 조건을 확인한다. 같은 장면의 교육용 실제 렌더링 비교:

- [grade OFF/ON 비교](../examples/visual-boost-lab/captures/grade.png)

## 참고 게임·표현 카드

- [저조도 공포·영화적 조명 / Controlled Darkness](../graphics-techniques/controlled-darkness.md)
- [회화적 사실주의 / High-fidelity Painterly](../graphics-techniques/painterly-realism.md)
- [Clair Obscur: Expedition 33](../game-references/clair-obscur-expedition-33.md)
- [Neva](../game-references/neva.md)

게임은 관찰하는 화면 표현을 설명하기 위한 참조다. 출시 게임이 여기 제시한 특정 셰이더를 실제로 사용한다고 주장하지 않는다.

## 관련 공식 구현 문서

- [Three.js · WebGPU post-processing](https://threejs.org/manual/pages/webgpu-postprocessing.html) ([S152](../sources/README.md#s152))
- [Godot stable · Screen-reading shaders](https://docs.godotengine.org/en/stable/tutorials/shaders/screen-reading_shaders.html) ([S159](../sources/README.md#s159))
- [Unity · Fullscreen shader graph URP](https://docs.unity.com/en-us/engine/6000.0/manual/materials-and-shaders/built-in/shaders-in-universalrp/prebuilt-shader-graphs-urp/fullscreen) ([S154](../sources/README.md#s154))
- [Unreal Engine · Post Process Materials](https://dev.epicgames.com/documentation/unreal-engine/post-process-materials-in-unreal-engine) ([S164](../sources/README.md#s164))
- [Microsoft Learn · PIX timing captures](https://learn.microsoft.com/en-us/windows/pix/timing-captures/timing-captures-overview) ([S168](../sources/README.md#s168))

[엔진별 구현 선택](engine-mapping.md) · [성능·검수](qa-and-performance.md) · [장르별 레시피](request-recipes.md) · [요청 템플릿](../templates/shader-brief.md)
