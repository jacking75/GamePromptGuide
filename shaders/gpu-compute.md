# Compute Shader · 대량 입자/물결/시뮬레이션

**분류:** compute / renderer

## 언제 사용할까?

대량 시각용 입자, 유체 근사, terrain compute, GPU culling.

## 구현 방식과 필요한 입력

compute는 색이 아니라 GPU 데이터 계산 단계. 입력/출력 buffers, workgroup, 경계 체크, ping-pong, memory barriers/synchronization, dispatch 수와 feature level. CPU 게임 상태 권한 유지, 결과 렌더 shader에 전달.

## 에이전트 지시 예시 (복사하여 사용)

> 시각 입자 10만 개 목표는 GPU compute에서 위치/속도 계산과 렌더 버퍼를 분리하라. thread 범위와 count 초과 방지, ping-pong/sync, GPU readback 최소화. 저사양은 수량 제한 또는 CPU 시뮬레이션으로 대체하고 실제 GPU에서 검증하라.

## 노출할 파라미터

particleCount, workgroupSize, deltaTime, seed, storageStride, qualityTier.

값은 시작점 예시이며 실제 단위/범위는 엔진·게임 카메라와 장면을 기준으로 합의한다.

## 합격 조건

0/1/비정렬 count·경계 처리, 재현 가능한 seed, reset/장치 재초기화, 결과 버퍼·GPU ms·메모리 확인.

## 비용/낮은 품질 대안

중간~높음: 사용량별 측정, 과도한 readback 금지; WebGL2에는 일반 compute shader stage 없음.

## 이런 구현은 피하자

CPU-GPU 동기화 매 프레임 강제, 비즈니스/경기 판정을 비결정적 GPU 효과로 처리.

## 참고 게임·표현 카드

- [성능·품질 목표·프로파일링](../guides/performance-quality.md)
- [액션 효과와 판정 가독성 / Combat VFX Readability](../graphics-techniques/combat-vfx-readability.md)
- [SAROS](../game-references/saros.md)
- [Donkey Kong Bananza](../game-references/donkey-kong-bananza.md)

게임은 관찰하는 화면 표현을 설명하기 위한 참조다. 출시 게임이 여기 제시한 특정 셰이더를 실제로 사용한다고 주장하지 않는다.

## 관련 공식 구현 문서

- [Microsoft Learn · HLSL programming guide](https://learn.microsoft.com/windows/win32/direct3dhlsl/dx-graphics-hlsl-pguide) ([S166](../sources/README.md#s166))
- [Microsoft Learn · Direct3D 12 pipelines and shaders](https://learn.microsoft.com/en-us/windows/win32/direct3d12/pipelines-and-shaders-with-directx-12) ([S167](../sources/README.md#s167))
- [Three.js · WebGPURenderer](https://threejs.org/manual/pages/webgpurenderer) ([S151](../sources/README.md#s151))
- [Godot stable · Introduction to shaders](https://docs.godotengine.org/en/stable/tutorials/shaders/introduction_to_shaders.html) ([S158](../sources/README.md#s158))
- [Microsoft Learn · PIX timing captures](https://learn.microsoft.com/en-us/windows/pix/timing-captures/timing-captures-overview) ([S168](../sources/README.md#s168))

[엔진별 구현 선택](engine-mapping.md) · [성능·검수](qa-and-performance.md) · [장르별 레시피](request-recipes.md) · [요청 템플릿](../templates/shader-brief.md)
