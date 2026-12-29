# 게임 그래픽을 크게 개선하는 12가지 실전 프롬프트 (Visual Boost Recipes)

**목표:** 게임을 만드는 AI 코딩 에이전트에게 단순히 "그래픽을 좋게 해 줘"라고 말하는 대신, 눈으로 확인할 수 있는 목표와 기술을 함께 전달한다. 기존 [36개 셰이더 카드](README.md)에서 자주 효과가 큰 기술을 골라 **짧은 요청 → 실제 구현 요구 → 전후 비교 → 저사양 대안** 순으로 정리했다. 1~5번은 사용자가 제공한 요청 원문이며 6~12번은 추가 추천이다.

[전체 비교 실습 갤러리](../examples/visual-boost-lab/README.md) · [엔진별 구현법](engine-mapping.md) · [FSR/DLSS 별도 가이드](upscaling-fsr-dlss.md) · [GLSL 코딩 에이전트 스킬](shader-skills-reference.md)

> 아래 스크린샷은 독자적으로 제작한 동일 장면을 Three.js WebGL2에서 직접 렌더링한 교육용 전후 비교다. 출시 게임 스크린샷, AI 생성 컨셉아트, 특정 엔진의 생산용 품질 또는 프레임 성능을 증명하는 자료가 아니다. 그림자·색·반사를 먼저 살리고 기존 그래픽 스타일을 보존한다.

## 우선순위 빠른 선택

| 증상 | 먼저 할 것 | 과하게 적용하면 |
|---|---|---|
| 장면이 평평하고 거리감 부족 | 4 대기 원근법, 6 그림자 | 멀리 있는 길과 적이 사라짐 |
| 재질이 장난감/플라스틱처럼 보임 | 2 PBR, 8 노멀 맵 | 모든 물체가 번쩍거림 |
| 빛과 분위기가 밋밋함 | 1 볼류메트릭, 11 림 라이트, 12 그레이딩 | 연기·후광·색조 때문에 가독성 저하 |
| 물·도로가 색칠한 평면처럼 보임 | 3 평면 반사, 10 젖은 표면 | 반사 비용 증가, 거울 같은 아스팔트 |
| 인물 클로즈업에 집중이 안 됨 | 5 DOF, 11 림 라이트 | 실제 플레이 화면에서 목표가 흐려짐 |
| 사인·마법·SF 전원이 밋밋함 | 7 Bloom | 화면 전체가 번져 UI가 안 보임 |
| 3D 자동차 도장이 싸구려 느낌 | 9 Clear Coat | 고무·먼지에도 광택층이 생김 |
| 그래픽을 살리니 GPU가 느려짐 | [FSR/DLSS](upscaling-fsr-dlss.md), 기존 효과 LOD 조절 | 잔상·입력지연·부정확한 성능 보고 |

**성능 예산과 추가 프롬프트:** [성능 예산별 그래픽 개선·레이싱 날씨/VFX](visual-quality-budget.md)에서 실제 기법별 상대 비용, 추가 snow cover/snow spray/exhaust flames, 절차적 노이즈, 러프니스 맵, HDRI 및 프레임 예산을 확인한다. 모든 3D 게임에 ACES·블룸·AO를 강제하지 않는다.

## 1. 볼류메트릭 라이팅 (Volumetric Lighting / God Rays)

**복사할 짧은 프롬프트**

> 볼류메트릭 라이팅을 추가해서 햇빛이 나무 수관 사이로 뚫고 들어오며 눈에 보이는 광선을 만들고, 그 광선이 안개 속으로 서서히 사라지게 해 줘.

![볼류메트릭 라이트 전후 실제 3D 캡처](../examples/visual-boost-lab/captures/volumetric.png)

**어떤 효과:** 빛이 있는 공기 중에 미세한 안개·먼지 입자를 가정해 광선의 입체적인 경로와 연무를 보이게 한다. 숲, 창문으로 빛이 들어오는 실내, 신비로운 동굴 등에 적합하다. 일반 distance fog만으로는 차폐된 빛줄기가 생기지 않는다.

