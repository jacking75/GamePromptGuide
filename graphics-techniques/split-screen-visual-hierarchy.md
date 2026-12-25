# 분할 화면·혼합 장르 연출 / Split-screen Composition

한 화면의 멋짐보다 여러 플레이어/카메라가 필요한 정보를 동시에 보여 주는 설계.

## 관찰 포인트

Split Fiction 공식 미디어는 SF 및 판타지의 협동 분할 화면을 포함. REANIMAL은 두 플레이어가 하나의 연출형 카메라를 공유하는 대조 사례.

## 최근 게임 비교

### [Split Fiction](../game-references/split-fiction.md)

<a href="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2001120/c631eecc779a528b0f5d5eb6c0400f700cc12a79/ss_c631eecc779a528b0f5d5eb6c0400f700cc12a79.1920x1080.jpg?t=1763484567"><img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2001120/c631eecc779a528b0f5d5eb6c0400f700cc12a79/ss_c631eecc779a528b0f5d5eb6c0400f700cc12a79.600x338.jpg?t=1763484567" alt="두 개의 서로 다른 구도/공간을 한 화면에 두고 도드라진 색·목표를 확인 가능." width="420"></a>

두 개의 서로 다른 구도/공간을 한 화면에 두고 도드라진 색·목표를 확인 가능. · [공식 자료 출처](https://store.steampowered.com/app/2001120/)

### [REANIMAL](../game-references/reanimal.md)

<a href="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2129530/dccf798f7e98af871edc4b625700f2005854e9cb/ss_dccf798f7e98af871edc4b625700f2005854e9cb.1920x1080.jpg?t=1797617935"><img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2129530/dccf798f7e98af871edc4b625700f2005854e9cb/ss_dccf798f7e98af871edc4b625700f2005854e9cb.600x338.jpg?t=1797617935" alt="어두운 원형 통로에 밝은 작은 중심 공간, 인물의 작음과 구조의 크기 대비." width="420"></a>

어두운 원형 통로에 밝은 작은 중심 공간, 인물의 작음과 구조의 크기 대비. · [공식 자료 출처](https://store.steampowered.com/app/2129530/)

## 에이전트 지시 예시

> 각 플레이어 뷰의 플레이 영역·주요 캐릭터 크기·HUD 안전 영역, 화면 분할/합류 전환, 독자적 카메라 상태 추적. 두 세계의 조명·컬러가 달라도 조작과 캐릭터 정체성은 유지.

## 합격 조건

두 독립 입력, 분할/합류, 장애물 가림과 화면 전환. 각 뷰/전체 FPS와 UI 가독성을 동시에 확인.

## 흔한 실패

두 카메라가 동일 위치/입력을 공유, 화면 반쪽에서 중요한 UI 잘림, 컷신이 한 플레이어에게만 보임.

> 위 게임의 내부 기술을 확인한 것이 아니라 공식 공개 시각 자료에서 읽을 수 있는 특징을 일반적인 구현 요구로 바꾼 예시다. 원본 이미지의 저작권은 각 권리자에게 있다.
