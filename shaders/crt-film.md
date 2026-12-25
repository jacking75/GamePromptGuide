# CRT·필름·비네트 · 스타일 후처리

**분류:** postprocess

## 언제 사용할까?

레트로 아케이드, 아날로그 공포, 감시 모니터, 필름풍.

## 구현 방식과 필요한 입력

scanline, shadow mask, 렌즈 왜곡, 컬러 aberration, grain을 독립 조절; 실제 CRT는 픽셀 표시 영역에만, 영화풍도 HUD/필수 정보는 제외. 장시간 섬광/모션 접근성.

## 에이전트 지시 예시 (복사하여 사용)

> 아날로그 모니터 내부에만 스캔라인·가벼운 노이즈와 왜곡을 적용하고 실제 게임 화면 전체에는 강제하지 말라. 중요 텍스트 대비 보존, 옵션으로 grain와 왜곡 제거.

## 노출할 파라미터

scanlineStrength, grainAmount, curvature, chromaticShiftPx, vignette, effectMask.

값은 시작점 예시이며 실제 단위/범위는 엔진·게임 카메라와 장면을 기준으로 합의한다.

## 합격 조건

여러 해상도·장시간 읽기·HUD·고대비 모서리, moire 및 섬광/불편 확인.

## 비용/낮은 품질 대안

낮음~중간: 한 full-screen pass에 조합; low 효과 off.

## 이런 구현은 피하자

심한 색수차·흔들림·비네트로 중요한 정보 가림.

## 원리 비교 이미지

[Shader Study Lab의 S16 패널](../examples/shader-lab/README.md) · [실제 GLSL 캡처](../examples/shader-lab/shader-atlas.png). 직접 실행한 수학적 표면의 교육용 근사 예제다. 실제 특정 엔진 구현/게임의 기술을 증명하지 않는다.

## 참고 게임·표현 카드

- [PS1풍 레트로 3D / Retro Low-res](../art-styles/psx-retro-3d.md)
- [그래픽 UI 중심의 세계 표현 / Graphic Interface-led](../graphics-techniques/graphic-interface-as-world.md)
- [Balatro](../game-references/balatro.md)
- [ROUTINE](../game-references/routine.md)

게임은 관찰하는 화면 표현을 설명하기 위한 참조다. 출시 게임이 여기 제시한 특정 셰이더를 실제로 사용한다고 주장하지 않는다.

## 관련 공식 구현 문서

- [Three.js · WebGPU post-processing](https://threejs.org/manual/pages/webgpu-postprocessing.html) ([S152](../sources/README.md#s152))
- [Godot stable · Screen-reading shaders](https://docs.godotengine.org/en/stable/tutorials/shaders/screen-reading_shaders.html) ([S159](../sources/README.md#s159))
- [Unity · Fullscreen shader graph URP](https://docs.unity.com/en-us/engine/6000.0/manual/materials-and-shaders/built-in/shaders-in-universalrp/prebuilt-shader-graphs-urp/fullscreen) ([S154](../sources/README.md#s154))
- [Unreal Engine · Post Process Materials](https://dev.epicgames.com/documentation/unreal-engine/post-process-materials-in-unreal-engine) ([S164](../sources/README.md#s164))
- [Microsoft Learn · PIX timing captures](https://learn.microsoft.com/en-us/windows/pix/timing-captures/timing-captures-overview) ([S168](../sources/README.md#s168))

[엔진별 구현 선택](engine-mapping.md) · [성능·검수](qa-and-performance.md) · [장르별 레시피](request-recipes.md) · [요청 템플릿](../templates/shader-brief.md)
