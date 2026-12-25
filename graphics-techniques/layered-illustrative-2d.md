# 레이어 손그림 2D / Layered Illustrative 2D

그림의 회화적 밀도와 조작 인지 사이 균형을 잡는다.

## 핵심 관찰

Neva의 여백 및 색층, SHINOBI의 붓선, Absolum의 전투 포인트는 같은 2D라도 서로 다른 정보 밀도를 보여준다.

## 게임 사례

### [Neva](../game-references/neva.md)

<a href="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2420660/ss_62a1d600f868ac02023335d29a4c744f71fc4f97.1920x1080.jpg?t=1771587898"><img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2420660/ss_62a1d600f868ac02023335d29a4c744f71fc4f97.600x338.jpg?t=1771587898" alt="연두색 넓은 여백과 흰색 꽃, 작은 인물의 실루엣." width="420"></a>

연두색 넓은 여백과 흰색 꽃, 작은 인물의 실루엣. · [공식 이미지 출처](https://store.steampowered.com/app/2420660/)

### [SHINOBI: Art of Vengeance](../game-references/shinobi-art-of-vengeance.md)

<a href="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2361770/a4ec11cc55aab246cf7be82596ddc10374eed9a7/ss_a4ec11cc55aab246cf7be82596ddc10374eed9a7.1920x1080.jpg?t=1779224050"><img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2361770/a4ec11cc55aab246cf7be82596ddc10374eed9a7/ss_a4ec11cc55aab246cf7be82596ddc10374eed9a7.600x338.jpg?t=1779224050" alt="먹색과 옅은 종이색 배경에 황색과 붉은 포인트." width="420"></a>

먹색과 옅은 종이색 배경에 황색과 붉은 포인트. · [공식 이미지 출처](https://store.steampowered.com/app/2361770/)

### [Absolum](../game-references/absolum.md)

<a href="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1904480/7eb27341f5ce29c6deccfde32792fd9a156ff57a/ss_7eb27341f5ce29c6deccfde32792fd9a156ff57a.1920x1080.jpg?t=1790865610"><img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1904480/7eb27341f5ce29c6deccfde32792fd9a156ff57a/ss_7eb27341f5ce29c6deccfde32792fd9a156ff57a.600x338.jpg?t=1790865610" alt="회색 석재 배경에서 보라색 공격 궤적과 밝은 명중 효과." width="420"></a>

회색 석재 배경에서 보라색 공격 궤적과 밝은 명중 효과. · [공식 이미지 출처](https://store.steampowered.com/app/1904480/)

### [Ultros](../game-references/ultros.md)

<a href="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2386310/ss_ed4348c57384f9a847e9bc8a1ec176dcbcf51e10.1920x1080.jpg?t=1733844176"><img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2386310/ss_ed4348c57384f9a847e9bc8a1ec176dcbcf51e10.600x338.jpg?t=1733844176" alt="선명한 라임색 발광 물체와 어두운 전경, 다색 유기적 장식." width="420"></a>

선명한 라임색 발광 물체와 어두운 전경, 다색 유기적 장식. · [공식 이미지 출처](https://store.steampowered.com/app/2386310/)

## 요구 예시

> 전경 발판, 중경 플레이어, 원경 배경을 별도 명도·색·텍스처 규칙으로 지정한다. 키포즈를 명확하게 하고 화면 확대에도 손그림 선을 안정적으로 유지한다.

## 검수 조건

같은 화면에서 캐릭터·상호작용·배경을 1초 안에 구분하는지 확인. 고밀도 전투와 조용한 탐험 장면에서 각각 캡처한다.

## 피해야 할 것

일러스트 한 장을 배경으로 붙이고 물리적 발판을 구분 못하게 만들거나, 고채도 효과로 인물을 덮는 것.

> 공식 이미지를 관찰한 구현 제안이며 원작 기술 구현을 단정하지 않는다.
