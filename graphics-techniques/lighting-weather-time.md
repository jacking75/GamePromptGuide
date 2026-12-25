# 시간대·날씨·대기 표현 / Lighting, Weather & Time

동일 장소의 광원·재질·대기 변화를 일관된 세계 규칙으로 구현한다.

## 핵심 관찰

Assassin's Creed Shadows의 노을·눈, GTA VI의 해안·도심, Silent Hill 2의 안개처럼 환경 조건이 화면의 깊이와 분위기를 바꾼다.

## 게임 사례

### [Assassin's Creed Shadows](../game-references/assassins-creed-shadows.md)

<a href="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3159330/86653e3e54574cb65155452fa6657b7214a8d877/ss_86653e3e54574cb65155452fa6657b7214a8d877.1920x1080.jpg?t=1792778493"><img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3159330/86653e3e54574cb65155452fa6657b7214a8d877/ss_86653e3e54574cb65155452fa6657b7214a8d877.600x338.jpg?t=1792778493" alt="노을과 산맥, 여러 겹으로 이어진 원경." width="420"></a>

노을과 산맥, 여러 겹으로 이어진 원경. · [공식 이미지 출처](https://store.steampowered.com/app/3159330/)

### [Grand Theft Auto VI](../game-references/gta-vi.md)

<a href="https://gmedia.playstation.com/is/image/SIEPDC/grand-theft-auto-vi-screenshot-08-en-06may25?$800px$"><img src="https://gmedia.playstation.com/is/image/SIEPDC/grand-theft-auto-vi-screenshot-08-en-06may25?$800px$" alt="밝은 구름과 청록 바다, 해안선 위 비행기의 크기 대비." width="420"></a>

밝은 구름과 청록 바다, 해안선 위 비행기의 크기 대비. · [공식 이미지 출처](https://www.playstation.com/en-us/games/grand-theft-auto-vi/)

### [Silent Hill 2 (2024 remake)](../game-references/silent-hill-2.md)

<a href="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2124490/ss_7ba4f2993853179e3049a7f56d7b690b892f33bf.1920x1080.jpg?t=1744248682"><img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2124490/ss_7ba4f2993853179e3049a7f56d7b690b892f33bf.600x338.jpg?t=1744248682" alt="습한 도로의 반사와 자동차, 먼 거리의 짙은 회색 안개." width="420"></a>

습한 도로의 반사와 자동차, 먼 거리의 짙은 회색 안개. · [공식 이미지 출처](https://store.steampowered.com/app/2124490/)

### [Dying Light: The Beast](../game-references/dying-light-beast.md)

<a href="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3008130/664fb0500ab6dfeb8378e90ae45ddcfc86a9d53b/ss_664fb0500ab6dfeb8378e90ae45ddcfc86a9d53b.1920x1080.jpg?t=1797517442"><img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3008130/664fb0500ab6dfeb8378e90ae45ddcfc86a9d53b/ss_664fb0500ab6dfeb8378e90ae45ddcfc86a9d53b.600x338.jpg?t=1797517442" alt="밝은 원경 산악 지역과 건물 지붕, 1인칭 시점의 공간감." width="420"></a>

밝은 원경 산악 지역과 건물 지붕, 1인칭 시점의 공간감. · [공식 이미지 출처](https://store.steampowered.com/app/3008130/)

## 요구 예시

> 광원의 색온도·그림자·노출과 재질 wetness, 안개 밀도, 실내외 전환을 변수로 분리한다. 사용자 입력에 반응하는 조명과 고정 미적 보정의 책임을 구분한다.

## 검수 조건

같은 카메라 위치와 구도로 낮/밤/비 또는 흐림 비교. 프레임타임과 시간적 안정성, 실루엣·진행 경로 대비를 별도로 검사.

## 피해야 할 것

단순 화면 전체 틴트만 바꾸거나, 어두운 구역의 핵심 오브젝트까지 가리는 것.

> 공식 이미지를 관찰한 구현 제안이며 원작 기술 구현을 단정하지 않는다.
