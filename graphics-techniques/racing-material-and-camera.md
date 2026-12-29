# 레이싱 재질·속도·카메라 / Racing Visual Language

사실적 차량과 아케이드 스타일 모두 차량 실루엣·전방 길·주행 속도가 읽혀야 한다.

## 관찰 포인트

Forza Horizon 6의 도시 야경/주간 차량 화면과 Mario Kart World의 밝은 카트 공간은 서로 다른 미술 언어. 같은 조향 게임을 요구해도 그래픽은 바꿀 수 있다.

## 최근 게임 비교

### [Forza Horizon 6](../game-references/forza-horizon-6.md)

<a href="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2483190/706eb79418b2a74192de059693ddcbfaa803108a/ss_706eb79418b2a74192de059693ddcbfaa803108a.1920x1080.jpg?t=1797379308"><img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2483190/706eb79418b2a74192de059693ddcbfaa803108a/ss_706eb79418b2a74192de059693ddcbfaa803108a.600x338.jpg?t=1797379308" alt="야간 도시 네온이 차량 도장과 유리 표면에 나타나고, 도로 이동 표현으로 속도감을 강조한다." width="420"></a>

야간 도시 네온이 차량 도장과 유리 표면에 나타나고, 도로 이동 표현으로 속도감을 강조한다. · [공식 자료 출처](https://store.steampowered.com/app/2483190/)

### [Mario Kart World](../game-references/mario-kart-world.md)

<a href="https://assets.nintendo.com/image/upload/ar_16:9,b_auto:border,c_lpad/b_white/f_auto/q_auto/dpr_2.0/store/software/switch2/70010000095431/b8ca3bbb06f7a4149bea701e6764ed302b9ec0b41b3d7137d52eddb6ed05d704"><img src="https://assets.nintendo.com/image/upload/ar_16:9,b_auto:border,c_lpad/b_white/f_auto/q_auto/dpr_2.0/store/software/switch2/70010000095431/b8ca3bbb06f7a4149bea701e6764ed302b9ec0b41b3d7137d52eddb6ed05d704" alt="색이 선명한 여러 카트와 넓은 도로, 독립적인 캐릭터·차량 형태." width="420"></a>

색이 선명한 여러 카트와 넓은 도로, 독립적인 캐릭터·차량 형태. · [공식 자료 출처](https://www.nintendo.com/us/store/products/mario-kart-world-switch-2/)

### [REMATCH](../game-references/rematch.md)

<a href="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2138720/f27b62620af398202c73f3f4990a0e3be34bba4b/ss_f27b62620af398202c73f3f4990a0e3be34bba4b.1920x1080.jpg?t=1796807011"><img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2138720/f27b62620af398202c73f3f4990a0e3be34bba4b/ss_f27b62620af398202c73f3f4990a0e3be34bba4b.600x338.jpg?t=1796807011" alt="밝은 팀 컬러와 녹색 경기장, 공·골대가 같이 읽히는 3인칭에 가까운 연출 구도." width="420"></a>

밝은 팀 컬러와 녹색 경기장, 공·골대가 같이 읽히는 3인칭에 가까운 연출 구도. · [공식 자료 출처](https://store.steampowered.com/app/2138720/)

## 에이전트 지시 예시

> 차체 볼륨·휠·유리·도장을 명확히, 원경/노면과 레이싱 경계. 후방/콕핏/탑다운 시점별 FOV·높이·거리. 속도감은 환경의 움직임·선택적 효과로 만들되 조작 가시성 유지.

## 합격 조건

차량 회전과 실제 코너/직선, 날씨별 재질 변화, 카메라 추적/속도 변화·HUD, 실제 주행 프레임 검수.

## 흔한 실패

차량 사진 평면, FOV나 화면 흔들림 최대치로 속도감 대신, 단순 배경 이미지와 노면 경계 불일치.

> 위 게임의 내부 기술을 확인한 것이 아니라 공식 공개 시각 자료에서 읽을 수 있는 특징을 일반적인 구현 요구로 바꾼 예시다. 원본 이미지의 저작권은 각 권리자에게 있다.


## 2026-12-25 평가 리뷰에서 추가된 사례

- [Sword of the Sea](../game-references/sword-of-the-sea.md) · 특별 언급 — 청록 물결과 황금 피라미드, 밝은 수평선 위 이동 피사체. 길게 내려오는 빛과 청록색 이동 궤적, 수직 공간.
- [Assassin's Creed Black Flag Resynced](../game-references/assassins-creed-black-flag-resynced.md) · 전문가 그래픽 선정 — 청록색 바닷물과 해안 식생, 높이에서 내려다보는 배. 수중의 푸른 색감과 산호, 인물과 깊이감.
- [007 First Light](../game-references/007-first-light.md) · 전문가 그래픽 선정 — 밝은 역광과 두 인물의 명확한 측면 키포즈. 황색 차량과 도시 도로, 이동 방향과 속도 흐름.
- [Star Wars: Galactic Racer](../game-references/star-wars-galactic-racer.md) · 특별 언급 — 따뜻한 역광의 사막과 바위, 부유 레이싱 기체. 밝은 링 구조물과 물 위 주행, 주황색 광량 대비.

그래픽 비용 대비 품질과 비·눈·야간의 노면/타이어/배기 표현은 [성능 예산별 레이싱 그래픽 요청](../shaders/visual-quality-budget.md)을 참고한다. 주행 규칙과 조작은 보존한다.
