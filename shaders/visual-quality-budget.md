# 성능 예산에 맞춘 게임 그래픽 개선 / Visual Quality on a Budget

**목적:** AI 코딩 에이전트가 그래픽 관련 키워드를 최대한 많이 적용하는 대신, 실제 플레이 카메라에서 품질 대비 비용이 좋은 개선부터 구현하고 검증하도록 한다. PC·웹 3D, 특히 레이싱의 날씨/노면/차량 표현에 유용하다. 다른 장르는 아트 디렉션과 판정 가독성에 맞춰 선택한다.

[12종 전후 비교 프롬프트](visual-boost-prompts.md) · [장르별 조합](request-recipes.md) · [렌더 성능 측정](qa-and-performance.md) · [엔진별 구현](engine-mapping.md) · [셰이더 스킬 참고](shader-skills-reference.md)

## 1. 제안 리뷰: 무엇을 채택하고 무엇을 고칠까?

2026-12-29에 제안된 두 묶음의 그래픽 키워드를 검토했다. 모델·표면 품질, 접지, 일관된 조명, 깊이감, 상황에 맞는 효과 및 실제 플레이 검증을 채택한다. 기존 기술 카드는 재사용하고 이 문서는 **선택 순서, 저비용 대체, 누락된 구현 지시**를 담당한다.

- 접지 음영·거리 안개·톤 매핑은 현실풍 3D의 좋은 출발점이다. 단, 모든 게임에서 필수는 아니다. 접지 그림자도 실제 shadow map/화면 공간 ray trace/단순 blob shadow에 따라 비용과 정확도가 크게 다르다. 이미 좋은 그림자가 있으면 효과를 중복하지 않는다. AO는 간접광 차폐이고 실제 광원 그림자는 별개다.
- ACES는 톤 매핑/색 관리 선택지이지 자동으로 시네마틱 컬러 그레이딩을 완성하는 필터가 아니다. 중립 톤 매핑과 비교하고 스타일이 더 중요한 픽셀·셀 셰이딩에서는 기존 색을 유지할 수 있다. 블룸은 발광할 대상이 있을 때만.
- 젖은 노면과 차체 코팅에 미리 계산한 환경 반사를 우선 사용하는 발상은 유용하다. 단, 환경 맵만으로 움직이는 차·가까운 건물의 위치가 정확히 반사되지는 않는다. 정확한 반사가 게임의 핵심일 때는 제한된 SSR/planar/RT를 검토한다.
- 배기 불꽃에 교차 메시/flipbook/스크롤 텍스처를 쓰면 복잡한 볼륨 ray marching을 피할 수 있다. 그러나 투명 면 겹침과 화면 점유율에 따라 대체 기법도 비싸고 정지·측면·클로즈업에서는 가짜 티가 날 수 있다.
- 정밀 모델·고해상도 텍스처가 언제나 더 좋은 것은 아니다. 실제 카메라 거리에서 실루엣, 텍스처 디테일, 애니메이션을 구별할 수 있는 정도의 LOD/해상도면 된다.
- '고급감의 70%', '12개 모두 켜면 무조건 느려진다', '아무도 구별 못 한다'는 검증 근거가 없으므로 일반적 수치/보장으로 채택하지 않는다. 원래 영상의 특정 프레임이나 사용된 알고리즘은 제공되지 않아 확인하지 않았다.

## 2. 12개 영어 키워드 — 상황에 따라 고르기

T0 = 현실풍 3D에서 우선 검토하는 기본 품질, 이미 충족하면 변경 불필요. T1 = 장면/장르별 선택. T2 = 고급 옵션, 충분한 성능 여유와 가독성 확인 후 적용. 비용은 **구현 방식에 따른 상대적 가설**, GPU 벤치마크 결과가 아니다.

