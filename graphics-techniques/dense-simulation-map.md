# 고밀도 전략 지도·도시 / Dense Isometric Simulation

작은 건물·유닛·경로를 읽는 정보 계층과 규모에 맞는 렌더링.

## 관찰 포인트

Anno 117의 광장과 도시 전경, Frostpunk 2의 저채도 눈/열원과 전략 지도. Two Point Museum의 장식적 시설과 색 대비가 다른 방향.

## 최근 게임 비교

### [Anno 117: Pax Romana](../game-references/anno-117-pax-romana.md)

<a href="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3274580/6e939ee9883cee83dace5d690ce94d37d4e85c35/ss_6e939ee9883cee83dace5d690ce94d37d4e85c35.1920x1080.jpg?t=1793873126"><img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3274580/6e939ee9883cee83dace5d690ce94d37d4e85c35/ss_6e939ee9883cee83dace5d690ce94d37d4e85c35.600x338.jpg?t=1793873126" alt="상공에서 읽히는 광장, 건물·도로 밀도, 하단의 관리 UI." width="420"></a>

상공에서 읽히는 광장, 건물·도로 밀도, 하단의 관리 UI. · [공식 자료 출처](https://store.steampowered.com/app/3274580/)

### [Sid Meier's Civilization VII](../game-references/civilization-vii.md)

<a href="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1295660/ss_ad61e86883bed33711a00965170fc4b4ae785774.1920x1080.jpg?t=1792718077"><img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1295660/ss_ad61e86883bed33711a00965170fc4b4ae785774.600x338.jpg?t=1792718077" alt="넓은 지도에서 도시, 산과 물, 소형 구조물을 밀도에 맞춰 구성." width="420"></a>

넓은 지도에서 도시, 산과 물, 소형 구조물을 밀도에 맞춰 구성. · [공식 자료 출처](https://store.steampowered.com/app/1295660/)

### [Two Point Museum](../game-references/two-point-museum.md)

<a href="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2185060/04ea6066192b19166cf7ef0d9c1066cd265890f6/ss_04ea6066192b19166cf7ef0d9c1066cd265890f6.1920x1080.jpg?t=1797527265"><img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2185060/04ea6066192b19166cf7ef0d9c1066cd265890f6/ss_04ea6066192b19166cf7ef0d9c1066cd265890f6.600x338.jpg?t=1797527265" alt="수족관 전시 및 통로, 소형 관람객을 밝게 정리한 배치 화면." width="420"></a>

수족관 전시 및 통로, 소형 관람객을 밝게 정리한 배치 화면. · [공식 자료 출처](https://store.steampowered.com/app/2185060/)

### [Frostpunk 2](../game-references/frostpunk-2.md)

<a href="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1601580/5fcef70d6bc626f4c0cfc74826c3a27125bd1376/ss_5fcef70d6bc626f4c0cfc74826c3a27125bd1376.1920x1080.jpg?t=1797276661"><img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1601580/5fcef70d6bc626f4c0cfc74826c3a27125bd1376/ss_5fcef70d6bc626f4c0cfc74826c3a27125bd1376.600x338.jpg?t=1797276661" alt="백색의 광대한 겨울 환경과 작은 주황/청색 불빛이 대비되는 도시 원경." width="420"></a>

백색의 광대한 겨울 환경과 작은 주황/청색 불빛이 대비되는 도시 원경. · [공식 자료 출처](https://store.steampowered.com/app/1601580/)

### [Planet Coaster 2](../game-references/planet-coaster-2.md)

<a href="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2688950/2db68c93e41c8cd7312b9236010872219e5fefbe/ss_2db68c93e41c8cd7312b9236010872219e5fefbe.1920x1080.jpg?t=1796814336"><img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2688950/2db68c93e41c8cd7312b9236010872219e5fefbe/ss_2db68c93e41c8cd7312b9236010872219e5fefbe.600x338.jpg?t=1796814336" alt="밝은 테마파크 전체, 곡선형 수영장/트랙·구조물과 소형 손님." width="420"></a>

밝은 테마파크 전체, 곡선형 수영장/트랙·구조물과 소형 손님. · [공식 자료 출처](https://store.steampowered.com/app/2688950/)

## 에이전트 지시 예시

> 가장 작은 배치 단위와 건물 피벗, 타일/도로·상호작용 가이드, 줌별 LOD·아이콘·텍스트 밀도. 환경 디테일과 실제 경제/경로 상태 연결, 오브젝트 수가 큰 실제 씬 목표.

## 합격 조건

최소/최대 줌과 선택·배치·취소, 연결/불가 대조, 자원 상태와 화면 정보 일치, 복잡한 도시 프레임과 VRAM 기록.

## 흔한 실패

모든 오브젝트에 같은 세부 텍스처, 지도가 읽히지 않는 후처리, SaaS 표만 만들고 실제 월드 상태 없음.

> 위 게임의 내부 기술을 확인한 것이 아니라 공식 공개 시각 자료에서 읽을 수 있는 특징을 일반적인 구현 요구로 바꾼 예시다. 원본 이미지의 저작권은 각 권리자에게 있다.
