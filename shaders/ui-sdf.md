# UI · SDF/MSDF · 마스크와 프로그레스

**분류:** material / postprocess (UI)

## 언제 사용할까?

콘솔형 UI, 텍스트/벡터 아이콘, 원형 게이지, 선택 효과.

## 구현 방식과 필요한 입력

SDF는 거리 필드의 threshold/smoothstep로 선명한 경계, MSDF는 복잡한 글리프 모서리 개선. UI layer/atlas, alpha/premultiply, DPI/resolution. 정보 계층·포커스는 디자인/UX 로직.

## 에이전트 지시 예시 (복사하여 사용)

> 콘솔풍 메뉴와 HUD에서 스케일 변화에도 선명한 텍스트/아이콘을 위해 SDF/MSDF나 엔진의 벡터 텍스트 시스템을 사용하라. 체력/진행도는 실제 값으로 마스크, 선택 상태 포커스 강조, 1080p/4K DPI 검증.

## 노출할 파라미터

distanceRange, edgeSoftness, outlineWidth, progress 0~1, uiScale.

값은 시작점 예시이며 실제 단위/범위는 엔진·게임 카메라와 장면을 기준으로 합의한다.

## 합격 조건

한글·영문·작은 텍스트, 1080p/4K, 0/0.5/1 gauge, 컨트롤러 포커스 및 대비 체크.

## 비용/낮은 품질 대안

낮음: atlas 공유, UI draw batch 유지. 필요 시 일반 텍스트 렌더러 fallback.

## 이런 구현은 피하자

전체 화면 Bloom과 grading을 HUD에 적용, UI 복잡함을 shader로 해결하려 함.

## 참고 게임·표현 카드

- [게임다운 UI/UX와 콘솔 조작](../guides/console-ui-ux.md)
- [그래픽 UI 중심의 세계 표현 / Graphic Interface-led](../graphics-techniques/graphic-interface-as-world.md)
- [Metaphor: ReFantazio](../game-references/metaphor-refantazio.md)
- [Dispatch](../game-references/dispatch.md)

게임은 관찰하는 화면 표현을 설명하기 위한 참조다. 출시 게임이 여기 제시한 특정 셰이더를 실제로 사용한다고 주장하지 않는다.

## 관련 공식 구현 문서

- [Godot stable · CanvasItem shaders](https://docs.godotengine.org/en/stable/tutorials/shaders/shader_reference/canvas_item_shader.html) ([S160](../sources/README.md#s160))
- [Unity 6 · URP Sprite Custom Lit](https://docs.unity3d.com/kr/6000.0/Manual/urp/prebuilt-shader-graphs-urp-sprite-custom-lit.html) ([S156](../sources/README.md#s156))
- [Three.js · materials](https://threejs.org/manual/pages/materials.html) ([S147](../sources/README.md#s147))
- [Three.js · Color Management](https://threejs.org/manual/pages/color-management.html) ([S149](../sources/README.md#s149))

[엔진별 구현 선택](engine-mapping.md) · [성능·검수](qa-and-performance.md) · [장르별 레시피](request-recipes.md) · [요청 템플릿](../templates/shader-brief.md)