| 영어 키워드 | 한국어 의미 및 사용할 상황 | 우선순위 / 저비용 시작점 | 검수 또는 실패 방지 |
|---|---|---|---|
| detailed models | 정밀 모델, 차량·캐릭터·주요 소품 | T0: 실루엣, 큰 형태, 관절/부품 먼저; 거리·화면 크기별 LOD | clay/측후면/게임 카메라 확인; 사진 붙이기로 형상 대체 금지 |
| surface textures | 표면 텍스처, 재질 구분 | T0: 필요한 UV/색/노멀/러프니스와 mipmap, 채널 패킹 | 타일 반복·비율·색 공간·움직임 떨림; 불필요한 4K/8K 금지 |
| contact shadows | 접지 그림자, 바퀴/발/가구 접촉 | T0: 기존 그림자 조정, 필요시 접지 blob 또는 baked AO 보조 | 물체 이동/점프와 불일치 금지, 떠 보임·이중 음영 검사 |
| clearcoat reflections | 투명 도장 반사, 자동차·유광 코팅 | T1: prefiltered environment map/probe + 차체 clearcoat, Low는 단일 PBR | 코팅층 거칠기 별도; 타이어·무광 부위 제외 |
| snow cover | 눈 덮임, 겨울 지형/차체 | T1: 표면 고정 mask, 경사/지형 높이/배수로·도로 경계; 두꺼운 눈더미만 메시 | 눈이 수직 벽/실내에 일괄 칠해지거나 주행선이 사라지지 않게 |
| wet roads | 젖은 반사 노면, 비/야간 | T1: 젖음 mask로 roughness/색/normal 변화 + 환경 반사; 웅덩이 한정 | 마른·젖은·고인 물 구분, 원거리 가로등 반사 암시와 실제 위치 반사 구분 |
| snow spray | 눈 입자, 타이어·발이 눈을 튀김 | T1: 접촉 지점 이벤트 기반 제한 파티클/flipbook | 눈 위에서만, 접지 상실시 꺼짐, 주행 속도·슬립과 일치; 화면 가림 제한 |
| atmospheric fog | 대기 안개, 원경 깊이 | T0: 거리/높이 안개와 하늘색 맞춤; T2 국소 볼류메트릭 | 장거리 표지/도로/적은 플레이 가능한 거리에서 판독 |
| exhaust flames | 배기 불꽃, 과장된 레이싱 VFX | T1: 배기구에 붙인 교차 쿼드 또는 짧은 테이퍼 메시 + 스크롤/flipbook emissive | 실제 게임의 연출 이벤트에만 반응; 다수 차량·측면·가까운 시점 검사 |
| bloom | 블룸, 발광 주위의 후광 | T1: 선택 발광과 축소 버퍼, 낮은 강도부터; off 가능 | 과노출·HUD 번짐·팀 색 변화 금지; 실제 광원과 구분 |
| motion blur | 모션 블러, 속도/운동량 | T1 선택: 기본 off 또는 약하게; 지원될 때 velocity 기반, 최대 픽셀 제한 | 정지·카메라 컷·급회전·리셋; 도로·조준점·UI 선명, 접근성 옵션 |
| color grading | 컬러 그레이딩, 일관된 분위기 | T0: 현 파이프라인의 노출·톤 매퍼·화이트밸런스, 필요시 LUT | 원래 팔레트·판정 색·암부·하이라이트 보존, 색 변환 중복 금지 |

**기존 상세 카드:** [모델·텍스처](../guides/assets-animation.md), [PBR](pbr.md), [노멀/높이](normal-height.md), [접지/AO](shadows-ao.md), [도장](clearcoat-carpaint.md), [눈/지형](terrain-blending.md), [젖은 노면](wetness.md), [파티클](particle.md), [안개](fog-volumetric.md), [발광](unlit-emissive.md), [모션 블러](motion-blur.md), [그레이딩](color-grade.md).

## 3. 일반 그래픽 개선 프롬프트 12개 — 상황에 맞춰 복사

다음은 제안된 두 번째 묶음의 의도를 구현 가능한 요청으로 보강한 것이다. 각 행은 개별 요청으로 사용한다. 기능 전체를 무조건 켜라는 지시가 아니다.

