# 셀 셰이딩 · Toon / Cel

**분류:** material

## 언제 사용할까?

일본 애니메이션풍 3D, 캐릭터, 카툰, 명암 단계 제어.

## 구현 방식과 필요한 입력

N·L 기반 ramp(2~4단계 예), threshold/soft edge, shadow tint, 선택적 하이라이트와 rim. 얼굴에는 얼굴용 shadow mask/normal 조정; 노출·톤매핑과 조화.

## 에이전트 지시 예시 (복사하여 사용)

> 애니풍 캐릭터에 명부/중간/암부 3단계 색을 지정하고 그림자색은 짙은 보라색 계열로 유지하라. 얼굴은 별도 그림자 마스크, 눈·머리 하이라이트는 형태를 유지하며 배경은 부드럽게. 캐릭터용 외곽선을 선택적으로 추가하라.

## 노출할 파라미터

bands 2~4, rampTexture, threshold, softness, shadowTint, rimAmount.

값은 시작점 예시이며 실제 단위/범위는 엔진·게임 카메라와 장면을 기준으로 합의한다.

## 합격 조건

캐릭터를 회전하고 광원을 옮겼을 때 경계 안정성, 얼굴 검은 덩어리·계단 깜빡임, 배경 대비 확인.

## 비용/낮은 품질 대안

낮음~중간: ramp lookup, 한정된 추가 광원, 외곽선은 별도 비용.

## 이런 구현은 피하자

PBR roughness만 높여 애니라고 주장, 검은 선과 높은 채도만 적용, 얼굴에 부적합한 실사 법선.

## 원리 비교 이미지

[Shader Study Lab의 S06 패널](../examples/shader-lab/README.md) · [실제 GLSL 캡처](../examples/shader-lab/shader-atlas.png). 직접 실행한 수학적 표면의 교육용 근사 예제다. 실제 특정 엔진 구현/게임의 기술을 증명하지 않는다.

## 실전 A/B 요청 및 캡처

[실전 그래픽 개선 프롬프트](visual-boost-prompts.md)에서 짧은 요청, 구체화 및 합격 조건을 확인한다. 같은 장면의 교육용 실제 렌더링 비교:

- [rim OFF/ON 비교](../examples/visual-boost-lab/captures/rim.png)

## 참고 게임·표현 카드

- [애니메이션 셀 셰이딩 / Anime Toon 3D](../art-styles/anime-cel-shaded.md)
- [애니풍 3D 캐릭터·포즈 / Toon 3D Motion](../graphics-techniques/anime-3d-motion.md)
- [Monster Hunter Stories 3: Twisted Reflection](../game-references/monster-hunter-stories-3.md)
- [MARVEL Tōkon: Fighting Souls](../game-references/marvel-tokon.md)

게임은 관찰하는 화면 표현을 설명하기 위한 참조다. 출시 게임이 여기 제시한 특정 셰이더를 실제로 사용한다고 주장하지 않는다.

## 관련 공식 구현 문서

- [Three.js · ShaderMaterial](https://threejs.org/docs/pages/ShaderMaterial.html) ([S150](../sources/README.md#s150))
- [Three.js · WebGPURenderer](https://threejs.org/manual/pages/webgpurenderer) ([S151](../sources/README.md#s151))
- [Godot stable · Introduction to shaders](https://docs.godotengine.org/en/stable/tutorials/shaders/introduction_to_shaders.html) ([S158](../sources/README.md#s158))
- [Godot stable · VisualShaders](https://docs.godotengine.org/en/stable/tutorials/shaders/visual_shaders.html) ([S161](../sources/README.md#s161))
- [Unity 6.0 · URP Lit shader graph](https://docs.unity3d.com/6000.0/Documentation/Manual/urp/prebuilt-shader-graphs-urp-lit.html) ([S153](../sources/README.md#s153))
- [Unreal Engine · Shading Models](https://dev.epicgames.com/documentation/unreal-engine/shading-models-in-unreal-engine) ([S162](../sources/README.md#s162))
- [Unreal Engine · Material Instances](https://dev.epicgames.com/documentation/unreal-engine/instanced-materials-in-unreal-engine) ([S163](../sources/README.md#s163))

[엔진별 구현 선택](engine-mapping.md) · [성능·검수](qa-and-performance.md) · [장르별 레시피](request-recipes.md) · [요청 템플릿](../templates/shader-brief.md)
