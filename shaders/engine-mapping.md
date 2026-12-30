# 엔진별 셰이더 구현 지시 방법

셰이더 이름은 목표 표현이지 동일한 구현 API가 아니다. 엔진·버전·렌더러·플랫폼을 확인하고 현재 프로젝트 방식을 우선한다. 같은 프로젝트에서 기존 셰이더 구조를 임의로 새 렌더러로 이식하지 않는다.

## 엔진별 선택

| 실제 프로젝트 | 우선 선택 | 특수한 셰이더 | 후처리/계산 주의 |
|---|---|---|---|
| Three.js + WebGLRenderer | MeshStandardMaterial, MeshPhysicalMaterial, MeshToonMaterial, MeshBasicMaterial, 기존 GLB 재질 | ShaderMaterial/RawShaderMaterial, 필요한 경우 표준 재질의 지원되는 확장. GLSL 및 uniform, world/view/tangent 좌표 명시 | WebGL용 EffectComposer 또는 프로젝트 기존 패스, depth target 필요 시 명시. WebGL2는 일반 compute stage 없음 |
| Three.js + WebGPURenderer | NodeMaterial과 TSL, 기본 PBR 재질 | TSL의 vertex/fragment node composition, WGSL/GLSL backend 확인 | WebGPU compute는 실제 backend 지원 확인. WebGL2 fallback은 기능 동일성을 보장하지 않음. WebGPU 전용 node post chain과 기존 WebGL composer를 혼용하지 않음 |
| Unity URP | URP Lit/Unlit, Shader Graph, sprite용 Lit/Unlit | Vertex/Fragment Context, HLSL Custom Function/Pass, 필요시 Renderer Feature | Fullscreen Shader Graph + Full Screen Pass feature는 버전·injection point·요구 버퍼 확인. ComputeShader 지원 플랫폼 확인. URP에서 HDRP 전용 재질/효과 사용 금지 |
| Unity HDRP | HDRP Lit·지원되는 Clear Coat/SSS/anisotropy 등 | HDRP Shader Graph/Custom Pass | HDRP Volume, 지원 환경 및 실제 타깃 GPU 검증. URP와 셰이더/패스 호환 가정 금지 |
| Godot 4.x | StandardMaterial3D, ORMMaterial3D, CanvasItemMaterial | ShaderMaterial: spatial / canvas_item / particles / sky / fog, 또는 VisualShader | Forward+ / Mobile / Compatibility별 화면/깊이/normal 버퍼와 계산 지원 확인. screen-reading은 이미 그려진 버퍼의 한계가 있음 |
| Unreal Engine | Material Editor, 적합한 Shading Model, Material Instance | Material Function/Custom HLSL, World Position Offset, Niagara/VFX | Post Process Material, Scene Texture, Volume 및 pass 순서. translucency/overdraw, shader permutations, 플랫폼 기능 검증 |
| HeungEngine 등 .NET/C# + D3D12 | 현재 엔진의 PBR/Unlit/Material API, HLSL (C#은 파라미터 및 렌더 제어) | 지원하는 Shader Model/Feature Level, vertex/pixel/compute, DXC, PSO/root signature/descriptor/constant buffer/layout | 렌더 그래프/패스, resource barriers, HDR targets, depth/velocity buffers, GPU timer/PIX. 엔진에 기능이 없으면 사용 API를 만들어야 하며 가짜 스텁 금지 |

위 선택지는 공식 문서에서 확인 가능한 접근법이며, 각 프로젝트에 설치된 실제 버전과 지원 기능을 다시 확인한다. GPU Device/renderer 정보와 실제 backend를 결과 보고서에 포함한다. 기본 재질을 사용해도 셰이더가 사용되는 것이다.

## 실제 에이전트 지시 예시

**Three.js WebGLRenderer**
> 기존 three.js WebGLRenderer 및 Vite 구성은 그대로 두어라. 차량 도장은 MeshPhysicalMaterial의 clearcoat, base color/roughness/normal map 및 환경 반사로 먼저 구현하고, 커스텀 GLSL은 비에 젖은 도로의 mask나 별도 물결에만 허용한다. ShaderMaterial 사용 시 색/톤 매핑, 조명·그림자/안개 지원을 명시하라. 실제 캔버스에서 재질 A/B, 카메라 회전, 저품질 설정을 검수하라.

