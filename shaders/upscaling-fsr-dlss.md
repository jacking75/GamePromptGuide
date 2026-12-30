# FSR / DLSS · 슈퍼 해상도와 프레임 생성 (간단 설명 + 스크린샷)

**한 줄:** 같은 4K 모니터에서 더 낮은 내부 해상도로 게임을 그린 뒤 고해상도 영상으로 복원해 GPU 부하를 줄이는 기술이다. 복원 과정의 잔상·왜곡·부드러움·입력 지연은 별도로 확인한다.

| 기술 | 하는 일 | 기대 효과 / 주의 사항 |
|---|---|---|
| **AMD FSR Upscaling** | 낮은 내부 해상도를 공간/시간 정보 기반 또는 지원 ML 모델로 복원 (버전별로 다름) | 렌더할 픽셀 감소. 여러 GPU에 대응하는 분석적 fallback도 있으나 ML 버전·API·GPU 지원은 개별 확인 |
| **NVIDIA DLSS Super Resolution** | 지원 GeForce RTX에서 저해상도 색, 모션 벡터, 깊이, 프레임 이력 등을 AI 모델로 복원 | 낮은 내부 해상도에서도 디테일 유지 및 GPU 비용 절감 목표. RTX 지원 여부와 SDK/게임 버전 확인 |
| **Frame Generation (FG / MFG)** | 이미 렌더한 게임 프레임 사이의 영상을 추정해 표시 | 화면이 더 매끄러워 보임. 게임 시뮬레이션/실제 렌더 FPS·입력 반응이 같은 비율로 증가하는 것이 아니다. 별도 지원 조건과 base FPS, latency 확인 |
| **DLAA / Native AA** | 네이티브 해상도에서 안티앨리어싱 | 모서리·시간적 깜빡임 개선 목표, 저해상도 업스케일처럼 렌더 픽셀을 절감하지 않음 |

**예:** 3840×2160은 약 830만 픽셀, 1920×1080은 약 207만 픽셀(1/4). 1080p 내부 → 4K 출력이면 픽셀 관련 렌더링 비용을 줄일 여지가 있다. 복원 비용, CPU 병목, geometry, ray tracing, VRAM 등의 제약 때문에 실 FPS가 4배가 되는 것은 아니다. Quality/Balanced/Performance의 실제 배율은 SDK·해상도·버전에 따라 확인한다.

## 비교 스크린샷

### 1. 직접 렌더링한 해상도 원리 비교 (FSR/DLSS 자체가 아님)

![네이티브와 낮은 내부 해상도 bilinear 확대 비교](../examples/visual-boost-lab/captures/upscale.png)

같은 도시·카메라, 네이티브 640×360 대 내부 320×180을 640×360으로 bilinear 확대. 우측 창과 얇은 선의 디테일이 흐려진다. FSR과 DLSS는 이 단순 확대보다 나은 결과를 목표로 하는 기술이다. **위 캡처에는 FSR·DLSS 코드, AI 복원, temporal history, 프레임 생성이 하나도 포함되지 않았다.** 이 자료로 해당 벤더의 품질이나 성능을 평가하면 안 된다.

### 2. AMD 공식 FSR 2.2 실제 게임 비교