**구현 요청 보강:** 현재 엔진의 volumetric fog/participating media를 우선 사용하고, 태양 방향과 실제 수관/창틀의 차폐 (shadow) 정보를 연동하라. density, height falloff, 산란 방향성, light intensity, 최대 거리, 샘플 수 및 최대 볼륨 광원 수를 설정 가능하게 한다. 낮·밤 변경과 카메라 이동에 맞춰 광선이 움직이게 한다. 주변 전체를 엷은 베이지색으로 덮지 말고 빛이 차단된 영역을 남긴다. 저사양은 height fog 또는 제한 광원/낮은 해상도, 완전히 끌 수 있게 한다.

**합격:** 같은 카메라에서 on/off; 가리는 나무/창틀을 이동했을 때 빛줄기도 바뀌며, HUD나 가까운 플레이 경로는 선명해야 한다. GPU 비용과 temporal 노이즈·잔상을 측정한다. [안개 상세](fog-volumetric.md) · [공식 Unreal 볼류메트릭 문서](https://dev.epicgames.com/documentation/unreal-engine/volumetric-fog-in-unreal-engine)

## 2. 물리 기반 렌더링 (PBR / Physically Based Rendering)

> 사실적인 러프니스, 메탈릭, 노멀 맵이 적용된 PBR 머티리얼을 사용해. 표면에 미세한 결함을 추가해서 머티리얼이 빛에 자연스럽게 반응하게 해 줘.

![PBR 전후 실제 3D 캡처](../examples/visual-boost-lab/captures/pbr.png)

**어떤 효과:** 금속과 돌·나무·피부·플라스틱이 광원 방향 및 주변 환경에 맞춰 서로 다른 반사·거칠기를 보인다. 단순 diffuse 색칠보다 재질이 구분된다. 위 예제는 PBR 재질과 입력 맵을 한 묶음으로 바꿨다 (한 속성만 측정한 실험은 아님).

**구현 요청 보강:** 기존 Lit/Standard/PBR metallic-roughness 재질을 먼저 사용. baseColor는 sRGB, metallic/roughness/normal/AO는 linear 데이터로 읽고 금속과 비금속을 구분해라. roughness를 소재별로 다르게 설정하고 적당한 미세 노멀·거칠기 변화와 IBL/probe를 적용한다. 채색 텍스처에 강한 그림자를 굽지 않는다. 에셋의 UV·tangent·normal Y방향을 확인한다. 저사양에서 표준 PBR은 유지하고 과도한 고해상도 맵·반사 품질을 줄여라.

**합격:** 동일 빛에서 무광, 금속, 세라믹이 구분되고 회전 시 하이라이트가 따라가야 한다. 광원 변경에서 과한 유광/검은 금속이 없는지 확인. [PBR 상세](pbr.md) · [Khronos glTF PBR](https://www.khronos.org/gltf/pbr/)

## 3. 평면 반사 (Planar Reflection)

> 수면에 실시간 평면 반사를 구현해. 주변 건축물과 식생이 반사되도록 하고, 잔물결로 인해 미세하게 왜곡되게 해 줘.

![평면 반사 전후 실제 3D 캡처](../examples/visual-boost-lab/captures/planar.png)

**어떤 효과:** 실제 수면 평면 기준으로 반사된 시점에서 씬을 한 번 더 그려 물에 투영한다. 물 위에 배, 가로수, 건물이 보이므로 색만 넣은 수면보다 입체적으로 보인다. 화면 밖 대상도 반사 카메라가 볼 수 있으면 포함될 수 있다.

**구현 요청 보강:** 수면 1개에 planar reflection을 적용하고 평면 normal, clip plane, 반사 카메라/view-projection, 렌더 대상 layer를 일치시켜라. 반사 texture UV를 잔물결 normal로 작게 왜곡하고 Fresnel 및 roughness로 강도를 블렌딩. 반사 자체의 재귀 렌더를 차단한다. 여러 평면을 무조건 활성화하지 말고 반사 해상도·업데이트 빈도 제한. 저사양 probe/SSR+probe 또는 반사 off. SSR과 planar는 다른 기술이다.

**합격:** 배/건물 이동, 카메라 회전, 화면 밖 물체, 수면 경계에서 안정적이며 반사로 인한 GPU 비용을 분리 측정. [반사 상세](reflection.md) · [Three.js Reflector](https://threejs.org/docs/pages/Reflector.html)

## 4. 대기 원근법 (Atmospheric Perspective / Aerial Perspective)

> 멀리 있는 건물들의 대비와 채도를 점차 낮춰. 은은한 푸른 안개를 추가해서 도시의 깊이감과 규모감을 더 크게 느껴지게 해 줘.

![대기 원근법 전후 실제 3D 캡처](../examples/visual-boost-lab/captures/aerial.png)

**어떤 효과:** 멀리 갈수록 대기의 산란색에 가까워지며 어두운 원경도 옅어진다. 가까운 건물의 명암과 먼 스카이라인이 분리된다. 예제는 깊이에 따른 exponential fog 근사이며 실제 분광 대기 산란은 아니다.

**구현 요청 보강:** 카메라 거리에 따른 선형 또는 지수 감쇠와 스카이 색 일치. 가까운 오브젝트는 선명하게 유지하고 중거리와 원경부터 푸른/회색 대기색에 섞어라. 깊이 기반 처리와 투명·스카이 일관성, 낮밤별 파라미터를 검토. UI는 분리. 가시거리 내 게임 목표는 명암 대비를 보존한다.

**합격:** 가까운·중간·먼 표지물의 대비가 순서대로 줄어야 한다. 카메라 전진/고도 변경에서 원경이 갑자기 튀지 않아야 한다. [안개](fog-volumetric.md) · [하늘·대기](sky.md) · [Three.js FogExp2](https://threejs.org/docs/pages/FogExp2.html)

## 5. 시네마틱 피사계 심도 (Depth of Field / DOF / Bokeh)

> 실제 카메라로 조리개를 크게 열었을 때처럼 캐릭터의 눈은 선명하게 유지하면서 배경은 자연스럽게 흐리게 해 줘.

![피사계 심도 전후 실제 3D 캡처](../examples/visual-boost-lab/captures/dof.png)

**어떤 효과:** 초점 거리에서 벗어난 영역이 흐려져 화면에 깊이감과 집중 대상을 만든다. 예제의 초점은 로봇 눈 앞면. 카메라 롱숏에서는 과하지 않게 한다.

**구현 요청 보강:** depth buffer 기반 DOF, focus distance 추적 (눈/얼굴 중심), aperture 또는 f-number, 최대 CoC/blur radius 조절을 사용하라. 앞과 뒤의 흐림을 따로 살피고 깊이 불연속에서 foreground bleeding을 줄인다. 초점 전환은 부드럽게. HUD·조준점·상호작용 텍스트는 DOF 후 렌더. 액션/레이싱 기본 off, 컷신·포토·대화에서만 기본 on 또는 옵션.

**합격:** 눈·UI는 선명하고 앞뒤 배경 흐림은 거리에 따라 자연스럽게 달라지고, 연출 카메라 이동에서 깜빡이지 않아야 한다. [DOF 상세](depth-of-field.md) · [Three.js BokehPass](https://threejs.org/docs/pages/BokehPass.html)

## 6. 접촉 그림자와 앰비언트 오클루전 (Cast / Contact Shadows, AO)

> 오브젝트가 바닥에 떠 보이지 않도록 접촉부 그림자를 정확히 붙이고, 광원 방향에 맞춘 부드러운 그림자와 모서리·틈의 약한 AO를 추가해 줘. 그림자를 텍스처에 일괄 그려 넣지 마.

![그림자 전후 실제 3D 캡처](../examples/visual-boost-lab/captures/contact.png)

**효과·구현:** 공간의 접촉과 부피감을 회복. 기존 shadow maps, contact shadows, SSAO/GTAO 등 엔진 지원을 활용하고 AO는 간접광 차폐로 제한. 위 테스트는 실제 cast shadow on/off이며 AO/contact-shadow 별도 알고리즘은 검증하지 않았다. shadow bias, cascade, 해상도, 거리, AO radius/intensity를 조절한다.

**합격:** feet/ground/물체 겹침부에 그림자가 붙고, acne/peter-panning/AO halo가 없어야 한다. 저사양 baked/짧은 그림자 거리. [상세 카드](shadows-ao.md)

## 7. 발광과 블룸 (Selective Emissive Bloom)

> 네온 사인과 에너지 코어만 주변으로 부드럽게 빛이 퍼지게 해 줘. 발광부 주변 빛 번짐을 살리되 벽과 캐릭터, UI의 대비는 유지해 줘.

![블룸 전후 실제 3D 캡처](../examples/visual-boost-lab/captures/bloom.png)

**효과·구현:** HDR emissive 재질의 밝기를 임계치로 추출해 여러 해상도로 블러 후 합성. 자체발광/화면 bloom/주변을 실제 조명하는 광원은 각각 구별한다. threshold, intensity, radius, exposure를 제어, UI 제외. 예제 양쪽의 발광 재질 및 광원은 동일하며 오른쪽 bloom만 추가했다.

**합격:** 블룸 off에서도 발광 대상은 밝고, on에서 주변에만 후광. 전체 화면이 핑크/흰색으로 뒤덮이지 않게. 저사양 낮은 해상도·off. [상세 카드](unlit-emissive.md) · [Three.js UnrealBloomPass](https://threejs.org/docs/pages/UnrealBloomPass.html)

## 8. 노멀 맵·미세 표면 (Normal Map / Micro Surface)

> 벽돌, 조약돌, 마모된 목재에 미세한 요철을 실제 표면처럼 표현해 줘. 폴리곤 수를 불필요하게 늘리지 말고 노멀 맵과 거칠기 변화로 빛 방향에 맞게 명암을 바꿔 줘.

![노멀 맵 전후 실제 3D 캡처](../examples/visual-boost-lab/captures/normal.png)

**효과·구현:** 동일 메시의 표면 법선을 바꾸어 미세한 요철이 조명에 반응. tangent-space normal과 tangent handedness/UV, normal strength를 확인한다. 실루엣을 바꿀 큰 형태는 geometry/height displacement로 만들고 normal map으로 위조하지 않는다.

**합격:** 조명 각도 변화 시 홈과 돌기가 반응하고 과도한 울퉁불퉁함이 없다. mipmap과 anisotropic filter, 중거리 aliasing을 비교. [상세 카드](normal-height.md)

## 9. 자동차 도장·코팅 (Clear Coat)

> 차체에 기본 페인트층 위 얇은 투명 광택 코팅층을 추가해 줘. 주변 조명과 하이라이트가 표면을 따라 부드럽게 움직이고 코팅 거칠기와 도장 색을 별도로 제어할 수 있게 해 줘.

![클리어 코트 전후 실제 3D 캡처](../examples/visual-boost-lab/captures/clearcoat.png)

**효과·구현:** 같은 baseColor·roughness에서 추가 반사층을 가진 도장. 엔진의 physical material/clearcoat 사용. 코팅 강도/roughness는 별도 설정. 타이어, 천, 흙에는 적용하지 않는다.

**합격:** 페인트 색과 반사층이 구분되고 차체 곡면에서 하이라이트가 움직이며 먼지·타이어가 거울처럼 되지 않는다. 저사양 기본 PBR 단일 lobe. [상세 카드](clearcoat-carpaint.md) · [Three.js materials](https://threejs.org/manual/pages/materials.html)

## 10. 젖은 표면과 웅덩이 (Wetness / Puddles)

> 빗물에 젖은 도로가 마른 부분보다 어둡고 더 매끄럽게 빛을 반사하도록 해 줘. 웅덩이와 젖은 자국이 표면 오목한 곳에 모이고, 도로 전체가 거울이 되지는 않게 해 줘.

![젖은 표면 전후 실제 3D 캡처](../examples/visual-boost-lab/captures/wetness.png)

**효과·구현:** wetness mask로 baseColor 어두움/roughness 감소/normal 약화 등을 조건에 맞게 블렌딩. 스플랫 높이와 웅덩이 mask, SSR/probe 반사가 중요. 교육 예제는 동일 표면 roughness만 낮춰 실제 광원/환경 반응을 비교했다. 물리 강우와 웅덩이 채우기 시뮬레이션은 아니다.

**합격:** 건조·습함·고인 물을 구별하고 비가 끝날 때 마르는 변화와 레이싱 시 가독성 확인. 저사양 probe와 선택 roughness. [상세 카드](wetness.md)

## 11. 림 라이트·실루엣 분리 (Rim Lighting / Backlight)

> 어두운 배경에서 캐릭터의 외곽선이 읽히도록 뒤쪽에 차가운 색의 부드러운 림 라이트를 추가하고, 얼굴의 밝기나 원래 재질이 망가지지 않게 해 줘.

![림 라이트 전후 실제 3D 캡처](../examples/visual-boost-lab/captures/rim.png)

**효과·구현:** 실루엣 가장자리에 배경과 다른 밝기·색이 생겨 캐릭터를 구별하기 쉽다. 실제 측후면 조명 우선; 스타일화 캐릭터는 Fresnel/mask 기반 rim term도 고려. 사용 범위와 강도, shadow consistency를 선택한다. 예제는 후면 방향광 하나를 추가했다.

**합격:** 정면·측면 및 역광에서 실루엣이 읽히며 원래 색과 피부 명암 보존. 저사양 baked rim 또는 선택적 머티리얼. [Toon](toon.md) · [조명과 그림자](shadows-ao.md)

## 12. 컬러 그레이딩 (Color Grading / Tone Mapping / LUT)

> 장면의 하이라이트는 따뜻하게, 그림자는 은은한 차가운 톤으로 통일해 영화적인 대비를 만들되 흰색과 피부·캐릭터 색, UI 가독성을 유지해 줘.

![컬러 그레이딩 전후 실제 3D 캡처](../examples/visual-boost-lab/captures/grade.png)

**효과·구현:** 일관된 색/밝기의 아트 디렉션. scene-linear/HDR → 노출 및 tone map → 적절한 컬러 변환 → UI 합성을 확인. LUT, lift/gamma/gain, saturation, white balance를 엔진에 맞게 제어. 예제는 단순 색 변환 pass이며 실제 LUT나 HDR 디스플레이 검증이 아니다.

**합격:** 같은 장면과 노출을 고정하고 neutral control과 비교. 흰색, 피부색, 암부 세부, HUD, 다양한 시간대 확인. 저사양 단일 pass/LUT. [상세 카드](color-grade.md)

## AI 에이전트에게 한 번에 요청하는 공통 서식

> 게임의 기존 아트 스타일·카메라·입력·게임 플레이·UI를 유지하라. 위 시각 기법 중 필요한 것만 선택하고 현재 엔진/렌더 파이프라인의 기본 기능을 먼저 사용하라. 기존 모델링과 텍스처 품질이 먼저 문제인지 확인하라. 하나씩 적용하고 같은 장면·카메라·해상도·시간·노출에서 off/on 런타임 스크린샷과 짧은 움직임 비교를 남겨라. 그림자·깊이·반사 등 필요한 버퍼와 색 공간, low/medium/high 설정, 비활성화 및 fallback, 지원 GPU를 명시하고 frame time(ms), p95/p99 및 VRAM을 실측하라. 실제 게임 중 가독성, 잔상, 시간적 안정성, 저사양에서의 성능이 나빠지면 강도를 낮추거나 효과를 제거하라. 적용 여부는 이미지가 달라졌다는 이유만으로 판단하지 말고 실제 효과의 조건과 검수 기준으로 결정하라.

**조합 예시:** 숲 RPG = 2 PBR + 4 대기 원근 + 6 그림자 먼저, 카메라 안에서 1 국소 볼류메트릭. 자동차 = 2 PBR + 8 노멀 + 9 코팅 + 비가 올 때 10/3. 애니풍 캐릭터 = [Toon](toon.md) + 11 림 + 12 그레이딩, 대화 컷신에서만 5. 3D SF = 2 PBR + 6 그림자 + 7 선택적 블룸.

플레이 중 화면이 나쁘면 효과를 더 쌓지 말고 원인 진단부터 한다. 성능 개선 시 [FSR/DLSS](upscaling-fsr-dlss.md)도 후보지만, 해상도 복원은 모델/텍스처나 조명 품질 자체를 높이는 기능이 아니다.