| 기술 | 복사할 프롬프트 (요청 대상 및 검수 포함) | 기본/저사양 선택 |
|---|---|---|
| 01. Procedural noise / 절차적 노이즈 | 큰 얼룩과 작은 표면 디테일을 별도 스케일로 혼합해 반복을 줄여 줘. 월드 고정 지형은 world-space, 움직이는 물체는 UV/object-space에 고정하고 seed를 유지해 카메라 이동·물체 이동에서 무늬가 헤엄치거나 깜빡이지 않게 해 줘. | 베이크한 매크로 마스크 + 타일 텍스처, 적은 octave; [지형](terrain-blending.md) / [GLSL](shader-skills-reference.md) |
| 02. Normal map / 노멀 맵 | 미세 요철을 재질의 실제 크기와 방향으로 표현해 줘. 직물 결/브러싱/돌의 돌기는 서로 다른 스케일로, tangent와 Y 방향을 확인하고 광원 회전에서 자연스럽게 읽히게 해 줘. 큰 형상은 메시로 유지해 줘. | 기존 normal map과 mipmap; [노멀](normal-height.md) |
| 03. Roughness map / 러프니스 맵 | 같은 조명에서 금속, 고무, 마른 아스팔트, 젖은 표면의 하이라이트 너비와 반사 선명도가 다르게 보이게 해 줘. 마모·습기 마스크에 의해 거칠기만 적절히 바뀌도록 하고 roughness 데이터는 linear로 읽어 줘. | 재질별 상수 + 한 장의 packed mask; [PBR](pbr.md) |
| 04. Ambient occlusion / 앰비언트 오클루전 | 틈과 접촉 부근의 간접광을 은은하게 줄여 공간 관계를 드러내되 열린 표면은 원래 색을 유지해 줘. 직접광 그림자와 AO를 구분하고 화면 가장자리 후광과 과도한 검은 틈을 없애 줘. | 정적 모델 baked AO, 필요한 곳만 접지 보조; [그림자/AO](shadows-ao.md) |
| 05. HDRI sky and image-based lighting / HDRI 및 환경 조명 | 같은 하늘/시간대의 HDR 환경 또는 probe에서 확산 환경광과 거칠기별 반사를 얻도록 해 줘. 태양, 배경, 조명 방향, 노출을 맞추고 검은 금속·불일치한 반사를 확인해 줘. | 미리 필터링한 공유 environment map, 구역 전환 시만 갱신; [하늘](sky.md) / [반사](reflection.md) |
| 06. Soft shadows / 소프트 섀도 | 광원 크기, 물체와 수광면 거리의 관계에 맞춰 그림자 경계를 조절하고 바닥 가까이는 선명한 접촉부를 남겨 줘. 광원/물체 이동에서 방향·경계가 일치하고 bias 문제로 뜨지 않게 해 줘. | 주 광원 1개 shadow map과 적절한 필터링, 정적 그림자 베이크; [그림자](shadows-ao.md) |
| 07. Planar reflection / 평면 반사 | 꼭 정확한 반사가 필요한 평면 하나를 선택하고 반사 카메라·클립 평면·거칠기·Fresnel을 맞춰 줘. 카메라가 이동해도 반사 위치가 맞고 재귀 렌더가 발생하지 않게 해 줘. | 환경 probe 먼저, 고급 옵션에서 제한 해상도·거리·layer; [반사](reflection.md) |
| 08. Subsurface scattering / 서브서피스 스캐터링 | 밀랍·귀·피부·얇은 잎에서만 두께와 빛의 방향에 맞게 산란/투과를 표현해 줘. 역광에서 얇은 부분이 더 밝아지고 두꺼운 부분은 불투명하게 읽히도록 해 줘. | thickness mask와 wrap/transmission 근사; 저사양 일반 Lit; [SSS](skin-sss.md) |
| 09. Particle system / 파티클 시스템 | 충돌·타이어 접지·발걸음·마법 발동 같은 실제 게임 이벤트의 위치와 방향에서 입자가 발생하도록 해 줘. 힘/속도/재질에 따라 양과 수명을 바꾸고 최대 수·화면 면적을 제한해 줘. | 풀링/공유 재질/flipbook·거리별 방출량; [파티클](particle.md) |
| 10. Volumetric lighting / 볼류메트릭 라이팅 | 빛이 안개를 통과하는 부분이나 창문·숲의 국소 광선만 강조해 시선을 유도해 줘. 광원 차폐·시간대와 일치시키고 실루엣과 목표물의 대비는 유지해 줘. | height fog, 저해상도 국소 볼륨/빛줄기 근사 또는 off; [안개](fog-volumetric.md) |
| 11. Motion blur / 모션 블러 | 선택적 velocity 기반 블러로 속도를 표현하되 플레이어의 시선 대상, 도로 표지, 적과 HUD는 선명하게 해 줘. 기존 옵션을 존중하고 정지·급정지·카메라 컷 이후 잔상을 검증해 줘. | 기존 블러 off/카메라 연출 우선, 옵션 단위로 제어; [모션 블러](motion-blur.md) |
| 12. Color grading / 컬러 그레이딩 | 노출·대비·색온도·채도를 맞춰 일관된 화면을 만들고 판정색·팀색·텍스트 대비·어두운 영역의 디테일을 유지해 줘. 기존 tone mapping과 중복하지 말고 같은 장면의 중립 버전과 비교해 줘. | 기존 톤 매핑/하나의 LUT 또는 합쳐진 패스; [그레이딩](color-grade.md) |

