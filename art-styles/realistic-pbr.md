# 사실적 PBR / Realistic 3D

ID: `art-realistic-pbr` · Atlas B1 · [전체 비교표](../assets/visual-atlas/README.md)

![사실적 PBR / Realistic 3D 포함 스타일 비교 이미지](../assets/visual-atlas/styles-b.png)

위의 여섯 장면 중 **B1** (위 왼쪽)을 본다. AI 생성 시각 시안이며 실제 출시 게임이나 런타임 스크린샷이 아니다.

## 보이는 핵심 특징
설득력 있는 실제 크기·재질·거칠기·광원의 일관성과 자연스러운 그림자.

## 요청할 내용
참고 사진의 실루엣과 구조를 3D로 모델링하고 알베도·노멀·roughness·metallic을 목적에 맞게 분리. 물리적 크기와 노출, 색 공간, 텍스처와 LOD 예산 지정.

## 피해야 할 결과
정면 사진만 박아 붙인 면, 모든 물체가 젖거나 반짝임, 패스와 오브젝트 경계가 뭉개지는 후처리.

## 에이전트에게 전달할 프롬프트
> 기존 프로젝트의 장르·입력과 목표 플랫폼은 유지하고 사실적 PBR / Realistic 3D 방식의 그래픽을 제작해라. 참고 사진의 실루엣과 구조를 3D로 모델링하고 알베도·노멀·roughness·metallic을 목적에 맞게 분리. 물리적 크기와 노출, 색 공간, 텍스처와 LOD 예산 지정. 단, 정면 사진만 박아 붙인 면, 모든 물체가 젖거나 반짝임, 패스와 오브젝트 경계가 뭉개지는 후처리. 같은 결과는 피하고, 구현 뒤 무재질 clay 렌더와 3방향 뷰, 실제 화면의 크기 및 그림자, 재질 반응, 목표 장면의 프레임 성능 측정.

## 합격 검증
무재질 clay 렌더와 3방향 뷰, 실제 화면의 크기 및 그림자, 재질 반응, 목표 장면의 프레임 성능 측정.

기본 스타일은 출발점이다. 실제 프로젝트의 스타일/예산/카메라/엔진 제약을 먼저 확인한다. 하나의 미술 스타일을 특정 장르나 기술로 고정하지 않는다.

## 출처 / Further reading
- [S03 Unity — Video Game Art Styles](../sources/README.md#s03)
- [S12 SproutForge — SHALLOWS: Where the Agents Stall](../sources/README.md#s12)

## 실제 게임 스크린샷 참고 링크
[Gran Turismo 7 — PlayStation](https://www.playstation.com/en-us/games/gran-turismo-7/) — 실사 지향 차량 외관과 재질·환경 반응을 참고. 포토모드와 실제 경기 화면을 분리해 관찰. 원문 사이트에서 실제 게임 화면을 확인하고, 개별 에셋의 재사용 및 재배포 권한은 별도로 판단한다. [출처 S27](../sources/README.md#s27).
