# Resident Evil Requiem · 2026

- **장르:** 현실풍 시네마틱 생존 호러
- **자료:** PC · Steam 공식 자료
- **출처:** [공식 게임 페이지](https://www.playstation.com/en-us/games/resident-evil-requiem/) · [공식 이미지 갤러리](https://store.steampowered.com/app/3764200/) · [출처 S34](../sources/README.md#s34)

## 공개 시각 자료

### 관찰 1

<a href="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3764200/08af4e9398b8e45152bfbedce3bc24d22e2c0990/ss_08af4e9398b8e45152bfbedce3bc24d22e2c0990.1920x1080.jpg?t=1798076642"><img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3764200/08af4e9398b8e45152bfbedce3bc24d22e2c0990/ss_08af4e9398b8e45152bfbedce3bc24d22e2c0990.600x338.jpg?t=1798076642" alt="얼굴 근접의 낮은 조명과 피부/헤어의 세부. 영화적 인물 화면으로 분류." width="600"></a>

얼굴 근접의 낮은 조명과 피부/헤어의 세부. 영화적 인물 화면으로 분류.

*스토어 공개 스크린샷 (플레이 여부·촬영 모드 미확인). 이미지를 누르면 출처 원본으로 이동한다.*

### 관찰 2

<a href="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3764200/a5ad021e191c2f3cfcb4fcdd7abe193c887b3500/ss_a5ad021e191c2f3cfcb4fcdd7abe193c887b3500.1920x1080.jpg?t=1798076642"><img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3764200/a5ad021e191c2f3cfcb4fcdd7abe193c887b3500/ss_a5ad021e191c2f3cfcb4fcdd7abe193c887b3500.600x338.jpg?t=1798076642" alt="어두운 실내 전경과 국소광원의 밝기가 크게 대조되는 공간." width="600"></a>

어두운 실내 전경과 국소광원의 밝기가 크게 대조되는 공간.

*스토어 공개 스크린샷 (플레이 여부·촬영 모드 미확인). 이미지를 누르면 출처 원본으로 이동한다.*

## 무엇을 참고할까?

- **자료 근거:** 공식 소개는 서로 다른 생존 호러·액션 경험을 가진 두 인물을 제시.
- **시각적 특징:** 얼굴·옷의 실재 질감, 광원의 제한 때문에 생기는 명암 대비, 중요한 이동 경로의 읽기. 연출 컷과 조작 화면을 구분.

## AI 코딩 에이전트에게 전달할 예시

> 설득력 있는 인물 메시와 재질을 조성하고 어두운 실내는 국소 광원·간접광·노출의 균형으로 만들라. 조작 가능 단서는 완전히 암흑으로 감추지 말 것.

## 결과물 검수

같은 방에서 조명 변화/카메라 이동, 두 캐릭터 거리의 실루엣, 가려진 경로가 의도된 것인지 검수.

## 관련 카드

- [사실적 PBR / Realistic 3D](../art-styles/realistic-pbr.md)
- [생존·호러 / Survival Horror](../genres/survival-horror.md)
- [시네마틱 인물 실사 / Cinematic Character Realism](../graphics-techniques/cinematic-character-realism.md)
- [저조도 공포·영화적 조명 / Controlled Darkness](../graphics-techniques/controlled-darkness.md)

> 공식 공개 자료를 바탕으로 한 관찰과 독립적인 구현 제안이다. 원작의 엔진 내부 구현, 실제 프레임 성능, 플레이 감각을 확인한 것은 아니다. 원작의 캐릭터·텍스처·로고·음악·UI 디자인을 그대로 복제하지 말고 관찰된 일반 원리만 적용한다. 이미지 파일을 저장소에 복제하지 않았다.


## 평가 근거 (2026-12-25 리뷰)

**전문가 그래픽 선정**

- 2026 · Best Game Graphics · 전문가 그래픽 선정: [Digital Foundry — Best Game Graphics of 2026](https://shows.acast.com/digital-foundry-direct-weekly/episodes/df-direct-special-digital-foundrys-best-game-graphics-of-202) ([S104](../sources/README.md#s104))

아트 수상과 기술적 그래픽 선정은 별개의 근거이며, 이 평가가 모든 플랫폼의 품질·성능을 보증하지 않는다.

## 개발사가 공개한 별도의 기술 근거 (2026-12-30)

[CAPCOM GDC 2026 발표](https://docswell.com/s/CAPCOM_RandD/5DM2NL-gdc2026-implementing-real-time-path-tracing-in-re-engine) ([S191](../sources/README.md#s191))는 두 게임 관련 RE ENGINE PT/RT 렌더링 기술을 설명한다. [실시간 패스 트레이싱 가이드](../shaders/realtime-path-tracing.md)에서 활용 가능한 기술만 정리했다. 위 스토어 스크린샷의 정확한 촬영 모드나 FPS의 근거가 되는 것은 아니다.
