---
title: "What Is ShapePlus?"
slug: "shapeplus"
category: "Features"
description: "Learn how EDEN - ShapePlus applies outfit-specific corrections and adds new shapes to an avatar."
order: 61
version: "3.7.5"
headerNote: "Based on EDEN - ShapePlus 1.1.0"
---

## What is ShapePlus for?

**EDEN - ShapePlus** is a Unity tool you attach to an outfit to correct areas where skin pokes through the clothing or the clothing intersects the body.

Adding ShapePlus to the outfit lets you add a **BlendShape** the avatar did not have or hide selected faces.

## Why use ShapePlus?

### 1. Create an outfit-specific BlendShape.

When making an outfit, creators use BlendShapes already on the avatar to hide areas that might poke through the clothing.

If the avatar has no BlendShape that suits the outfit, it can be difficult to get the shape you want using the existing BlendShapes.

With ShapePlus, you can store BlendShape data on the outfit and add a BlendShape tailored to it to the avatar to prevent clipping.

<div class="doc-media-grid doc-media-grid-2 doc-media-comparison">
<figure>
  <figcaption><strong>Before</strong></figcaption>
  <img src="{{BASE_PATH}}/media/shapeplus/final-guide/outfit-blendshape-before.png" alt="Before" width="471" height="390" loading="lazy" />
</figure>
<figure>
  <figcaption><strong>After</strong><span>Shrink applied to the avatar’s right thigh only</span></figcaption>
  <img src="{{BASE_PATH}}/media/shapeplus/final-guide/outfit-blendshape-after.png" alt="After Shrink applied to the avatar’s right thigh only" width="471" height="390" loading="lazy" />
</figure>
</div>

### 2. ShapePlus works with Modular Avatar.

Because ShapePlus works with Modular Avatar, you can add it to individual outfit parts and apply BlendShapes as each part is turned on or off.

When you turn off the outfit, the parts of the body that were hidden under it can become visible again.

<div class="doc-media-grid doc-media-grid-2 doc-media-comparison">
<figure>
  <figcaption><strong>Outfit ON</strong><span>Arm shrunk to fit the outfit</span></figcaption>
  <img src="{{BASE_PATH}}/media/shapeplus/final-guide/modular-avatar-on.png" alt="Outfit ON Arm shrunk to fit the outfit" width="471" height="231" loading="lazy" />
</figure>
<figure>
  <figcaption><strong>Outfit OFF</strong><span>Arm visible again</span></figcaption>
  <img src="{{BASE_PATH}}/media/shapeplus/final-guide/modular-avatar-off.png" alt="Outfit OFF Arm visible again" width="471" height="231" loading="lazy" />
</figure>
</div>

### 3. Hide selected areas in addition to adding BlendShapes.

If an area still clips through the outfit after applying Shrink, you can switch ShapePlus to **Delete** mode to remove the faces there so they are no longer visible.

<div class="doc-media-grid doc-media-grid-2 doc-media-comparison">
<figure>
  <figcaption><strong>Before Delete</strong><span>Original state</span></figcaption>
  <img src="{{BASE_PATH}}/media/shapeplus/final-guide/delete-before.png" alt="Before Delete Original state" width="471" height="224" loading="lazy" />
</figure>
<figure>
  <figcaption><strong>After Delete</strong><span>Selected faces removed</span></figcaption>
  <img src="{{BASE_PATH}}/media/shapeplus/final-guide/delete-after.png" alt="After Delete Selected faces removed" width="471" height="224" loading="lazy" />
</figure>
</div>

### 4. Add BlendShapes the avatar did not have.

You can use BlendShapes beyond Shrink to add shapes for an outfit or an avatar feature, such as a new expression or a foot shape for heels.

<div class="doc-media-grid doc-media-grid-2 doc-media-comparison">
<figure>
  <figcaption><strong>Before</strong><span>Base foot shape</span></figcaption>
  <img src="{{BASE_PATH}}/media/shapeplus/final-guide/heel-before.png" alt="Before Base foot shape" width="471" height="428" loading="lazy" />
</figure>
<figure>
  <figcaption><strong>After</strong><span>Heel BlendShape added with ShapePlus</span></figcaption>
  <img src="{{BASE_PATH}}/media/shapeplus/final-guide/heel-after.png" alt="After Heel BlendShape added with ShapePlus" width="471" height="428" loading="lazy" />
</figure>
</div>

## Which Unity projects support ShapePlus?

ShapePlus works in Unity projects with **Modular Avatar 1.16.1 or later** installed.

## Do I also need Kisetter to use an outfit with ShapePlus?

You do not need きせった (Kisetter) to use ShapePlus.

## How do I use ShapePlus?

Place an outfit with ShapePlus under your avatar as you would with any other outfit. ShapePlus applies automatically.

## How do I add a BlendShape to ShapePlus?

Use **ShapePlus Studio** in きせった (Kisetter) to create ShapePlus on the outfit and save it.

[ShapePlus Studio guide →](../shapeplus-studio/)

## How do I share an outfit with ShapePlus?

We distribute **EDEN - ShapePlus** for free to support creators.

You can include EDEN - ShapePlus in your outfit package or download **EDEN Shape Plus** for free at the bottom of the product options on the [Kisetter BOOTH page](https://booth.pm/ja/items/7721082).
