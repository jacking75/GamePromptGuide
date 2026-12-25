# 셰이더/그래픽 구현 요청 템플릿 (AI 코딩 에이전트)

아래를 요청에 맞게 채운다. 사용자가 셰이더명을 모르면 효과와 비교 사진만 명시해도 된다. 에이전트가 가능한 기본 재질, 렌더러 기능과 커스텀 셰이더의 비용을 판단한다.

~~~text
[목표와 범위]
- 게임/장르/카메라:
- 실제 플레이 화면에서 의도한 시각 효과:
- 적용 대상과 적용하지 않을 대상(UI, 캐릭터, 배경 등):
- 참고 게임/이미지 및 관찰된 요소 (원작 자산 복제 금지):
- 현재 문제: 어떤 화면이 어떻게 좋지 않은가?

[환경 확인]
- 현재 엔진·버전·렌더러·shader language/backend:
- PC/웹/콘솔/모바일, 목표 GPU 및 최소 GPU:
- 출력/내부 렌더 해상도, 목표 fps/프레임타임:
- 기존 material/asset/pipeline/리소스 계약, 변경 금지 범위:
- 기존 기능 검토: built-in material/renderer/pass로 해결하면 우선 사용.

[구현]
- 필요한 shader 종류 및 단계 (재질, vertex, post, compute/renderer):
- 기준 조형/텍스처·법선·UV 및 광원:
- 입력(텍스처 채널·색 공간·좌표계·depth/normal/velocity 등):
- output/alpha blend/depth write/cull/queue, 그림자와 depth pass 동기화:
- 조절 파라미터: 이름, 단위·기본값·범위, UI/설정/인스턴스 노출:
- 필요 시 시간/이벤트 데이터 및 실제 게임 상태의 책임 분리:
- Low/Medium/High 옵션 및 unsupported backend fallback:
- 최적화: 샘플/steps/pass/overdraw/variant/LOD, shader warmup:

[검수]
- baseline vs effect-on/off: 같은 카메라·조명·해상도·seed
- 정면/측면/근거리/원거리, 카메라 이동 및 값 0/기본/최대:
- UI 대비·필수 정보·접근성 보존:
- 실제 렌더러에서 컴파일·draw/dispatch·스크린샷·효과 상태 확인:
- 실제 GPU 시간/메모리와 전체 프레임 p95/p99, 측정 불가 시 미검증 표시:
- 변경 사항/한계/실행·재현 명령/스크린샷 경로 보고:
~~~

## 복붙 가능한 짧은 요청

> 너는 게임 그래픽 엔지니어다. 먼저 GamePromptGuide의 shader 카드에서 내가 원하는 표현과 장르에 맞는 내용을 찾아라. 현재 엔진·렌더러와 기본 재질을 읽고, 단순한 재질로 구현할 수 있는 것은 커스텀 셰이더를 만들지 마라. 필요한 효과만 별도 재질/패스로 설계하고, 입력/파라미터/색 공간 및 그림자·depth·blend 계약과 low-quality fallback을 명시하라. 조형과 텍스처는 셰이더로 대체하지 말고, 실제 게임에서 같은 카메라로 on/off 비교, 이동 중 가독성·입력·GPU 비용을 검증하라. 단순 컴파일이나 사진 같은 mockup만으로 성공으로 보고하지 마라.

[셰이더 선택표](../shaders/README.md) · [성능 및 검수](../shaders/qa-and-performance.md) · [엔진별 구현법](../shaders/engine-mapping.md)