## 4. 새로 보강한 구현 지시

### 4.1 눈 덮임 (snow cover / snow accumulation)

> 겨울 트랙에서 눈이 길 가장자리와 완만한 상향 표면에 쌓이고, 지나간 차선과 가파른 면은 기존 재질이 드러나게 해 줘. 재질 마스크를 지형/오브젝트 좌표에 고정하고, 큰 눈더미만 실제 형상으로 만들어 줘. 눈의 깊이와 마찰이 게임 규칙에 포함된다면 기존 시뮬레이션 값에서 시각 마스크를 읽고, 포함되지 않는다면 그래픽만 바꿔 줘.

- 입력: static snow coverage mask + surface normal/up dot product, 높이/노출/아트 마스크, 트랙/타이어 흔적 mask. slope만 보고 실내 천장·차 하부까지 덮지 않는다. 두께가 필요한 변형/흔적은 옵션이다.
- Low: snow layer의 baseColor/roughness/normal과 베이크 마스크. Medium: 거리별 detail normal 및 제한된 트랙 흔적; High: 근접 눈더미 메시·국소 displacement/height blend 또는 런타임 마스크 갱신. 눈을 모든 표면에 동일한 흰색으로 덮지 말 것.
- 검수: 마른 도로/다진 눈/깊은 눈, 경사 구간, 터널 입구, 차량 지붕과 아래쪽, 역광에서 구분. 멀리서 타일 반복, 줌/이동 시 popping, 마스크 왜곡 검사. 시각만의 변경이라면 타이어 마찰, 충돌 형상과 랩 기록 규칙이 달라지지 않아야 한다.

### 4.2 눈 흩날림 (snow spray / tire spray)

> 눈길에서 바퀴가 지면을 밟고 회전할 때만 실제 접점 뒤쪽으로 눈가루와 작은 덩어리가 튀게 해 줘. 속력·미끄러짐·지면 재질에 따라 방출량을 변화시키고, 정지·점프·마른 도로 진입 때 발생을 멈춰 줘. 기존 입자는 자연스럽게 사라지며 후속 차량의 가시거리를 과도하게 가리지 않게 해 줘.

- 입력: 기존 visual event 또는 ground contact / surface type / contact velocity / slip. 방출 속도와 방향을 단위·좌표계에 맞추고 생성 후 입자는 월드 공간에서 움직이게 한다. 카메라 거리에 따라 LOD, 전체 입자 상한, 재사용 pool. 비나 먼지에도 같은 구조를 활용하되 서로 다른 재질·크기·색·수명 설정.
- Low: 한두 종류의 textured particle/짧은 수명, 눈 뭉치는 적은 메시 또는 flipbook. Medium: coarse/fine 층과 깊이 fade, High: 필요할 때만 더 많은 입자·지속 흔적. 불투명 눈 입자와 반투명 가루를 구분하고 겹치는 큰 투명 면을 제한.
- 검수: 정지 → 출발 → 드리프트 → 흙/아스팔트 전환 → 점프 → 착지, 최대 차량 수. 스폰은 중단돼도 기존 입자가 순간 삭제되거나 차량에 달려 따라가지 않음. 차선·HUD가 보이고 GPU overdraw·CPU 업데이트·최대 순간 입자 수 기록.

