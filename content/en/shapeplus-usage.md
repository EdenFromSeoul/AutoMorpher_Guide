---
title: "How to Use ShapePlus"
slug: "shapeplus-usage"
category: "Features"
description: "Install an outfit that includes ShapePlus and check the correction and affected area in the Scene view."
order: 62
version: "3.7.5"
parent: "shapeplus"
headerNote: "Based on EDEN - ShapePlus 1.1.0"
---

## Before you start

<span id="set-up-unity" class="doc-anchor-alias" data-anchor-target="1-set-up-unity" aria-hidden="true"></span>

### 1. Set up Unity

ShapePlus works in a **Unity 2022** project with **Modular Avatar 1.16.1 or later** installed.

<span id="install-shapeplus" class="doc-anchor-alias" data-anchor-target="2-install-shapeplus" aria-hidden="true"></span>

### 2. Install ShapePlus

If you need to install it separately, download **EDEN Shape Plus** for free at the bottom of the product options on the [Kisetter BOOTH page](https://booth.pm/ja/items/7721082).

- Installation path: <code>Asset/EDEN_LABS/EDEN_ShapePlus</code>

## Apply ShapePlus

In Unity’s **Hierarchy**, place the outfit with ShapePlus under your avatar as you would with any other outfit. ShapePlus automatically finds the target mesh and applies the correction.

- ShapePlus uses NDMF to add the BlendShape without altering the original mesh asset.
- In Unity’s Edit Mode, the Scene view previews the result without modifying the mesh.
- The correction is applied to the target mesh in Play Mode or during the avatar build for VRChat upload.

## Check that ShapePlus is applied

<div class="doc-media-grid">
<figure>
  <img src="{{BASE_PATH}}/media/shapeplus/final-guide/application-check.png" alt="Unity showing numbered callouts for Gizmos, the outfit selected in the Hierarchy, and the green wireframe marking the affected area" width="986" height="493" loading="lazy" />
  <figcaption class="doc-figure-legend">
    <span><strong>1</strong> Turn on Gizmos</span>
    <span><strong>2</strong> Select the outfit in the Hierarchy</span>
    <span><strong>3</strong> Check the area marked by the green wireframe</span>
  </figcaption>
</figure>
</div>

1. **Check the area affected by ShapePlus.**

   Turn on **Gizmos** in the Scene view and select the outfit object with ShapePlus or its parent. A green wireframe marks the affected area.

2. **Check the outfit’s On/Off state.**

   If ShapePlus applies only to a specific outfit part, toggle the part’s Active state and check that the ShapePlus correction changes with it.

## Component controls

<figure style="margin-inline: 0;">
  <img src="{{BASE_PATH}}/media/shapeplus/final-guide/component-inspector-en.png" alt="ShapePlus Inspector with callouts 1–7, from Language to Target Meshes" width="773" height="344" style="max-width: 100%;" loading="lazy" />
</figure>

| Control | What it does |
| --- | --- |
| <strong>1. Language</strong> | Choose the display language for the UI. |
| <strong>2. Enable</strong> | Choose whether ShapePlus applies its corrections. |
| <strong>3. Preview</strong> | Choose whether to show the ShapePlus correction in Edit Mode. |
| <strong>4. BlendShapes</strong> | Shows the list of BlendShapes added to ShapePlus. |
| <strong>5. Shrink / Delete</strong> | Set how each BlendShape correction is applied.<ul><li><strong>Shrink:</strong> Adds a BlendShape to change the mesh to the specified shape.</li><li><strong>Delete:</strong> Removes faces in the area specified for the BlendShape.</li></ul> |
| <strong>6. [ − ]</strong> | Remove the selected BlendShape. |
| <strong>7. Target Meshes</strong> | The mesh to which the BlendShape is applied.<br />If the target was moved or renamed and the connection is lost, assign the same mesh again. |

### Compare Shrink and Delete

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

## Reassign the target mesh for ShapePlus

In ShapePlus, under **BlendShapes**, you can reassign the mesh that receives the BlendShape.

Drag the mesh object you want to connect from the Hierarchy into the **Target Meshes** field.

- If ShapePlus cannot find the target mesh automatically, drag it into the <strong>Target Meshes</strong> field to connect it manually.
- When you assign a new target, ShapePlus automatically updates the stored mesh name and path.
- ShapePlus cannot apply the BlendShape if the new target’s vertex count differs from the mesh used to create the correction.
