# 그래픽 스타일 아틀라스 / Visual atlas

같은 산간 호수 마을을 다양한 그림풍으로 표현한 **독자적 AI 생성 게임 화면 콘셉트 비교 시안**이다. 실제 출시 게임의 스크린샷도, 엔진에서 검증한 런타임 캡처도 아니다. 장면의 상대 구도와 주인공을 비슷하게 유지해 시각 요소를 비교한다. 각 스타일 카드에 눈에 보이는 특징·에이전트 요청·하지 말아야 할 것·실행 검증을 연결했다.

## Atlas A: 게임 스타일 기본

![6가지 기본 표현 스타일](styles-a.png)

| 위 왼쪽 A1 | 위 가운데 A2 | 위 오른쪽 A3 |
|---|---|---|
| [픽셀 아트](../../art-styles/pixel-art.md) | [손그림 2D](../../art-styles/hand-drawn-2d.md) | [HD-2D](../../art-styles/hd-2d.md) |
| 아래 왼쪽 A4 | 아래 가운데 A5 | 아래 오른쪽 A6 |
| [로우폴리](../../art-styles/low-poly.md) | [애니메이션 셀 셰이딩](../../art-styles/anime-cel-shaded.md) | [스타일화 페인터리](../../art-styles/stylized-painterly-3d.md) |

## Atlas B: 재질, 복고와 표현 매체

![6가지 추가 표현 스타일](styles-b.png)

| 위 왼쪽 B1 | 위 가운데 B2 | 위 오른쪽 B3 |
|---|---|---|
| [사실적 PBR](../../art-styles/realistic-pbr.md) | [PS1풍 레트로 3D](../../art-styles/psx-retro-3d.md) | [수채화 스토리북](../../art-styles/watercolor-storybook.md) |
| 아래 왼쪽 B4 | 아래 가운데 B5 | 아래 오른쪽 B6 |
| [코믹북](../../art-styles/comic-book.md) | [클레이·스톱모션풍](../../art-styles/clay-stop-motion.md) | [미니멀 벡터](../../art-styles/minimalist-vector.md) |

## 실제 게임 사례도 함께 확인

- [Unity Video Game Art Styles](https://unity.com/blog/game-art-styles-guide) : 여러 미술 스타일의 실제 예시 이미지와 일관성 가이드.
- [Unity 2D game art style reference](https://docs.unity.com/en-us/engine/6000.3/manual/unity2d/2d-game-development/2d-game-art-syle-reference) : 2D 에셋, 픽셀/벡터 방식 및 예시.
- [Game UI Database](https://www.gameuidatabase.com/) / [Interface In Game](https://interfaceingame.com/) : 실제 게임의 HUD, 메뉴 및 장르별 화면. 원 사이트에서 확인한다.

AI 에이전트는 스샷의 실제 형태·빛·카메라·UI 기능을 관찰해 구현 요구로 바꿔야 한다. "A5처럼"만으로 끝내는 대신 적용할 구체적 특징 3가지와 유지/제외할 요소를 지정하고, 구현 후 게임 자체의 화면을 같은 시점에서 캡처해 검증한다.

생성: 2026-12-25, OpenAI 이미지 생성, 새로운 가상 캐릭터·장면. 기존 게임 에셋이나 사용자 개인 영상은 입력하지 않았다. 이 이미지들은 스타일 소통용이며 지오메트리, 셰이더, 플레이 가능성의 증거로 삼지 않는다.