### 4.3 저비용 배기 불꽃 (exhaust flames / flipbook VFX)

> 게임에서 이미 존재하는 부스트/변속 등 배기 불꽃을 표현할 연출 이벤트에만 짧고 방향성 있는 발광 효과를 추가해 줘. 배기구 좌표의 교차된 두 쿼드 또는 짧은 원뿔형 메시 위에 마스크 텍스처를 스크롤하거나 flipbook으로 재생해 밝은 중심과 끝으로 흐려지는 색을 만들고, 정지·후면·측면에서 배기구와 연결되어 보이게 해 줘. 고비용 volumetric ray marching은 기본 사용하지 말고 현재 게임의 물리나 부스트 강도는 변경하지 마.

- 배기 socket/local transform, VFX 이벤트의 시작·끝, 길이/폭/수명, 고정된 랜덤 seed 또는 셰이더 시간, emissive 마스크. 깊이 테스트로 차체 앞에 불꽃이 비쳐 보이지 않게 한다. 불꽃 자체의 발광과 bloom/주변 광원은 분리; 모든 차량에 동적 광원이 생기지 않도록.
- Low: 공유 atlas/쿼드·스크롤 텍스처, 거리 따라 생략; Medium: 작은 테이퍼 메시/flipbook과 선택 블룸; High: 클로즈업 한정 선택적 왜곡 또는 볼륨, 실제 비용이 맞을 때만. 과한 bloom으로 큰 흰 구체처럼 만들지 않는다.
- 검수: 이벤트가 없는 차량/있는 차량의 A/B, 가속·카메라 회전·다수 차량·리셋/씬 전환에서 정확한 위치와 소멸, 정지 이미지와 움직임 둘 다 비교. 투명 겹침과 GPU ms 기록. 이 항목은 게임의 시각 효과이지 실제 엔진·연소 시스템 설계가 아니다.

### 4.4 절차적 노이즈와 텍스처 품질

큰 스케일 변화와 작은 텍스처를 분리한다. 바닥처럼 고정된 월드에서는 월드 좌표 또는 지형 UV, 움직이는 물체는 object/UV 좌표로 고정한다. 단순 베이크 텍스처로 같은 결과를 얻으면 런타임의 다중 octave noise보다 먼저 검토한다. seed와 공간 단위를 명시하고 거리별 샘플 수/LOD를 줄인다. 타이밍 noise는 물·바람·불꽃처럼 시간 변화가 의도된 경우에만 쓴다. 텍스처 해상도·mipmap·압축·샘플 수는 메모리/대역폭과 화면 크기 기준으로 판단한다.

## 5. 현실풍 레이싱에서 Low / Medium / High 선택

| 프로필 | 추천 조합 (시작 설정, 실측 후 수정) | 우선 끄거나 제한할 후보 |
|---|---|---|
| Low: 웹 3D·내장 GPU·최소사양 | 실루엣 LOD + 압축/mip 텍스처; 짧은 주광원 그림자 또는 접지 근사; distance fog; 기존 tone map; 정적 IBL; 날씨에 맞는 wet/snow mask와 제한된 타이어 VFX | 동적 cubemap 매 프레임, 전체 도로 planar/SSR, 고해상도 SSAO, volumetric raymarch, 화면 전체 motion blur, 다수 동적 발광 광원 |
| Medium: 일반 PC | 위 품질 + 필요한 soft shadow/AO, 차체에만 clearcoat, 선택 블룸, 가벼운 입자와 웅덩이의 국소 반사, 적절한 grade | 화면 밖 반사 불일치가 크면 probe로 fallback; transparent overdraw, 멀리 있는 고급 재질 LOD |
| High: 충분한 GPU 여유 | 위 조합에서 장면별 실제 필요가 입증된 고급 반사/국소 볼류메트릭/표면 변형/velocity blur | 모든 대상에 무차별 적용 금지. 포토 모드와 플레이 설정 별도; 실제 가까운/먼 카메라와 최대 밀도에서 비용 확인 |

