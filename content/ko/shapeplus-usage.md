---
title: "ShapePlus 사용법"
slug: "shapeplus-usage"
category: "기능 설명"
description: "ShapePlus가 포함된 의상을 설치하고 Scene에서 보정 결과와 범위를 확인하는 방법입니다."
order: 62
version: "3.7.5"
parent: "shapeplus"
headerNote: "EDEN - ShapePlus 1.1.0 기준"
---

## 사용 전에 준비할 것

<span id="unity-환경-설정" class="doc-anchor-alias" data-anchor-target="1-unity-환경-설정" aria-hidden="true"></span>

### 1. Unity 환경 설정

ShapePlus는 <strong>Modular Avatar 1.16.1 이상</strong>이 설치된 Unity 2022 프로젝트에서 사용할 수 있습니다.

<span id="shape-plus-설치" class="doc-anchor-alias" data-anchor-target="2-shape-plus-설치" aria-hidden="true"></span>

### 2. Shape Plus 설치

별도로 설치해야 한다면 <a href="https://booth.pm/ja/items/7721082">BOOTH의 Kisetter 상품 페이지</a>의 상품 옵션 목록 맨 아래에서 <strong>EDEN Shape Plus</strong>를 무료로 다운로드할 수 있습니다.

- 설치 경로: Asset/EDEN_LABS/EDEN_ShapePlus

## ShapePlus 적용하기

기존 의상을 추가하던 것 처럼, Unity의 <strong>Hierarchy</strong>에서 ShapePlus가 추가된 의상을 아바타 아래에 배치하면 자동으로 대상 Mesh를 찾아서 적용됩니다.

- <strong>NDMF 방식으로 적용되기에, 기존 Mesh는 파괴/변형 하지않고 BlendShape를 추가해줍니다.</strong>
- Unity Editor 모드에서는 Mesh를 수정하지 않고, Scene에 적용된 모습으로 표시해줍니다.
- Play Mode로 실행하거나 VRChat 업로드용 아바타를 빌드할 때는 대상 Mesh에 적용됩니다.

## Shape Plus 적용 확인하기

<div class="doc-media-grid">
<figure>
  <img src="{{BASE_PATH}}/media/shapeplus/final-guide/application-check.png" alt="Gizmos, Hierarchy에서 선택한 의상, 녹색 그물로 표시된 보정 영역에 번호가 붙은 Unity 화면" width="986" height="493" loading="lazy" />
  <figcaption class="doc-figure-legend">
    <span><strong>1</strong> Gizmos 켜기</span>
    <span><strong>2</strong> Hierarchy에서 의상 선택</span>
    <span><strong>3</strong> 녹색 그물로 보정 영역 확인</span>
  </figcaption>
</figure>
</div>

1. <strong>ShapePlus가 적용된 영역을 확인합니다.</strong>

   Scene 뷰의 <strong>Gizmos</strong>를 켜고 ShapePlus가 붙은 의상 오브젝트나 그 부모를 선택하면,  ShapePlus가 적용되는 영역이 <strong>녹색 그물</strong>이 표시됩니다.

2. <strong>의상 On/Off를 확인합니다.</strong>

   특정 파츠에만 적용되는 ShapePlus는 의상의 Active를 전환해보며, ShapePlus 보정도 함께 전환되는지 확인합니다.

## 컴포넌트 설명

<figure style="margin-inline: 0;">
  <img src="{{BASE_PATH}}/media/shapeplus/final-guide/component-inspector-ko.png" alt="컴포넌트의 언어부터 대상 Mesh까지 번호 1–7이 표시된 ShapePlus Inspector" width="773" height="338" style="max-width: 100%;" loading="lazy" />
</figure>

| <strong>항목</strong> | <strong>할 수 있는 작업</strong> |
| --- | --- |
| <strong><strong>1. 언어</strong></strong> | UI의 표시언어를 고릅니다. |
| <strong><strong>2. 활성화</strong></strong> | ShapePlus를 적용할 지 여부를 설정합니다. |
| <strong><strong>3. 미리보기</strong></strong> | Editor 모드에서 ShapePlus의 보정이 반영된 모습을 보여줄지 여부를 설정합니다. |
| <strong><strong>4. BlendShapes</strong></strong> | ShapePlus에 추가되어있는 BlendShape 목록을 보여줍니다. |
| <strong><strong>5. Shrink / Delete</strong></strong> | 각 BlendShape별 해당 보정의 적용 방식을 설정합니다.<ul><li><strong>Shrink:</strong> BlendShape를 추가해 지정된 형태로 Mesh를 변형합니다.</li><li><strong>Delete:</strong> BlendShape로 지정된 영역의 Mesh를 삭제합니다.</li></ul> |
| <strong><strong>6. [ − ]</strong></strong> | 해당 BlendShape를 제거합니다. |
| <strong><strong>7. 대상 Mesh</strong></strong> | 해당 BlendShape를 적용할 Mesh 입니다.<br />대상이 이동하거나 이름이 바뀌어 연결이 끊겼을 때 같은 Mesh를 다시 지정해주세요. |

### Shrink와 Delete 모드 비교

<div class="doc-media-grid doc-mode-comparison">
<figure class="doc-mode-shrink">
  <figcaption>Shrink</figcaption>
  <img src="{{BASE_PATH}}/media/shapeplus/final-guide/mode-shrink.png" alt="Shrink" width="794" height="227" loading="lazy" />
</figure>
<figure>
  <figcaption>Delete</figcaption>
  <img src="{{BASE_PATH}}/media/shapeplus/final-guide/mode-delete.png" alt="Delete" width="794" height="227" loading="lazy" />
</figure>
</div>

## ShapePlus를 적용할 대상 Mesh 다시 지정하기

ShapePlus의 BlendShapes에서 BlendShape를 반영할 Mesh를 다시 지정할 수 있습니다.

Hierarchy에서 연결할 Mesh 오브젝트를 <strong>대상 Mesh</strong> 칸에 끌어 넣으세요.

- ShapePlus가 대상 Mesh를 자동으로 찾지 못한 경우에도, Hierarchy에서 해당 Mesh 오브젝트를 <strong>대상 Mesh</strong> 칸에 직접 끌어 넣어 연결할 수 있습니다.
- 새 대상을 지정하면 ShapePlus에 저장된 <strong>Mesh 이름과 경로</strong>가 자동으로 갱신됩니다.
- 새 대상의 <strong>정점 수</strong>가 보정을 만들 때 사용한 Mesh와 다르면 BlendShape를 적용할 수 없습니다.