| FSR 2.2 Off | FSR 2.2 Quality |
|---|---|
| [![AMD 공식 NFS Unbound FSR off](https://gpuopen.com/images/fullsize_FSR_2_2_NFS_1_Off.6ZMX_X0x.jpg)](https://gpuopen.com/images/fullsize_FSR_2_2_NFS_1_Off.6ZMX_X0x.jpg) | [![AMD 공식 NFS Unbound FSR on](https://gpuopen.com/images/fullsize_FSR_2_2_NFS_1_On.IvOtZzdt.jpg)](https://gpuopen.com/images/fullsize_FSR_2_2_NFS_1_On.IvOtZzdt.jpg) |

[AMD GPUOpen 원문 · FSR 2.2, Need for Speed: Unbound](https://gpuopen.com/news/meet-fsr2-2/) — 공개된 공식 비교 이미지를 외부 링크로만 연결했다. 원문에서 이동 중 ghosting 개선 사례와 조건을 확인할 수 있다. 특정 구버전 사례이며 최신 ML FSR의 품질 또는 전체 게임의 성능을 입증하지 않는다. [FSR 2 DEATHLOOP 비교](https://gpuopen.com/fidelityfx-superresolution-2/)도 참고.

### 3. NVIDIA 공식 DLSS Super Resolution 비교

[![NVIDIA 공식 Necromunda Hired Gun native, NIS, DLSS 비교](https://images.nvidia.com/aem-dam/Solutions/geforce/news/battlefield-2042-game-ready-driver/nvidia-dlss-image-scaling-november-2021-necromunda-hired-gun-scaling-techniques-compared.png)](https://images.nvidia.com/aem-dam/Solutions/geforce/news/battlefield-2042-game-ready-driver/nvidia-dlss-image-scaling-november-2021-necromunda-hired-gun-scaling-techniques-compared.png)

[NVIDIA 2021 기술 비교 원문](https://www.nvidia.com/en-us/geforce/news/nvidia-image-scaler-dlss-rtx-november-2021-updates/) — 게임 화면의 디테일, 가는 선, 표지판과 움직임의 품질에 주목. NVIDIA의 당시 설정·측정이며 독립 벤치마크가 아니다. AMD와 같은 게임/설정의 공정한 직접 비교도 아니다.

### 4. NVIDIA 공식 DLSS 4 복합 기능 예시 (프레임 생성 포함)

[![NVIDIA 공식 DLSS 4 multi frame generation 예시](https://developer-blogs.nvidia.com/wp-content/uploads/2025/01/dlss-4-multi-frame-generation-1024x576.png)](https://developer-blogs.nvidia.com/wp-content/uploads/2025/01/dlss-4-multi-frame-generation-1024x576.png)

[NVIDIA Streamline 개발 가이드](https://developer.nvidia.com/blog/how-to-integrate-nvidia-dlss-4-into-your-game-with-nvidia-streamline/) — 원문은 DLSS 기능 조합을 보여 준다. 표시 FPS와 실제 렌더 FPS는 다르므로 이미지에 적힌 수치를 Super Resolution 단독 효과로 해석하지 말 것. 정지 스크린샷만으로 부드러움·지연을 검증할 수도 없다.

## 에이전트에게 요청하는 프롬프트

> 목표 Windows PC와 그래픽 API/엔진 기능 지원을 먼저 확인하고, 기본 Native/TAA 또는 기존 기본 해상도 옵션을 보존해 줘. 지원 환경에서 FSR Upscaling 및 DLSS Super Resolution을 공식 SDK 또는 엔진의 검증된 플러그인으로 추가해. Quality/Balanced/Performance와 실제 내부 해상도를 표시하고, 지원되지 않는 GPU에서는 사용 불가 표시 또는 엔진의 일반 업스케일 fallback을 적용해. 결과를 4K/1440p 같은 동일 출력 해상도에서 Native, 단순 upscale, FSR, DLSS로 각각 비교하되 지원되는 것만 측정해. UI/HUD는 업스케일 이후 최종 해상도로 렌더하고 움직임의 모션 벡터·깊이·jitter·history·reactive mask 등 해당 SDK 요구 입력, 카메라 컷/리사이즈에서 history reset을 검증해. Frame Generation은 별도 옵션으로 분리하고 실제 렌더 FPS, 생성 프레임 포함 표시 FPS, GPU/CPU frame time, p95/p99, 입력 지연, VRAM을 각각 측정해. SDK 없이 샤프닝이나 bilinear 확대만으로 FSR/DLSS 구현이라고 표시하지 마.

**검증할 장면:** 카메라 고정·빠른 패닝, 철망/전선/잔디, 입자·반투명, 빠른 캐릭터 이동과 가림 해제, 카메라 컷, UI, 해상도 변경, 저·중·고 사양. 렌더링이 GPU 병목인지 먼저 측정. FPS 상한·VSync와 동적 해상도 고정 여부 기록. Frame Generation 표시 FPS는 같은 설정의 base FPS와 함께 보고.

## 공식 구현 자료
- [AMD FSR SDK](https://gpuopen.com/amd-fsr-sdk/) · [FSR Upscaling](https://gpuopen.com/amd-fsr-upscaling/) · [FSR Frame Generation](https://gpuopen.com/amd-fsr-framegeneration/)
- [AMD FSR 3.1.4 temporal upscaler 가이드](https://gpuopen.com/manuals/fidelityfx_sdk/techniques/super-resolution-upscaler/)
- [NVIDIA Streamline SDK 시작](https://developer.nvidia.com/rtx/streamline/get-started) · [DLSS 4 통합 기술 가이드](https://developer.nvidia.com/blog/how-to-integrate-nvidia-dlss-4-into-your-game-with-nvidia-streamline)
- [AA/업스케일 카드](aa-upscale.md) · [검수·성능](qa-and-performance.md) · [12가지 실전 프롬프트](visual-boost-prompts.md)

외부 스크린샷은 출처에서 제공하는 링크이며 저장소에 바이너리를 복제하지 않았다. 실제 게임에 적용하기 전 SDK/하드웨어 지원 표 및 라이선스의 최신 원문을 확인한다.

고급 실시간 광수송·패스 트레이싱을 검토할 경우 [RE ENGINE 사례 및 요청/검수 가이드](realtime-path-tracing.md)를 참고한다. 기존 렌더러와 실제 타깃 지원, 품질 및 프레임 비용을 확인한다.