비 오는 밤에는 노면/헤드라이트/차체의 일관성, 눈길에는 눈 경계와 접지/타이어 입자, 맑은 낮에는 모델·재질·그림자와 원경부터 개선한다. 세 상황을 한꺼번에 연출하지 않는다. 애니풍·픽셀·경쟁 FPS·전략/리듬 게임은 색·실루엣·판정·UI가 품질 우선순위이며, 실사 레이싱 프리셋을 그대로 이식하지 않는다.

**비교 자료:** 아래는 기존 교육용 실제 Three.js 렌더링 캡처다. 해당 구현의 정성적 효과를 보여줄 뿐 레이싱 화면, GPU 성능, AO 단독·실제 웅덩이 시뮬레이션 또는 ACES 자체 비교는 아니다.

| 원경 안개 | 접지에 도움이 되는 cast shadow |
|---|---|
| ![aerial OFF/ON](../examples/visual-boost-lab/captures/aerial.png) | ![cast shadow OFF/ON](../examples/visual-boost-lab/captures/contact.png) |
| 차체용 코팅 원리 | 젖음의 roughness 원리 |
| ![clearcoat OFF/ON](../examples/visual-boost-lab/captures/clearcoat.png) | ![wetness OFF/ON](../examples/visual-boost-lab/captures/wetness.png) |
| 제한 블룸 | 색 변환 |
| ![bloom OFF/ON](../examples/visual-boost-lab/captures/bloom.png) | ![grade OFF/ON](../examples/visual-boost-lab/captures/grade.png) |

눈 덮임, snow spray, 교차 메시 배기 불꽃의 신규 런타임 캡처는 아직 없다. 위의 다른 효과 캡처를 그 기능의 실행 증거로 사용하지 않는다. [실제 그래픽 비교 13쌍 전체](../examples/visual-boost-lab/README.md).

## 6. AI 코딩 에이전트에게 그대로 전달할 통합 프롬프트

> 현재 프로젝트의 아트 디렉션과 게임 메커니즘, 카메라, 조작, UI/UX를 유지하면서 실제 실행 화면의 그래픽 품질을 개선해 줘. 먼저 플레이 카메라에서 모델 실루엣, 표면 재질, 접지, 원경 안개, 조명/노출 상태를 관찰하고 문제별 개선안을 비용 대비 효과 순으로 선정해. 기존 엔진의 지원 기능을 우선 사용하고 동일한 목적이면 더 저렴한 표현을 이용해. 예산이 제한적이라면 거리 안개, 제한된 그림자, 적절한 tone map/색 보정을 먼저 비교하고, 필요할 때만 블룸·코팅·젖은 노면·눈·타이어 입자·배기 불꽃·모션 블러·정확한 반사·볼류메트릭을 추가해. 각 효과는 기존 게임 상태/소재와 연동하고 Low/Medium/High 또는 개별 설정에서 줄이거나 끌 수 있게 해. 프롬프트의 키워드를 모두 구현하는 것이 목적은 아니야.
>
> 변경 전 기준을 남기고 영향 큰 작업부터 프로젝트에 직접 적용해. 같은 카메라·시간대·노출·해상도·입력 경로/seed에서 전후 스크린샷 및 이동 중 짧은 비교를 남겨. 최소사양과 목표사양의 실제 지원 환경에서 release/production build로 GPU pass ms, CPU와 전체 프레임 시간 p50/p95/p99, draw calls, 메모리·VRAM(가능한 계측), 최대 입자/화면 밀도를 비교해. 플레이 가독성이나 조작 피드백이 나빠지거나 비용 대비 이점이 작은 효과는 줄이거나 제거해 줘. 게임의 조작과 규칙은 변경하지 마. 실행·계측하지 못한 것은 미검증이라고 표시해. 마지막에 변경한 파일/효과, 플레이어가 느낄 차이, 검증 결과와 남은 문제를 요약해 줘.

## 7. 프레임 예산과 실제 검수

