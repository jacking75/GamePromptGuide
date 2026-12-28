# 그림자·접촉 음영 · Shadow/AO

**분류:** renderer / material

## 언제 사용할까?

물체가 공중에 떠 보임, 실내 접촉, 모델의 공간감.

## 구현 방식과 필요한 입력

그림자 지도/PCF와 contact shadow는 직접 조명 가림, AO는 주변 간접광 가려짐 근사(재질 AO 또는 screen-space). 둘을 따로 설정; AO를 base color에 굽고 동적으로 중복하지 않음.

## 에이전트 지시 예시 (복사하여 사용)

> 캐릭터 발·차 바퀴·벽 모서리의 접촉을 가독성 있게 만들되 AO 반경/강도를 제한하라. 주광원 그림자는 cascades와 bias를 조정하고 근거리 contact shadow 사용. 그림자가 발밑에서 분리되지 않도록 비교.

## 노출할 파라미터

shadowBias/normalBias, resolution, cascade splits, AO radius, intensity, temporalWeight.

값은 시작점 예시이며 실제 단위/범위는 엔진·게임 카메라와 장면을 기준으로 합의한다.

## 합격 조건

바닥에서 물체 들어올림→접촉음영 사라짐, 낮은 태양 각도, 카메라 이동에서 Peter-panning/acne/halo 확인.

## 비용/낮은 품질 대안

중간~높음: cascade 수·해상도/광원 수 제한, low blob/베이크 AO+단일 shadow.

## 이런 구현은 피하자

검은 타원만 붙이고 실제 조명인 척, SSAO로 모든 그림자 대체.

## 실전 A/B 요청 및 캡처

[실전 그래픽 개선 프롬프트](visual-boost-prompts.md)에서 짧은 요청, 구체화 및 합격 조건을 확인한다. 같은 장면의 교육용 실제 렌더링 비교:

- [contact OFF/ON 비교](../examples/visual-boost-lab/captures/contact.png)

## 참고 게임·표현 카드

- [시네마틱 인물 실사 / Cinematic Character Realism](../graphics-techniques/cinematic-character-realism.md)
- [광대한 자연 풍경 실사 / Natural Landscape Realism](../graphics-techniques/natural-landscape-realism.md)
- [ASTRO BOT](../game-references/astro-bot.md)
- [Indiana Jones and the Great Circle](../game-references/indiana-jones.md)

게임은 관찰하는 화면 표현을 설명하기 위한 참조다. 출시 게임이 여기 제시한 특정 셰이더를 실제로 사용한다고 주장하지 않는다.

## 관련 공식 구현 문서

- [Three.js · WebGPU post-processing](https://threejs.org/manual/pages/webgpu-postprocessing.html) ([S152](../sources/README.md#s152))
- [Godot stable · Screen-reading shaders](https://docs.godotengine.org/en/stable/tutorials/shaders/screen-reading_shaders.html) ([S159](../sources/README.md#s159))
- [Unity · Fullscreen shader graph URP](https://docs.unity.com/en-us/engine/6000.0/manual/materials-and-shaders/built-in/shaders-in-universalrp/prebuilt-shader-graphs-urp/fullscreen) ([S154](../sources/README.md#s154))
- [Unreal Engine · Post Process Materials](https://dev.epicgames.com/documentation/unreal-engine/post-process-materials-in-unreal-engine) ([S164](../sources/README.md#s164))
- [Microsoft Learn · PIX timing captures](https://learn.microsoft.com/en-us/windows/pix/timing-captures/timing-captures-overview) ([S168](../sources/README.md#s168))

[엔진별 구현 선택](engine-mapping.md) · [성능·검수](qa-and-performance.md) · [장르별 레시피](request-recipes.md) · [요청 템플릿](../templates/shader-brief.md)
