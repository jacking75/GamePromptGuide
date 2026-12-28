# Shader Skills · 코딩 에이전트용 GLSL 레퍼런스

**외부 프로젝트:** [gokayfem/shader-skills](https://github.com/gokayfem/shader-skills)
**검토 기준:** [6b5b79a](https://github.com/gokayfem/shader-skills/tree/6b5b79a60355a65126fede68501b22306bfc43be), 2026-12-28.
**대상:** Shadertoy/WebGL2/GLSL ES 3.00. 프로젝트 README는 25개 모듈의 275개 GLSL 함수명, 43개 interactive studies와 2개 WebGPU 월드를 소개한다. 이는 해당 저장소의 설명이지 GamePromptGuide가 전부 재검증한 수치가 아니다.

## 왜 함께 사용할까?
GamePromptGuide가 *무슨 시각 효과를 어떤 조건으로 요청할지* 찾는 인덱스이면, shader-skills는 *GLSL을 구체적으로 만들고 독립 프리뷰에서 검증할 때* 참고할 수 있다. SDF, noise, raymarching, BRDF, 색 공간, 대기·물 효과 등의 이미 작성된 함수와 예제, 의존성 번들링, 검사를 제공한다. HTML 단독 시각 실험이나 WebGL2 프로토타입에 특히 유용하다. Unity HLSL/ShaderLab, Unreal Material/HLSL, native Direct3D12, production renderer의 pass 순서와 frame pacing에 그대로 적용하지는 않는다.

## 시작과 검색 (공식 문서의 명령 예시)
- [설치 설명](https://github.com/gokayfem/shader-skills#install) · [스킬 정의](https://github.com/gokayfem/shader-skills/blob/6b5b79a60355a65126fede68501b22306bfc43be/skills/shader-art-coding/SKILL.md)
- [GLSL 함수 인덱스](https://github.com/gokayfem/shader-skills/blob/6b5b79a60355a65126fede68501b22306bfc43be/skills/shader-art-coding/references/library-index.md)
- [예제 선택 가이드](https://github.com/gokayfem/shader-skills/blob/6b5b79a60355a65126fede68501b22306bfc43be/skills/shader-art-coding/references/example-selection.md)
- [프레임 예산·측정](https://github.com/gokayfem/shader-skills/blob/6b5b79a60355a65126fede68501b22306bfc43be/skills/shader-art-coding/references/frame-budgets.md)
- [공식 프롬프트 모음](https://github.com/gokayfem/shader-skills#prompt-library) · [갤러리/실습](https://github.com/gokayfem/shader-skills#shader-gallery) · [오프라인 뷰어](https://github.com/gokayfem/shader-skills/blob/6b5b79a60355a65126fede68501b22306bfc43be/gallery/studies.html) · [WebGPU 월드](https://github.com/gokayfem/shader-skills/tree/6b5b79a60355a65126fede68501b22306bfc43be/worlds)

설치가 필요한 경우 사용자/프로젝트 정책을 확인한 다음 공식 방법을 선택하고 현재 권한과 버전을 확인한다. 아래는 설치 권한을 부여하는 지시가 아니라 사용법의 참고 예시이다.

```bash
# upstream README의 Codex/Claude Code/Cursor 등 스킬 설치 예시
npx skills add gokayfem/shader-skills

# 직접 clone한 해당 외부 repository에서 사용
python3 skills/shader-art-coding/scripts/glsl_tools.py search petal leaf
python3 skills/shader-art-coding/scripts/glsl_tools.py bundle skills/shader-art-coding/templates/raymarch-sdf.glsl -o /tmp/shader-example.glsl
python3 skills/shader-art-coding/scripts/glsl_tools.py check /tmp/shader-example.glsl --standalone
python3 skills/shader-art-coding/scripts/build_viewer.py /tmp/shader-preview.html --shader /tmp/shader-example.glsl
```

`check --variants`는 annotation에 따른 변형 검사, `--require-compiler`는 glslangValidator 누락을 실패로 처리한다. 번들·검사·프리뷰는 실제 프로젝트에서 필요한 vertex/fragment/compute 연동이나 GPU 성능을 자동으로 증명하지 않는다.

## 에이전트 요청 예시

> [GamePromptGuide 시각 프롬프트](visual-boost-prompts.md)에 따라 볼류메트릭 또는 표면 요철을 선택하라. 프로젝트가 실제 GLSL ES/WebGL2이면 gokayfem/shader-skills의 관련 함수와 예제만 검색하라. 라이선스와 출처를 확인하고 필요한 함수만 도입하여 한 파일로 번들해 컴파일하고, 중간 디버그 뷰, 효과 off/on, 카메라 움직임 및 성능을 검수하라. WebGPU/HLSL 등 다른 플랫폼에서는 요구되는 포트, 버퍼, 렌더 순서와 지원 기능을 분명히 하고 GLSL 원문을 복붙하지 말고 기존 엔진의 셰이더를 우선 사용하라.

## 시각 예시 (외부 프로젝트 공식 갤러리)
| 재질/빛 | 풍경/대기 |
|---|---|
| [![Patinated brass](https://github.com/gokayfem/shader-skills/releases/download/showcase-previews-v1/example-patinated-brass.webp)](https://github.com/gokayfem/shader-skills/blob/6b5b79a60355a65126fede68501b22306bfc43be/skills/shader-art-coding/showcases/examples/example-patinated-brass/after.glsl) | [![Cloudline forest](https://github.com/gokayfem/shader-skills/releases/download/showcase-previews-v1/example-cloudline-forest.webp)](https://github.com/gokayfem/shader-skills/blob/6b5b79a60355a65126fede68501b22306bfc43be/skills/shader-art-coding/showcases/examples/example-cloudline-forest/after.glsl) |

위 그림은 upstream README가 직접 연결하는 공식 미리보기로 링크만 제공한다. GamePromptGuide의 비교 렌더나 동일 게임 엔진에서의 검증 자료가 아니다.

**라이선스:** upstream [LICENSE](https://github.com/gokayfem/shader-skills/blob/6b5b79a60355a65126fede68501b22306bfc43be/LICENSE)는 MIT. 세부 자료의 [CREDITS](https://github.com/gokayfem/shader-skills/blob/6b5b79a60355a65126fede68501b22306bfc43be/CREDITS.md) 및 개별 라이선스는 별도로 확인해야 한다. 이 저장소에는 외부 shader-skills 코드를 복제하거나 설치하지 않았고 비교 캡처는 독자 작성 예제이다.
