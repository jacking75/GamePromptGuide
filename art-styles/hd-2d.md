# HD-2D / Pixel sprites in 3D

ID: `art-hd-2d` · Atlas A3 · [전체 비교표](../assets/visual-atlas/README.md)

![HD-2D / Pixel sprites in 3D 포함 스타일 비교 이미지](../assets/visual-atlas/styles-a.png)

위의 여섯 장면 중 **A3** (위 오른쪽)을 본다. AI 생성 시각 시안이며 실제 출시 게임이나 런타임 스크린샷이 아니다.

## 보이는 핵심 특징
픽셀 스프라이트와 3D 공간·입체광원·원근이 함께 존재하는 모습.

## 요청할 내용
픽셀 캐릭터의 규칙을 보존하고 주변 구조물은 입체 모델과 제한된 재질. 캐릭터 빌보드 방향과 바닥 접지, 그림자 기준, 깊이 효과를 환경에 맞춰 결정.

## 피해야 할 결과
저해상도 필터를 3D 전체에 적용하거나 강한 DOF가 캐릭터와 UI를 가리는 상태.

## 에이전트에게 전달할 프롬프트
> 기존 프로젝트의 장르·입력과 목표 플랫폼은 유지하고 HD-2D / Pixel sprites in 3D 방식의 그래픽을 제작해라. 픽셀 캐릭터의 규칙을 보존하고 주변 구조물은 입체 모델과 제한된 재질. 캐릭터 빌보드 방향과 바닥 접지, 그림자 기준, 깊이 효과를 환경에 맞춰 결정. 단, 저해상도 필터를 3D 전체에 적용하거나 강한 DOF가 캐릭터와 UI를 가리는 상태. 같은 결과는 피하고, 구현 뒤 전경과 후경 가림, 캐릭터 방향 전환, 조명 속 픽셀 선명도 및 발 그림자, 동일 카메라에서 비교.

## 합격 검증
전경과 후경 가림, 캐릭터 방향 전환, 조명 속 픽셀 선명도 및 발 그림자, 동일 카메라에서 비교.

기본 스타일은 출발점이다. 실제 프로젝트의 스타일/예산/카메라/엔진 제약을 먼저 확인한다. 하나의 미술 스타일을 특정 장르나 기술로 고정하지 않는다.

## 출처 / Further reading
- [S03 Unity — Video Game Art Styles](../sources/README.md#s03)
- [S04 Unity — 2D game art style reference](../sources/README.md#s04)

## 실제 게임 스크린샷 참고 링크
[OCTOPATH TRAVELER II — Square Enix](https://www.square-enix-games.com/en_US/news/octopath-traveler-ii) — 공식 화면에서 픽셀 캐릭터와 입체 환경, 조명과 원근 관계를 참고. 원문 사이트에서 실제 게임 화면을 확인하고, 개별 에셋의 재사용 및 재배포 권한은 별도로 판단한다. [출처 S23](../sources/README.md#s23).
