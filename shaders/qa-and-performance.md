# 셰이더 검수 · 성능 · 잘못된 구현을 막는 방법

## 어떤 문제가 셰이더 문제인가?

- 캐릭터가 사진을 평면에 붙인 것처럼 보인다 → 먼저 회색 clay 메시, 두상/골격/측면/뒤 실루엣, UV와 normal을 검사한다. SSS·후처리로 조형을 고치지 않는다.
- 모든 물체가 플라스틱이다 → 재질별 metallic/roughness/normal, IBL/광원, 색 공간부터 비교한다.
- 너무 밝거나 회색이다 → sRGB/linear 이중 변환, exposure/tonemap, bloom 순서를 점검한다.
- 그림자가 떠 있다 → 접촉과 실제 shadow map의 bias/해상도, normal 방향, 광원, 좌표계를 검사한다.
- 화면이 화려하지만 게임처럼 보이지 않는다 → art direction, 조형, 카메라, UI/UX/애니메이션 문제를 먼저 구분한다. 셰이더만 추가할 문제가 아니다.

## 에이전트에 요구할 A/B 절차

1. 기존 기준 캡처를 보존. 동일 장면, 카메라 좌표/FOV, 광원·노출, 시간/seed, 출력 해상도와 **실제 내부 렌더 해상도**를 고정한다.
2. baseline과 effect-on/off 두 결과를 실제 게임에서 캡처. clay / albedo / normal / roughness / lighting debug 뷰가 가능하면 별도로 기록한다.
3. 플레이 카메라와 줌/회전/이동 영상 또는 시간별 프레임을 검수하여 깜빡임·aliasing·ghosting·sorting·LOD 전환·색 변화를 확인한다. 정지 스크린샷 하나로 temporal quality를 판정하지 않는다.
4. 최소 3개 장면 (평시, 최대 효과 밀도, 다른 밝기/카메라)에서 성공·차단·off 조건을 비교한다. HUD 및 핵심 상태의 가독성, 입력 반응, 실제 게임 상태와 시각 표시 일치를 확인한다.
5. 효과 0/기본/최대, 해상도 변경, 옵션 전환, pause/reset/씬 이동, unsupported backend 등을 테스트한다. 컴파일 성공/창 열림만으로 완료하지 않는다.

## GPU 프레임 예산

60fps는 한 프레임 약 16.67ms, 120fps는 8.33ms, 30fps는 33.33ms. 이것은 전체 프레임의 목표이며 각 셰이더가 이 시간을 마음대로 써도 된다는 뜻이 아니다. CPU/GPU 실행은 겹칠 수 있으므로 둘을 단순 합산하지 말고 실제 frame cadence와 GPU duration을 분리한다.

| 비용 원인 | 흔한 사례 | 대응 |
|---|---|---|
| 픽셀 수·overdraw | 큰 투명 파티클, 물, 유리, 화면 효과 | 해상도/화면 영역 제한, opaque/clip 우선, half-res 효과, 겹침 제한 |
| 텍스처 대역폭 | 다중 terrain 레이어·triplanar·POM | 레이어/샘플/steps 제한, channel packing, mipmap/LOD |
| 추가 pass 및 버퍼 | SSR, outline, DOF, color copy, shadow cascades | 필요한 입력만, pass 결합, 낮은 해상도, 거리 제한 |
| 정점/compute | 고밀도 foliage, 변형, GPU particle | LOD, instancing, 장면 밀도 및 workgroup 검수, readback 최소화 |
| 변형/배치 | shader variants, 재질 인스턴스 남발 | 공유 재질/instance uniform, shader stripping/캐시/PSO prewarm, 실제 최초 플레이 spike 측정 |

## 성능 요청 예시

> 타깃 예시: Windows 11 / RTX 4060 8GB / 1920×1080 실제 내부 해상도 / 60fps, Low는 지원 최소 GPU 별도. 구현 전에 baseline 동일 장면을 캡처한다. 해당 효과에 임시 GPU 예산 0.5ms (예시, 전체 예산에 맞게 수정)와 p95/p99 프레임 목표를 합의하라. 5초 warm-up 후 30초 동일 카메라 경로 3회, median·p95·p99 및 최댓값, effect pass GPU ms, draw/dispatch, VRAM/텍스처·버퍼 증가를 비교. 측정이 불가능한 환경이라면 '미검증'으로 명시. 목표 미달이면 기능 선택성/해상도/LOD/fallback을 조정하되 화질 변화도 캡처한다.

위 수치와 테스트 길이는 시작점 예시이며 제품 성능이 아니다. RX/Intel/내장 GPU도 지원 대상이라면 별도 실측. 소프트웨어 렌더러나 headless 캡처는 컴파일/픽셀 동작 검증에 쓸 수 있지만 실제 GPU 성능 근거가 아니다.

여러 기법을 조합할 때는 [성능 예산별 그래픽 개선·레이싱 날씨/VFX](visual-quality-budget.md)의 선택 표를 이용한다. 개별 on/off GPU delta가 항상 합산 가능한 것은 아니므로 선택한 조합 전체를 다시 계측한다. 최대 밀도 및 사용하지 않는 장면의 회귀, input/game-state 보존, Low/Medium/High 프로필마다 효과 제외 여부와 이유를 남긴다.

## 엔진별 확인 도구

- Three.js: renderer.info의 draw call/triangles 등 + 브라우저/GPU 타이머가 지원되는 경우 실제 GPU 타이밍, Chrome Performance. CPU 프레임과 GPU 시간을 혼동하지 않기.
- Unity: Profiler GPU/CPU, Frame Debugger, RenderDoc 지원 환경; standalone build에서 측정.
- Godot: profiler/렌더러 통계 및 지원되는 GPU 분석 도구; 실제 대상 renderer에서 테스트.
- Unreal: GPU Visualizer/ProfileGPU 등 지원 도구, Shader Complexity/Quad Overdraw는 정성적 진단이며 GPU duration 대체 불가.
- D3D12 / C#: PIX GPU/Timing Capture, D3D timestamp queries, debug layer validation. 특정 셰이더 instruction cost가 전체 GPU 시간을 직접 의미하지 않는다.

공식 문서: [PIX 타이밍 캡처](https://learn.microsoft.com/en-us/windows/pix/timing-captures/timing-captures-overview) · [PIX 셰이더 프로파일링](https://learn.microsoft.com/en-us/windows/pix/gpu-captures/shader-profiling) · [Unity URP 변형 감소](https://docs.unity.com/en-us/engine/6000.0/manual/materials-and-shaders/built-in/shaders-in-universalrp/shader-stripping) · [Unreal 실시간 렌더 최적화](https://dev.epicgames.com/documentation/unreal-engine/guidelines-for-optimizing-rendering-for-realtime-in-unreal-engine).

[기존 성능·품질 가이드](../guides/performance-quality.md) · [에이전트 검증](../guides/agent-verification.md)

고급 실시간 광수송·패스 트레이싱을 검토할 경우 [RE ENGINE 사례 및 요청/검수 가이드](realtime-path-tracing.md)를 참고한다. 기존 렌더러와 실제 타깃 지원, 품질 및 프레임 비용을 확인한다.
