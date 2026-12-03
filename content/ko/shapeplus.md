---
title: "EDEN - ShapePlus 가이드"
slug: "shapeplus"
category: "기능 설명"
description: "의상에 맞는 보정을 저장하고, 아바타의 몸 Mesh에 적용하는 방법을 안내합니다."
order: 61
version: "3.7.5"
---

EDEN - ShapePlus 1.1.0 기준

## ShapePlus는 무엇을 위한 도구인가요?

**EDEN - ShapePlus**는 의상에 붙이는 Unity 컴포넌트입니다.

의상을 입었을 때 피부가 옷 밖으로 나오거나 옷과 몸이 겹치는 부분을 보정합니다.

**Shrink**는 몸 Mesh에 의상 전용 BlendShape를 추가하고, **Delete**는 지정한 면을 숨깁니다.

보정을 제작할 때는 きせった (Kisetter)의 ShapePlus Studio를 사용합니다. 이미 보정이 저장된 의상이라면 의상을 아바타 아래에 두고 ShapePlus 컴포넌트에서 보정을 확인합니다.

[ShapePlus Studio에서 보정 만들기 →](../shapeplus-studio/)

## ShapePlus는 왜 필요한가요?

**MA Shape Changer**는 아바타의 몸 Mesh에 들어 있는 BlendShape를 사용합니다. 아바타에 체형 조절용 BlendShape가 있어도, 특정 의상의 소매나 목선에 맞는 보정은 없을 수 있습니다.

예를 들어 팔을 앞으로 뻗을 때 재킷 소매를 뚫고 피부가 나온다면, 소매 바로 안쪽의 피부만 안으로 이동시키는 보정이 필요합니다. ShapePlus에 이 보정을 저장해 재킷에 붙여 두면, 적용할 때 대상 몸 Mesh에 **재킷 전용 BlendShape**가 추가됩니다.

코트 안쪽처럼 의상을 입는 동안 계속 가려지는 부위가 옷 밖으로 나온다면, ShapePlus로 해당 몸 Mesh의 면을 삭제해 보이지 않게 할 수도 있습니다.

또한, ShapePlus는 **Modular Avatar와 연동되기에**, 재킷을 입었을 때 팔을 가리기 위한 BlendShape도 재킷을 벗을 때는 다시 보이도록 동작할 수 있습니다.

## ShapePlus는 어떻게 사용하나요?

<div class="guide-intro">
  <p>VRChat 아바타에서 이 가이드의 방법으로 보정이 저장된 의상을 사용하려면 <strong>VRChat SDK</strong>와 <strong>Modular Avatar</strong>도 필요합니다.</p>
</div>

평소처럼 Unity의 **Hierarchy**에서 ShapePlus가 추가된 의상을 아바타 아래에 배치합니다. ShapePlus가 대상 몸 Mesh를 자동으로 찾아 저장된 BlendShape를 추가하고, Scene에는 보정이 적용된 아바타가 표시됩니다.

어느 부위가 보정됐는지 확인하려면 **Scene 뷰의 Gizmos**를 켜고 의상을 선택합니다. ShapePlus가 보정하는 몸 Mesh 영역에 **녹색 윤곽선**이 나타납니다.

### 아바타에 BlendShape가 자동으로 추가되지 않아요

의상을 선택하고 Inspector의 **EDEN - ShapePlus → 대상 Mesh**를 확인하세요. **대상 Mesh를 찾을 수 없습니다**가 표시되면, 저장 당시의 몸 오브젝트 이름이나 위치가 달라 자동 연결이 끊겼을 수 있습니다. Hierarchy에서 **의상과 같은 아바타 아래에 있는 원래 몸 Mesh**를 찾아 대상 Mesh 칸에 직접 끌어 넣습니다.

**정점 수가 일치하지 않습니다.**

잘못된 Mesh를 연결했거나, BlendShape를 만들 때 사용한 Mesh와 현재 아바타의 Mesh가 맞지 않을 때 표시되는 메시지입니다. 이 경우에는 ShapePlus를 추가한 제작자에게 문의해 주세요.

대상이 연결됐는데 Scene에 보정이 보이지 않으면 **활성화**와 **미리보기**가 모두 **On**인지 확인하세요.

<figure style="margin-inline: 0;">
  <img src="{{BASE_PATH}}/media/shapeplus/inspector.png" alt="ShapePlus Inspector의 Enable과 Preview, Shrink 보정 모드 및 대상 Body_base Mesh 항목" width="414" height="232" loading="lazy" />
  <figcaption>기존 보정이 있는 의상 파츠의 영문 Inspector입니다. <strong>Enable</strong>은 활성화, <strong>Preview</strong>는 미리보기, <strong>Target Meshes</strong>는 대상 Mesh입니다.</figcaption>
</figure>

## 컴포넌트 설명

### 버튼과 설정

