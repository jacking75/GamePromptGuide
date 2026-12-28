# 안티앨리어싱/업스케일 · FXAA/TAA/MSAA/TSR

**분류:** renderer / postprocess

## 언제 사용할까?

모서리 계단, temporal shimmering, 해상도 성능 타협.

## 구현 방식과 필요한 입력

MSAA는 geometry edge, FXAA image edge, TAA/temporal upscaler는 jitter+velocity+history+reactive mask 등 입력 필요. 제품/엔진 기능 지원을 확인. 내부 해상도와 출력 해상도 구분.

## 에이전트 지시 예시 (복사하여 사용)

> 1080p 내부 렌더와 1440p 출력 등 요구를 구체화하고 이동 시 깜빡임과 잔상 균형 최적화. 정지/회전/캐릭터 움직임 비교. 지원되지 않는 벤더 업스케일러는 일반 TAA/FXAA fallback; UI는 최종 해상도로 렌더.

## 노출할 파라미터

internalScale, outputResolution, sharpness, historyWeight, reactiveMask, qualityMode.

값은 시작점 예시이며 실제 단위/범위는 엔진·게임 카메라와 장면을 기준으로 합의한다.

## 합격 조건

같은 카메라/해상도에서 정지·이동·얇은 선 비교, ghosting, 새로 드러난 영역, 실제 p95/p99 측정.

## 비용/낮은 품질 대안

낮음~높음: 엔진 내 구현 사용, 목표 GPU/지원 SDK 확인. frame generation과 실제 렌더 fps 구별.

## 이런 구현은 피하자

선명도 필터만 적용, 내부 해상도 감춤, 업스케일/프레임 생성 성능 수치 과장.

## FSR / DLSS 실전 비교

[FSR/DLSS 간단 설명·비교 화면·공식 자료](upscaling-fsr-dlss.md). [직접 실행한 해상도 비교](../examples/visual-boost-lab/captures/upscale.png)는 단순 bilinear 실습이며 실제 FSR/DLSS가 아니다.

## 참고 게임·표현 카드

- [성능·품질 목표·프로파일링](../guides/performance-quality.md)
- [광대한 자연 풍경 실사 / Natural Landscape Realism](../graphics-techniques/natural-landscape-realism.md)
- [Crimson Desert](../game-references/crimson-desert.md)
- [Grand Theft Auto VI](../game-references/gta-vi.md)

게임은 관찰하는 화면 표현을 설명하기 위한 참조다. 출시 게임이 여기 제시한 특정 셰이더를 실제로 사용한다고 주장하지 않는다.

## 관련 공식 구현 문서

- [Three.js · WebGPU post-processing](https://threejs.org/manual/pages/webgpu-postprocessing.html) ([S152](../sources/README.md#s152))
- [Godot stable · Screen-reading shaders](https://docs.godotengine.org/en/stable/tutorials/shaders/screen-reading_shaders.html) ([S159](../sources/README.md#s159))
- [Unity · Fullscreen shader graph URP](https://docs.unity.com/en-us/engine/6000.0/manual/materials-and-shaders/built-in/shaders-in-universalrp/prebuilt-shader-graphs-urp/fullscreen) ([S154](../sources/README.md#s154))
- [Unreal Engine · Post Process Materials](https://dev.epicgames.com/documentation/unreal-engine/post-process-materials-in-unreal-engine) ([S164](../sources/README.md#s164))
- [Microsoft Learn · PIX timing captures](https://learn.microsoft.com/en-us/windows/pix/timing-captures/timing-captures-overview) ([S168](../sources/README.md#s168))

[엔진별 구현 선택](engine-mapping.md) · [성능·검수](qa-and-performance.md) · [장르별 레시피](request-recipes.md) · [요청 템플릿](../templates/shader-brief.md)
