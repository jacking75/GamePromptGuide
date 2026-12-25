# 액션 효과와 판정 가독성 / Combat VFX Readability

특수 효과가 게임 규칙의 사건을 보여 주면서 화면의 주체를 가리지 않는 구성.

## 관찰 포인트

SAROS와 Hades II의 빛/효과가 많은 화면, TEKKEN 8과 MARVEL Tōkon의 포즈·상태 비교. 실제 내부 판정은 미확인.

## 최근 게임 비교

### [SAROS](../game-references/saros.md)

<a href="https://gmedia.playstation.com/is/image/SIEPDC/Saros-key-features-02-en-10apr26?$800px--t$"><img src="https://gmedia.playstation.com/is/image/SIEPDC/Saros-key-features-02-en-10apr26?$800px--t$" alt="어두운 구조물 및 인물 위에 푸른 흰빛의 가상 효과 군집이 대조된다." width="420"></a>

어두운 구조물 및 인물 위에 푸른 흰빛의 가상 효과 군집이 대조된다. · [공식 자료 출처](https://www.playstation.com/en-us/games/saros/)

### [Hades II](../game-references/hades-ii.md)

<a href="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1145350/ss_ef0f63061d0a0a9a7e46f3b84f125d25330e8f19.1920x1080.jpg?t=1779901265"><img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1145350/ss_ef0f63061d0a0a9a7e46f3b84f125d25330e8f19.600x338.jpg?t=1779901265" alt="아래쪽 주체의 밝은 효과와 청색/적색 계열 배경이 분리된 가상 전투 화면." width="420"></a>

아래쪽 주체의 밝은 효과와 청색/적색 계열 배경이 분리된 가상 전투 화면. · [공식 자료 출처](https://store.steampowered.com/app/1145350/)

### [TEKKEN 8](../game-references/tekken-8.md)

<a href="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1778820/ss_62e6ec252bc1a641e8e42dba07f23631d5da85e6.1920x1080.jpg?t=1794438159"><img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1778820/ss_62e6ec252bc1a641e8e42dba07f23631d5da85e6.600x338.jpg?t=1794438159" alt="두 가상 격투자와 선명한 청·적 효과, 체력/시간 UI의 대비." width="420"></a>

두 가상 격투자와 선명한 청·적 효과, 체력/시간 UI의 대비. · [공식 자료 출처](https://store.steampowered.com/app/1778820/)

### [MARVEL Tōkon: Fighting Souls](../game-references/marvel-tokon.md)

<a href="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3787240/10c0fc19577ce7b7d5ea0fbcb257a1744d320f91/ss_10c0fc19577ce7b7d5ea0fbcb257a1744d320f91.1920x1080.jpg?t=1797236625"><img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3787240/10c0fc19577ce7b7d5ea0fbcb257a1744d320f91/ss_10c0fc19577ce7b7d5ea0fbcb257a1744d320f91.600x338.jpg?t=1797236625" alt="밝은 거리의 애니풍 캐릭터, 공격 효과와 대전 게임 HUD가 한 화면에 있다." width="420"></a>

밝은 거리의 애니풍 캐릭터, 공격 효과와 대전 게임 HUD가 한 화면에 있다. · [공식 자료 출처](https://store.steampowered.com/app/3787240/)

### [Marvel Rivals](../game-references/marvel-rivals.md)

<a href="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2767030/c62930c07ace6ae0951756c0b5ebbd1f57cec16f/ss_c62930c07ace6ae0951756c0b5ebbd1f57cec16f.1920x1080.jpg?t=1796983207"><img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2767030/c62930c07ace6ae0951756c0b5ebbd1f57cec16f/ss_c62930c07ace6ae0951756c0b5ebbd1f57cec16f.600x338.jpg?t=1796983207" alt="큰 실루엣과 색면, 금색·적색 의상이 붉은 대형 배경과 대비되는 인물 근경." width="420"></a>

큰 실루엣과 색면, 금색·적색 의상이 붉은 대형 배경과 대비되는 인물 근경. · [공식 자료 출처](https://store.steampowered.com/app/2767030/)

## 에이전트 지시 예시

> 가상 행동 전조/유효 구간/실패/회복의 각 시각 신호, 색 외 모양/방향/시간차, 효과의 알파·지속·동시 발생 수, 문자 대비·카메라 shake 옵션.

## 합격 조건

정상/빗나감/가드 등 게임 상태 대조 및 느린 연속 화면. 가장 혼잡한 순간 포즈·위험·HUD 가독성, 효과 감소 설정 확인.

## 흔한 실패

VFX를 무제한으로 생성하거나 판정과 무관한 타격 표시, 모든 장면 카메라 흔들림, 실제 시야 방해.

> 위 게임의 내부 기술을 확인한 것이 아니라 공식 공개 시각 자료에서 읽을 수 있는 특징을 일반적인 구현 요구로 바꾼 예시다. 원본 이미지의 저작권은 각 권리자에게 있다.


## 2026-12-25 평가 리뷰에서 추가된 사례

- [Ultros](../game-references/ultros.md) · 특별 언급 — 선명한 라임색 발광 물체와 어두운 전경, 다색 유기적 장식. 강한 마젠타·녹색 발광과 검은 하단 실루엣이 교차한다.
- [Absolum](../game-references/absolum.md) · 아트 부문 후보 — 회색 석재 배경에서 보라색 공격 궤적과 밝은 명중 효과. 대도시 입구의 원근과 밝은 바닥, 작은 캐릭터 실루엣.
- [CONTROL Resonant](../game-references/control-resonant.md) · 아트 부문 후보 — 회색 도시에서 붉은 발광 인물과 효과가 강한 대비를 만든다. 기하학적으로 뒤틀린 도시와 황색 빛, 인물의 작은 실루엣.
- [Phantom Blade Zero](../game-references/phantom-blade-zero.md) · 아트 부문 후보 — 비에 젖은 회청색 공간과 서로 대비되는 인물 실루엣. 불꽃의 주황색이 어두운 흙·연기와 분리되어 보인다.
- [SHINOBI: Art of Vengeance](../game-references/shinobi-art-of-vengeance.md) · 개별 전문 리뷰 — 먹색과 옅은 종이색 배경에 황색과 붉은 포인트. 눈 덮인 푸른 흑백풍 공간에 불꽃과 강한 캐릭터 윤곽.
- [Dragon Age: The Veilguard](../game-references/dragon-age-veilguard.md) · 전문가 그래픽 선정 — 청색 발광 바위와 어두운 숲/건축의 거대한 형태. 도시 골목의 냉·난색 조명과 전투 UI.
- [Earthion](../game-references/earthion.md) · 전문가 그래픽 선정 — 작은 기체와 하늘·수목·지면이 픽셀 레이어로 구분된다. 밝은 구름이 반복되는 배경과 거대한 적 기체, 작은 탄환.
