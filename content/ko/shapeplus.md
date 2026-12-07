---
title: "ShapePlus란?"
slug: "shapeplus"
category: "기능 설명"
description: "의상에 맞는 보정과 아바타에 새로운 형태를 추가하는 EDEN - ShapePlus의 기능을 소개합니다."
order: 61
version: "3.7.5"
headerNote: "EDEN - ShapePlus 1.1.0 기준"
---

## ShapePlus는 무엇을 위한 도구인가요?

<strong>EDEN - ShapePlus</strong>는 의상에 붙여서 의상을 입었을 때 피부가 옷 밖으로 나오거나 옷과 몸이 겹치는 부분을 보정할 수 있도록 하는 Unity 도구 입니다.

의상에 ShapePlus를 추가하여, 아바타에 없던 <strong>BlendShape</strong>를 추가하거나, 지정한 면을 숨길 수 있습니다.

## ShapePlus는 왜 필요한가요?

### 1. 의상 전용 BlendShape를 생성할 수 있습니다.

의상을 제작할 때 뚫림을 방지하기 위하여, 아바타에 있는 BlendShape를 활용하여 불필요한 부분을 숨깁니다.

다만, 아바타에 이미 존재하는 BlendShape만 사용할 수 있기에, 의상에 맞는 BlendShape가 없으면 원하는 형태로 보정을 하기 어렵습니다.

이를 위하여 의상에 ShapePlus를 통해 BlendShape 정보를 저장하여, 의상에 맞춘 BlendShape를 아바타에 추가해 뚫림을 방지할 수 있습니다.

<div class="doc-media-grid doc-media-grid-2 doc-media-comparison">
<figure>
  <figcaption><strong>적용 전</strong></figcaption>
  <img src="{{BASE_PATH}}/media/shapeplus/final-guide/outfit-blendshape-before.png" alt="적용 전" width="471" height="390" loading="lazy" />
</figure>
<figure>
  <figcaption><strong>적용 후</strong><span>오른쪽 허벅지에만 수축 적용</span></figcaption>
  <img src="{{BASE_PATH}}/media/shapeplus/final-guide/outfit-blendshape-after.png" alt="적용 후 오른쪽 허벅지에만 수축 적용" width="471" height="390" loading="lazy" />
</figure>
</div>

### 2. Modular Avatar와 연동하여 동작할 수 있습니다.

ShapePlus는 <strong>Modular Avatar와 연동되기에</strong>, 각 의상 파츠에 ShapePlus를 각각 할당하여 의상의 ON/OFF에 맞춰 BlendShape를 적용할 수 있습니다.

그렇기에 의상에 가려지기에 숨겨놨던 부분도 해당 의상을 Off 하면 다시 보이도록 동작할 수 있습니다.

<div class="doc-media-grid doc-media-grid-2 doc-media-comparison">
<figure>
  <figcaption><strong>의상 ON</strong><span>의상에 맞춰 수축된 팔</span></figcaption>
  <img src="{{BASE_PATH}}/media/shapeplus/final-guide/modular-avatar-on.png" alt="의상 ON 의상에 맞춰 수축된 팔" width="471" height="231" loading="lazy" />
</figure>
<figure>
  <figcaption><strong>의상 OFF</strong><span>다시 드러난 팔</span></figcaption>
  <img src="{{BASE_PATH}}/media/shapeplus/final-guide/modular-avatar-off.png" alt="의상 OFF 다시 드러난 팔" width="471" height="231" loading="lazy" />
</figure>
</div>

### 3. BlendShape의 추가뿐만 아니라 특정 부분을 삭제할 수 있습니다.

Shrink를 적용해도 해당 부위가 옷 밖으로 나온다면, ShapePlus를 Delete 모드로 전환하여 해당 면을 삭제해 보이지 않게 할 수도 있습니다.

<div class="doc-media-grid doc-media-grid-2 doc-media-comparison">
<figure>
  <figcaption><strong>Delete 적용 전</strong><span>기본 상태</span></figcaption>
  <img src="{{BASE_PATH}}/media/shapeplus/final-guide/delete-before.png" alt="Delete 적용 전 기본 상태" width="471" height="224" loading="lazy" />
</figure>
<figure>
  <figcaption><strong>Delete 적용 후</strong><span>지정한 면 삭제</span></figcaption>
  <img src="{{BASE_PATH}}/media/shapeplus/final-guide/delete-after.png" alt="Delete 적용 후 지정한 면 삭제" width="471" height="224" loading="lazy" />
</figure>
</div>

### 4. 아바타에 없던 BlendShape를 추가할 수 있습니다.

Shrink BlendShape 외에도, 기존에 존재하지 않던 표정이나 힐에 맞춘 발 모양 등 의상의 형태나 기믹에 맞춰 추가적인 BlendShape를 활용할 수 있습니다.

<div class="doc-media-grid doc-media-grid-2 doc-media-comparison">
<figure>
  <figcaption><strong>적용 전</strong><span>기본 발 모양</span></figcaption>
  <img src="{{BASE_PATH}}/media/shapeplus/final-guide/heel-before.png" alt="적용 전 기본 발 모양" width="471" height="428" loading="lazy" />
</figure>
<figure>
  <figcaption><strong>적용 후</strong><span>ShapePlus를 통해 Heel BlendShape 추가</span></figcaption>
  <img src="{{BASE_PATH}}/media/shapeplus/final-guide/heel-after.png" alt="적용 후 ShapePlus를 통해 Heel BlendShape 추가" width="471" height="428" loading="lazy" />
</figure>
</div>

## ShapePlus는 어떤 Unity 환경에서 사용할 수 있나요?

ShapePlus는 <strong>Modular Avatar 1.16.1 이상</strong>이 설치된 Unity 프로젝트에서 사용할 수 있습니다.

## ShapePlus가 포함된 의상을 쓰려면 きせった (Kisetter)도 필요한가요?

ShapePlus를 사용하는 데는 きせった (Kisetter)가 필요하지 않습니다.

## ShapePlus는 어떻게 사용하나요?

기존 의상을 추가하던 것 처럼,  ShapePlus가 추가된 의상을 아바타 아래에 배치하면 자동으로 적용됩니다.

## ShapePlus에 BlendShape를 어떻게 추가하나요?

きせった (Kisetter)의 <strong>ShapePlus Studio</strong>를 통해 의상에 ShapePlus를 생성하고 저장할 수 있습니다.

<a href="../shapeplus-studio/"><strong>ShapePlus Studio 사용 가이드 →</strong></a>

## 만들어진 ShapePlus를 어떻게 공유하나요?

많은 제작자분들의 창작 활동을 위해 EDEN - ShapePlus는 무료로 배포합니다.

EDEN - ShapePlus를 <strong>의상 패키지에 포함해 배포하거나, </strong> <a href="https://booth.pm/ja/items/7721082">BOOTH의 Kisetter 상품 페이지</a>의 상품 옵션 목록 맨 아래에서 <strong>EDEN Shape Plus</strong>를 무료로 다운로드할 수 있습니다.