**Three.js WebGPU**
> WebGPURenderer가 실제 WebGPU backend로 동작하는지 확인하라. 새 특수 재질은 TSL NodeMaterial로 작성하고, 사용하는 입력/출력 노드와 실제 fallback 지원 여부를 명시하라. WebGL2 fallback에서 compute가 동작한다고 주장하지 마라. WebGL용 ShaderMaterial이나 EffectComposer를 무단 혼용하지 마라.

**Unity URP**
> 현재 Unity/URP 패키지 버전을 기록하고 기본 Lit/Shader Graph 기반 재질을 재사용하라. 애니 캐릭터의 램프·Outline을 구현할 때 URP 호환 vertex/fragment pass 및 shadow/depth pass 일치 여부를 검증하라. 전체 화면 효과는 명시한 Full Screen Pass injection point에서 필요한 depth/color만 요청한다.

**Godot 4.x**
> 프로젝트의 Forward+ 또는 Compatibility 렌더러를 확인하고, 3D는 spatial, 2D는 canvas_item을 사용하라. ShaderMaterial 파라미터를 노출하고 화면 읽기 효과는 버퍼 복사 및 투명 객체 한계를 작성하라. 렌더러가 지원하지 않는 SSR/compute/volumetric 효과는 근사 또는 비활성화하고 표시.

**네이티브 C#/.NET + D3D12**
> HLSL을 현재 DXC/Shader Model로 컴파일하고 root signature, SRV/UAV/CBV binding, buffer stride, PSO variant, blend/depth/raster state 계약을 작성하라. 실제 셰이더 라이브 바인딩·draw/dispatch·자원 상태 전이를 검증하고 GPU capture에서 해당 pass와 시간을 보고하라. C# 래퍼만 작성하거나 셰이더 파일만 추가하는 것을 완료로 보지 않는다.

## 참고해야 할 공식 문서

- [Three.js materials](https://threejs.org/manual/pages/materials.html) · [WebGPURenderer](https://threejs.org/manual/pages/webgpurenderer) · [Color Management](https://threejs.org/manual/pages/color-management.html)
- [Unity 6 URP Lit](https://docs.unity3d.com/6000.0/Documentation/Manual/urp/prebuilt-shader-graphs-urp-lit.html) · [Fullscreen](https://docs.unity.com/en-us/engine/6000.0/manual/materials-and-shaders/built-in/shaders-in-universalrp/prebuilt-shader-graphs-urp/fullscreen)
- [Godot shader types](https://docs.godotengine.org/en/stable/tutorials/shaders/introduction_to_shaders.html) · [screen reading](https://docs.godotengine.org/en/stable/tutorials/shaders/screen-reading_shaders.html)
- [Unreal shading models](https://dev.epicgames.com/documentation/unreal-engine/shading-models-in-unreal-engine) · [Material Instances](https://dev.epicgames.com/documentation/unreal-engine/instanced-materials-in-unreal-engine)
- [D3D12 pipelines and shaders](https://learn.microsoft.com/en-us/windows/win32/direct3d12/pipelines-and-shaders-with-directx-12) · [HLSL](https://learn.microsoft.com/windows/win32/direct3dhlsl/dx-graphics-hlsl-pguide)

[셰이더 선택표](README.md) · [요청 템플릿](../templates/shader-brief.md)


## GLSL 도구 및 업스케일링

[shader-skills 외부 도구](shader-skills-reference.md)는 Shadertoy/WebGL2/GLSL ES 3.00을 대상으로 하며 HLSL·ShaderLab 포팅 도구가 아니다. [FSR/DLSS](upscaling-fsr-dlss.md)는 공식 SDK/렌더러/API/하드웨어 지원을 확인하고 기능별로 통합한다.

고급 실시간 광수송·패스 트레이싱을 검토할 경우 [RE ENGINE 사례 및 요청/검수 가이드](realtime-path-tracing.md)를 참고한다. 기존 렌더러와 실제 타깃 지원, 품질 및 프레임 비용을 확인한다.
