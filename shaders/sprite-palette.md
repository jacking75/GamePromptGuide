# 2D 스프라이트 · 팔레트/노멀/마스크

**분류:** material

## 언제 사용할까?

2D 캐릭터, 팀 색, 표정/피격, 2D 조명.

## 구현 방식과 필요한 입력

팔레트 인덱스 또는 전용 색 마스크, nearest 샘플링, alpha/premultiplied 지정; 2D Lit+normal atlas 또는 unlit. 색을 RGB 임계값으로 억지 감지하지 않기.

## 에이전트 지시 예시 (복사하여 사용)

> 팀 색과 장비 색은 팔레트/마스크로 교체하고 얼굴·눈·테두리 색은 보존하라. 2D 광원이 필요한 장면만 normal map을 사용하고 같은 애니메이션·atlas 재사용.

## 노출할 파라미터

paletteTexture, teamTint, maskTexture, alphaMode, normalStrength.

값은 시작점 예시이며 실제 단위/범위는 엔진·게임 카메라와 장면을 기준으로 합의한다.

## 합격 조건

투명 테두리·서로 다른 팀색·밝은/어두운 배경, 프레임 이동에서 픽셀 유실 확인.

## 비용/낮은 품질 대안

낮음: batch 유지, sprite atlas, 재질 인스턴스/색 파라미터 공유.

## 이런 구현은 피하자

sprite 이미지 전체에 무조건 단색 tint, 투명 가장자리 검은 띠.

## 참고 게임·표현 카드

- [픽셀 아트 / Pixel Art](../art-styles/pixel-art.md)
- [손그림 2D / Hand-drawn 2D](../art-styles/hand-drawn-2d.md)
- [Hades II](../game-references/hades-ii.md)
- [Absolum](../game-references/absolum.md)

게임은 관찰하는 화면 표현을 설명하기 위한 참조다. 출시 게임이 여기 제시한 특정 셰이더를 실제로 사용한다고 주장하지 않는다.

## 관련 공식 구현 문서

- [Godot stable · CanvasItem shaders](https://docs.godotengine.org/en/stable/tutorials/shaders/shader_reference/canvas_item_shader.html) ([S160](../sources/README.md#s160))
- [Unity 6 · URP Sprite Custom Lit](https://docs.unity3d.com/kr/6000.0/Manual/urp/prebuilt-shader-graphs-urp-sprite-custom-lit.html) ([S156](../sources/README.md#s156))
- [Three.js · materials](https://threejs.org/manual/pages/materials.html) ([S147](../sources/README.md#s147))
- [Three.js · Color Management](https://threejs.org/manual/pages/color-management.html) ([S149](../sources/README.md#s149))

[엔진별 구현 선택](engine-mapping.md) · [성능·검수](qa-and-performance.md) · [장르별 레시피](request-recipes.md) · [요청 템플릿](../templates/shader-brief.md)