1. **프로필 선언:** 렌더러/버전, 최소 및 목표 하드웨어, 해상도(내부/출력), 목표 FPS/프레임 시간, 색 모드/품질 옵션, 업스케일·Frame Generation 상태를 기록. 60fps는 16.67ms, 120fps는 8.33ms, 30fps는 33.33ms의 전체 목표다. 예: 측정된 GPU p95가 13ms이고 GPU 목표 15ms라면 2ms 여유 안에서 새 효과를 시험할 수 있지만, 전체 프레임 p99와 CPU/디스플레이 cadence를 별도 확인한다.
2. **기준 실행:** 동일 리플레이의 건조 낮, 비 오는 밤, 눈길 등 지원 장면 중 평시·최대 밀도·카메라 전환 구간으로 테스트. 초기 셰이더/텍스처 로딩 spike와 충분히 워밍업한 구간을 분리한다. 예시로 각 구간 30초 × 3회 반복, 해상도/카메라/노출/시간/seed 고정. 기능 없는 장면의 성능도 회귀 확인.
3. **비교:** 하나씩 off/on으로 기법 효과 및 GPU 시간 차이를 비교한 뒤 유지할 조합 전체를 다시 측정한다. 개별 delta가 단순 합산된다고 가정하지 않는다. 시각 확인은 움직임 중 shimmering, ghosting, alpha sorting, LOD popping, 반사 오차까지 포함한다.
4. **판정:** 중요한 장애물·차선·적/판정 신호 및 UI가 모든 프로필에서 읽혀야 한다. 같은 input/game-state에서 게임 규칙이 보존되고, 합의한 frame budget을 만족할 때 유지한다. 벗어나면 overdraw/비용 큰 pass/거리/해상도/LOD부터 줄인다. 입력 반응 악화나 가독성 문제가 있으면 성능 목표만 충족해도 불합격.
5. **보고:** 어떤 구현이 실제 실행되었는지와 생략/대체한 것을 구분한다. 헤드리스나 SW 렌더러 결과는 이미지·동작 증거로만 사용하고 실제 GPU ms는 미검증 처리한다. 평균 FPS 하나나 생성 프레임 포함 FPS만으로 성공 선언하지 않는다.

| 기법/프로필 | 기준→변경(시각 캡처 경로) | GPU pass ms / CPU / frame p95,p99 | 메모리 및 밀도 | 가독성·상태 체크 | 유지/조정/제거/미검증 |
|---|---|---|---|---|---|
| 실제 적용 효과 | 파일/시각 차이 | 실측 또는 미검증 | 실측 또는 미검증 | 통과/실패/미검증 + 근거 | 판단과 이유 |

참고: [검수/성능 상세](qa-and-performance.md), [업스케일·프레임 생성의 구분](upscaling-fsr-dlss.md), [검증 보고서 템플릿](../templates/verification-report.md).

## 구현 근거 참고

- [Three.js materials](https://threejs.org/manual/pages/materials.html) — 표준 PBR/clearcoat 및 재질 선택의 비용 차이.
- [Unreal Contact Shadows](https://dev.epicgames.com/documentation/en-us/unreal-engine/contact-shadows-in-unreal-engine) — 광원별 화면 공간 깊이 추적을 사용하는 contact shadow 구현 사례. 단순 blob과 다름.
- [Unity tonemapping](https://docs.unity3d.com/kr/Packages/com.unity.render-pipelines.universal%4014.0/api/UnityEngine.Rendering.Universal.TonemappingMode.html) — Neutral/ACES 톤 매핑 선택에 따른 색·대비 차이. 프로젝트 버전의 정의를 확인.
- [Unity particle renderer](https://docs.unity3d.com/cn/6000.0/Manual/PartSysRendererModule.html) 및 [texture sheet animation](https://docs.unity3d.com/ja/6000.0/ScriptReference/ParticleSystem-textureSheetAnimation.html) — billboard/mesh와 flipbook 사용 예. 특정 엔진의 실측 비용을 보장하지 않음.
- [Khronos glTF PBR](https://www.khronos.org/gltf/pbr/) · [공식 FSR/DLSS 자료](upscaling-fsr-dlss.md).

위 예산 프로필과 프롬프트는 사용자의 제안을 바탕으로 정리한 독자적 구현 가이드이며 특정 출시 게임의 내부 구현이나 측정값이 아니다.
