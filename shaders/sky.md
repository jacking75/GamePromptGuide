# 하늘 · 대기 산란/구름

**분류:** renderer / material

## 언제 사용할까?

오픈월드, 항공·레이싱, 낮밤 시간대, 구름/노을.

## 구현 방식과 필요한 입력

skybox/gradient나 physical atmosphere 구현 중 목표에 맞는 선택. Rayleigh/Mie 근사 또는 LUT, 태양 고도·색, cloud layer/volume, fog horizon, 반사 probes 동기화. sky는 표면처럼 직접 충돌하지 않음.

## 에이전트 지시 예시 (복사하여 사용)

> 낮/해질녘/밤에 하늘색·태양 고도·환경광·원경 안개가 같이 바뀌도록 하라. 구름은 우선 2D/레이어 방식, 장거리 항공에는 볼륨 구름 옵션. 실시간 갱신 주기와 저사양 정적 sky preset 제공.

## HDRI sky / IBL

배경, 환경광 및 거칠기에 맞춰 미리 필터링된 환경 반사의 시간대·색·방향을 맞춘다. 정적 HDRI/IBL이 적절하면 매 프레임 cubemap을 그리지 않는다. 움직이는 물체·근거리 건물까지 정확히 반사하는 기술은 아니므로 필요한 경우에만 갱신/국소 반사를 선택한다. [예산별 선택](visual-quality-budget.md).

## 노출할 파라미터

sunElevation, turbidity/haze, cloudCoverage, wind, exposure, probeUpdateInterval.

값은 시작점 예시이며 실제 단위/범위는 엔진·게임 카메라와 장면을 기준으로 합의한다.

## 합격 조건

같은 지형의 3 시간대, 지평선 연결, 반사와 광원 시간 일치, 빠른 이동 시 구름 안정성 확인.

## 비용/낮은 품질 대안

중간~높음: LUT/texture sky low, volumetric cloud raymarch half-res/temporal 주의.

## 이런 구현은 피하자

하늘만 교체하고 그림자 방향/환경 반사 고정, 과포화 태양/구름 noise.

## 참고 게임·표현 카드

- [광대한 자연 풍경 실사 / Natural Landscape Realism](../graphics-techniques/natural-landscape-realism.md)
- [Microsoft Flight Simulator 2024](../game-references/msfs-2024.md)
- [Ace Combat 8: Wings of Theve](../game-references/ace-combat-8.md)
- [Forza Horizon 6](../game-references/forza-horizon-6.md)

게임은 관찰하는 화면 표현을 설명하기 위한 참조다. 출시 게임이 여기 제시한 특정 셰이더를 실제로 사용한다고 주장하지 않는다.

## 관련 공식 구현 문서

- [Three.js · WebGPU post-processing](https://threejs.org/manual/pages/webgpu-postprocessing.html) ([S152](../sources/README.md#s152))
- [Godot stable · Screen-reading shaders](https://docs.godotengine.org/en/stable/tutorials/shaders/screen-reading_shaders.html) ([S159](../sources/README.md#s159))
- [Unity · Fullscreen shader graph URP](https://docs.unity.com/en-us/engine/6000.0/manual/materials-and-shaders/built-in/shaders-in-universalrp/prebuilt-shader-graphs-urp/fullscreen) ([S154](../sources/README.md#s154))
- [Unreal Engine · Post Process Materials](https://dev.epicgames.com/documentation/unreal-engine/post-process-materials-in-unreal-engine) ([S164](../sources/README.md#s164))
- [Microsoft Learn · PIX timing captures](https://learn.microsoft.com/en-us/windows/pix/timing-captures/timing-captures-overview) ([S168](../sources/README.md#s168))

[엔진별 구현 선택](engine-mapping.md) · [성능·검수](qa-and-performance.md) · [장르별 레시피](request-recipes.md) · [요청 템플릿](../templates/shader-brief.md)
