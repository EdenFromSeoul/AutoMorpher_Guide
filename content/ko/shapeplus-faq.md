---
title: "ShapePlus Q&A"
slug: "shapeplus-faq"
category: "기능 설명"
description: "ShapePlus 설치와 적용 확인, 대상 Mesh 오류, 보정 저장 위치에 관한 자주 묻는 질문입니다."
order: 63
version: "3.7.5"
parent: "shapeplus"
headerNote: "EDEN - ShapePlus 1.1.0 기준"
---

## ShapePlus가 포함된 의상을 쓰려면 Kisetter도 필요한가요?

ShapePlus를 사용하는 데는 きせった (Kisetter)가 필요하지 않습니다. 무료로 배포되는 <strong>EDEN - ShapePlus</strong>를 설치하면 사용할 수 있습니다. 설치와 준비물은 <a href="../shapeplus-usage/">ShapePlus 사용법</a>을 확인하세요.

의상 패키지에 포함되어 있지 않다면 <a href="https://booth.pm/ja/items/7721082">BOOTH의 Kisetter 상품 페이지</a>의 상품 옵션 목록 맨 아래에서 받을 수 있습니다.

## 적용되었는지 어떻게 확인하나요?

의상을 할당하여 형체가 맞게 적용되어있는지 확인합니다.

ShapePlus가 적용되는 영역을 확인하기 위해서는 Scene 뷰의 <strong>Gizmos</strong>를 켜고 ShapePlus가 붙은 의상 오브젝트나 그 부모를 선택합니다. ShapePlus가 적용되는 영역이 <strong>녹색 그물</strong>이 표시됩니다.

<a href="../shapeplus-usage/#shape-plus-적용-확인하기">ShapePlus 적용 확인하기 →</a>

## 대상 Mesh를 찾을 수 없습니다.

저장 당시와 몸 오브젝트의 위치나 이름이 달라져 자동 연결이 끊겼을 수 있습니다.

Hierarchy에서 의상과 같은 아바타 아래에 있는 원래 몸 Mesh를 찾아 Inspector의 <strong>대상 Mesh</strong> 칸에 끌어 넣으세요.

## 정점 수가 일치하지 않습니다.

잘못된 Mesh를 연결했거나, BlendShape를 만들 때 사용한 Mesh와 현재 아바타의 Mesh가 맞지 않을 때 표시되는 메시지입니다. 아바타 버전이 다르거나 몸 Mesh를 수정한 경우에도 발생할 수 있습니다. 이 경우에는 <strong>의상에 ShapePlus를 추가한 제작자에게 문의</strong>해 주세요.

## 저장된 BlendShape가 없습니다.

현재 ShapePlus 컴포넌트에 저장된 보정이 없습니다.

데이터가 망가졌거나, 저장 시 잘 못 저장된 것일 수 있습니다.

이 경우에는 <strong>의상에 ShapePlus를 추가한 제작자에게 문의</strong>해 주세요.

## SMR에만 BlendShape를 저장할 수 있나요?

ShapePlus Studio에서 의상의 Root에 저장하거나, <strong>의상 Root</strong>로 <strong>GameObject</strong>를 할당하여 ShapePlus를 추가할 수 있습니다.

<a href="../shapeplus-studio/">ShapePlus Studio의 저장 방법 →</a>

## Shrink와 Delete를 동시에 사용할 순 없나요?

가능합니다.

<strong>Shrink</strong>를 적용할 영역과 <strong>Delete</strong>를 적용할 영역을 ShapePlus로 각각 저장하면, 일부 영역의 면을 숨기면서 동시에 다른 영역에는 <strong>BlendShape</strong>를 적용할 수 있습니다.

## ShapePlus는 어떤 Unity 환경에서 사용할 수 있나요?

ShapePlus는 <strong>Modular Avatar 1.16.1 이상</strong>이 설치된 Unity 프로젝트에서 사용할 수 있습니다.

## ShapePlus는 어떻게 사용하나요?

기존 의상을 추가하던 것 처럼, Unity의 <strong>Hierarchy</strong>에서 ShapePlus가 추가된 의상을 아바타 아래에 배치하면 자동으로 대상 Mesh를 찾아서 적용됩니다.

- <strong>NDMF 방식으로 적용되기에, 기존 Mesh는 파괴/변형 하지않고 BlendShape를 추가해줍니다.</strong>
- Unity Editor 모드에서는 Mesh를 수정하지 않고, Scene에 적용된 모습으로 표시해줍니다.
- Play Mode로 실행하거나 VRChat 업로드용 아바타를 빌드할 때는 대상 Mesh에 적용됩니다.

각 기능에 대한 설명은 <a href="../shapeplus-usage/">ShapePlus 사용법</a>을 참고해 주세요.

## ShapePlus에 BlendShape를 어떻게 추가하나요?

きせった (Kisetter)의 <strong>ShapePlus Studio</strong>를 통해 의상에 ShapePlus를 생성하고, 만든 BlendShape를 저장할 수 있습니다. 자세한 사용법은 아래 가이드를 참고해 주세요.

<a href="../shapeplus-studio/">ShapePlus Studio에서 보정 만들기 →</a>

## 만들어진 ShapePlus를 어떻게 공유하나요?

많은 제작자분들의 창작 활동을 위해 EDEN - ShapePlus는 무료로 배포합니다. 의상 제작자는 EDEN - ShapePlus를 <strong>의상 패키지에 포함해 배포</strong>할 수 있습니다. 함께 제공된 파일은 의상과 함께 Unity 프로젝트에 가져오면 됩니다.

별도로 설치해야 한다면 <a href="https://booth.pm/ja/items/7721082">BOOTH의 Kisetter 상품 페이지</a>의 상품 옵션 목록 맨 아래에서 <strong>EDEN Shape Plus</strong>를 무료로 다운로드할 수 있습니다.