| 항목 | 할 수 있는 작업 |
| --- | --- |
| **언어** | 이 컴포넌트의 표시를 한국어·일본어·영어 중에서 고릅니다. |
| **활성화** | 이 컴포넌트의 보정 전체를 켜거나 끕니다. 아바타 빌드에서도 이 설정을 따릅니다. |
| **미리보기** | 보정이 반영된 편집 모드의 Scene 모습을 켜거나 끕니다. 저장한 데이터를 유지하면서 모습을 비교할 때 사용합니다. |
| **BlendShapes** | 보정 이름별로 모드와 연결된 **대상 Mesh**를 확인합니다. |
| **Shrink / Delete** | 해당 보정의 적용 방식을 변경합니다. Shrink로 적용하려면 저장된 BlendShape 변형 데이터가 필요합니다. |
| **대상 Mesh** | 대상이 이동하거나 이름이 바뀌어 연결이 끊겼을 때 같은 아바타의 원래 Mesh를 다시 지정합니다. |
| **−** | 해당 이름의 보정을 목록에서 제거합니다. 현재 효과만 잠시 빼고 비교하려면 **미리보기**를 끕니다. |

### Shrink와 Delete 모드 차이

<figure style="margin-inline: 0;">
  <img src="{{BASE_PATH}}/media/shapeplus/correction-modes.png" alt="Shrink는 몸 표면을 안쪽으로 이동하고 Delete는 선택한 몸 Mesh 영역의 면을 숨깁니다." width="940" height="442" loading="lazy" />
  <figcaption>피부가 보여야 하는 경계에서는 Shrink부터 시작하고, 의상에 계속 가려지는 영역은 Delete로 정리할 수 있습니다.</figcaption>
</figure>

| 모드 | 어떤 변화가 생기나요? | 사용 예 |
| --- | --- | --- |
| **Shrink** | 저장된 변형을 BlendShape로 적용해 몸 Mesh의 표면을 안쪽으로 이동합니다. | 반소매 끝이나 옆트임처럼 자세에 따라 피부가 보여야 하는 자리 |
| **Delete** | 지정한 몸 Mesh의 면을 가립니다. 해당 의상에서 피부가 보여야 할 부분까지 지정하면 구멍처럼 보일 수 있습니다. | 움직여도 두꺼운 코트 안쪽에 덮이는 몸통 |

### 의상 보정이나 대상 Mesh를 찾지 못했을 때

의상에서 ShapePlus 컴포넌트가 보이지 않으면, **의상 Root**와 보정이 저장된 개별 의상 파츠의 Inspector를 확인합니다. **Mesh별 저장**을 사용했다면 보정이 파츠에 붙어 있습니다.

‘**대상 Mesh를 찾을 수 없습니다**’가 나오면 의상과 몸 Mesh가 Hierarchy에서 같은 아바타 아래에 있는지 확인합니다. 이름이나 위치가 바뀌었다면 Inspector의 **대상 Mesh 필드**에 원래 보정을 만든 몸 Mesh를 다시 지정합니다.

‘**정점 수가 일치하지 않습니다**’가 나오면 보정을 만들 때 사용한 Mesh를 다시 연결합니다. 몸 Mesh를 교체했거나 **정점 순서**가 바뀌었다면 ShapePlus Studio에서 새 Mesh용 보정을 만듭니다. 같은 정점 수의 Mesh라도 정점 순서가 다르면 보정 위치가 달라질 수 있습니다.

| 증상 | 확인할 항목 |
| --- | --- |
| 컴포넌트는 있지만 미리보기를 켤 수 없어요. | 호환되는 NDMF가 설치되어 있고 컴포넌트의 **활성화**가 **On**인지 확인합니다. |
| **저장된 BlendShape가 없습니다**가 보여요. | 비어 있는 컴포넌트입니다. Studio의 **의상에 저장** 또는 **Mesh별 저장**으로 실제 보정을 추가합니다. Mask Filter로 저장했으면 의상의 MA 컴포넌트에서 결과를 확인합니다. |
| Delete를 켜니 소매 끝 피부가 구멍처럼 보여요. | Studio의 **원복 브러시**로 해당 면을 복원하고 저장하거나, 피부가 보여야 할 경계를 Shrink로 다시 보정합니다. |

[보정을 새로 만들거나 다시 편집하기 →](../shapeplus-studio/)

## EDEN - ShapePlus는 어디에서 받나요?

의상 제작자는 EDEN - ShapePlus를 **의상 패키지에 포함해 배포**할 수 있습니다. 함께 제공된 파일은 의상과 함께 Unity 프로젝트에 가져오면 됩니다.

별도로 설치해야 한다면 [BOOTH의 Kisetter 상품 페이지](https://booth.pm/ko/items/7721082) 하단에서 EDEN - ShapePlus를 **무료로 다운로드**할 수 있습니다.
