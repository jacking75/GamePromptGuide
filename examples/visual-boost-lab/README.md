# Visual Boost Lab · 실전 그래픽 ON/OFF 비교 13종

[실전 프롬프트 12종](../../shaders/visual-boost-prompts.md) · [FSR/DLSS](../../shaders/upscaling-fsr-dlss.md)

직접 작성한 절차적 3D 장면의 실제 Three.js WebGL2 비교 캡처. **왼쪽 기준, 오른쪽 효과 적용** (13번은 네이티브와 단순 확대). 이전 16종 단일 fragment shader 표면 학습은 [Shader Study Lab](../shader-lab/README.md)에서 유지한다. 이 예제는 본격 게임 엔진/제품의 성능 평가가 아닌 교육용 시각 예제다.

| # | 비교 | 변경점 / 한계 |
|---|---|---|
| 01 | [Volumetric lighting](captures/volumetric.png) | 실제 깊이·빛 공간 차폐 맵을 사용하는 40샘플 single scattering. 완전한 물리 대기 산란, production temporal 필터 없음 |
| 02 | [PBR](captures/pbr.png) | Lambert → Standard GGX + metallic/roughness/normal maps, 여러 속성을 함께 변경 |
| 03 | [Planar](captures/planar.png) | matte 평면 → 반사 카메라 + UV 잔물결, 수중/재귀 반사 없음 |
| 04 | [Atmospheric perspective](captures/aerial.png) | exponential distance fog (단순 근사) |
| 05 | [DOF](captures/dof.png) | BokehPass, 로봇 visor 초점, 별도 게임 UI 없음 |
| 06 | [Cast shadows](captures/contact.png) | 실제 shadow map on/off, 별도 AO/SS contact shadows 구현 아님 |
| 07 | [Bloom](captures/bloom.png) | HDR emissive 동일, UnrealBloomPass on/off |
| 08 | [Normal map](captures/normal.png) | normal map만 변경, geometry/실루엣 유지 |
| 09 | [Clear coat](captures/clearcoat.png) | MeshPhysicalMaterial의 clearcoat 0→1 |
| 10 | [Wetness](captures/wetness.png) | 바닥 roughness .87→.18, 물 시뮬레이션이나 wetness mask 없음 |
| 11 | [Rim light](captures/rim.png) | 후면 방향광만 추가 |
| 12 | [Color grade](captures/grade.png) | 단순 scene-color 변환, 실제 LUT/HDR 검증 아님 |
| 13 | [Resolution baseline](captures/upscale.png) | Native 640×360 vs 320×180 bilinear 확대, **FSR/DLSS가 아님** |

## 실행

Node.js와 Chrome/Chromium이 설치된 환경에서. 종속성은 package-lock으로 고정되어 있다.

```bash
cd examples/visual-boost-lab
npm ci
npm run serve
# http://127.0.0.1:8080
```

갤러리의 드롭다운으로 장면을 선택하고 Render comparison을 누르면 같은 카메라와 초기 조건에서 두 프레임을 다시 그린다. 캡처는 아래 명령 (Chrome 설치 경로 자동 탐지, 필요하면 CHROME_PATH 환경 변수로 지정).

```bash
npm run capture
```

[captures/verification.json](captures/verification.json)은 실제 브라우저에서 픽셀 읽기, 변화 픽셀, 검은 프레임 여부, WebGL 오류 및 브라우저 오류를 기록한다. 이미지의 변화 비율은 의도된 기법을 증명하지 않는다. 스크린샷을 눈으로 검토하고 렌더 pass도 확인한다. 소프트웨어 렌더링 정지 캡처이므로 GPU 실시간 성능은 측정하지 않는다. Native/FSR/DLSS의 품질·프레임·잔상 비교는 실제 지원 SDK 및 GPU에서 별개로 검증한다.

## 출처와 재현

Geometry, 재질 입력과 비교 코드 직접 작성. 외부 게임 asset, 스크린샷, 개인 자료, 오디오 없음. Three.js 의존성만 설치하여 실제 WebGL2 렌더링; 공식 기술 문서는 [sources](../../sources/README.md) 참조. 캡처는 2026-12-28에 고정 seed와 고정 카메라로 생성했다. 웹 브라우저·GPU 차이 때문에 픽셀 단위 재현의 완전 일치는 보장하지 않으며 같은 빌드/하드웨어에서 조건을 맞춰 사용한다.
