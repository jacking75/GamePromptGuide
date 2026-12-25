# 시네마틱 인물 실사 / Cinematic Character Realism

인물의 실제 조형·표정·피부와 옷 재질, 공간 조명이 하나의 사실적 인상을 만든다.

## 관찰 포인트

Resident Evil Requiem과 Hellblade II의 가까운 인물 프레임은 얼굴·눈과 국소 광원의 대비를 보여 준다. 하지만 게임 거리와 같은 뷰가 아니다.

## 최근 게임 비교

### [Resident Evil Requiem](../game-references/resident-evil-requiem.md)

<a href="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3764200/08af4e9398b8e45152bfbedce3bc24d22e2c0990/ss_08af4e9398b8e45152bfbedce3bc24d22e2c0990.1920x1080.jpg?t=1798076642"><img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3764200/08af4e9398b8e45152bfbedce3bc24d22e2c0990/ss_08af4e9398b8e45152bfbedce3bc24d22e2c0990.600x338.jpg?t=1798076642" alt="얼굴 근접의 낮은 조명과 피부/헤어의 세부. 영화적 인물 화면으로 분류." width="420"></a>

얼굴 근접의 낮은 조명과 피부/헤어의 세부. 영화적 인물 화면으로 분류. · [공식 자료 출처](https://store.steampowered.com/app/3764200/)

### [Senua’s Saga: Hellblade II](../game-references/hellblade-ii.md)

<a href="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2461850/ss_067bf57d04ccc1322184d6a33fd5284e2252a6b9.1920x1080.jpg?t=1780854772"><img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2461850/ss_067bf57d04ccc1322184d6a33fd5284e2252a6b9.600x338.jpg?t=1780854772" alt="눈과 피부의 영화적 근접, 청록/적색 조명 대비. 게임 카메라 거리가 아님." width="420"></a>

눈과 피부의 영화적 근접, 청록/적색 조명 대비. 게임 카메라 거리가 아님. · [공식 자료 출처](https://store.steampowered.com/app/2461850/)

### [Indiana Jones and the Great Circle](../game-references/indiana-jones.md)

<a href="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2677660/ss_8221cf729bc6491919a8532679be64f1c67dcdaf.1920x1080.jpg?t=1778168392"><img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2677660/ss_8221cf729bc6491919a8532679be64f1c67dcdaf.600x338.jpg?t=1778168392" alt="따뜻한 실내와 인물의 피부·모자·옷 재질이 드러나는 근접 컷." width="420"></a>

따뜻한 실내와 인물의 피부·모자·옷 재질이 드러나는 근접 컷. · [공식 자료 출처](https://store.steampowered.com/app/2677660/)

### [inZOI](../game-references/inzoi.md)

<a href="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2456740/654a0eb86c9d38620c5a5992bc2a58a4b4b894f8/ss_654a0eb86c9d38620c5a5992bc2a58a4b4b894f8.1920x1080.jpg?t=1796200258"><img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2456740/654a0eb86c9d38620c5a5992bc2a58a4b4b894f8/ss_654a0eb86c9d38620c5a5992bc2a58a4b4b894f8.600x338.jpg?t=1796200258" alt="나무 식탁에 모인 가족과 디테일한 가구, 따뜻한 실내 조명이 생활 공간을 만든다." width="420"></a>

나무 식탁에 모인 가족과 디테일한 가구, 따뜻한 실내 조명이 생활 공간을 만든다. · [공식 자료 출처](https://store.steampowered.com/app/2456740/)

## 에이전트 지시 예시

> 사진 투영보다 머리뼈/코/턱/눈 주변의 실제 geometry와 비율 먼저. 스킨 재질, roughness, 머리카락, 옷 주름의 계층을 분리. 얼굴 표정과 키포즈, 근거리/중거리 LOD를 요구한다. SSS는 지원되는 렌더러에서 선택 사항.

## 합격 조건

1) 회색 clay 정면/측면/후면 2) 같은 광원 아래 재질/표정 3) 실제 게임 거리에서 식별 가능 4) 움직일 때 표정 리그/머리카락 깨짐 확인.

## 흔한 실패

정면 사진을 텍스처로 붙여 입체 얼굴인 척, 샤프닝/블룸으로 피부 디테일 대신, 컷신 캡처를 실제 플레이로 주장.

> 위 게임의 내부 기술을 확인한 것이 아니라 공식 공개 시각 자료에서 읽을 수 있는 특징을 일반적인 구현 요구로 바꾼 예시다. 원본 이미지의 저작권은 각 권리자에게 있다.
