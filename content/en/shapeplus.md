---
title: "EDEN - ShapePlus Guide"
slug: "shapeplus"
category: "Features"
description: "Learn how to store corrections with an outfit and apply them to an avatar's body mesh."
order: 61
version: "3.7.5"
---

Based on EDEN - ShapePlus 1.1.0

## What is ShapePlus for?

**EDEN - ShapePlus** is a Unity component attached to an outfit.

It corrects areas where skin pokes through the outfit or the outfit intersects the body.

**Shrink** adds an outfit-specific BlendShape to the body mesh. **Delete** hides the selected mesh faces.

Create corrections in ShapePlus Studio in きせった (Kisetter). If an outfit already includes a correction, place it under the avatar in the Hierarchy and check its ShapePlus component.

[Create a correction in ShapePlus Studio →](../shapeplus-studio/)

## Why use ShapePlus?

**MA Shape Changer** uses BlendShapes already present on the avatar's body mesh. An avatar with BlendShapes for adjusting its overall figure can still lack a correction that fits a particular outfit's sleeves or neckline.

For example, if skin pokes through a jacket sleeve when you reach forward, you may need to move just the skin inside the sleeve inward. Save that correction with ShapePlus on the jacket. When it is applied, ShapePlus adds a **jacket-specific BlendShape** to the target body mesh.

If a part of the body that stays covered, such as the torso under a coat, pokes through the outfit, ShapePlus can remove the faces in that area so they are hidden.

ShapePlus **works with Modular Avatar** so the part of the arm hidden by the jacket correction can appear again when you take the jacket off.

## How do I use ShapePlus?

<div class="guide-intro">
  <p>To use an outfit with a saved correction on a VRChat avatar as described in this guide, you also need the <strong>VRChat SDK</strong> and <strong>Modular Avatar</strong>.</p>
</div>

In Unity's **Hierarchy**, place the outfit with ShapePlus under your avatar as you would with any outfit. ShapePlus finds the target body mesh and adds the saved BlendShape. The Scene view shows the avatar with the correction applied.

To see the affected area, turn on **Gizmos in the Scene view** and select the outfit. A **green outline** marks the area of the body mesh that ShapePlus corrects.

### The BlendShape was not added automatically

Select the outfit and check **EDEN - ShapePlus → Target Meshes** in the Inspector. If you see <strong>Target Mesh not found.</strong>, the body object may have been renamed or moved since the correction was saved. In the Hierarchy, find the **original body mesh under the same avatar as the outfit** and drag it into the target mesh field.

**Vertex count mismatch.**

This message appears when the wrong mesh is connected or when the mesh used to create the BlendShape differs from the mesh on the current avatar. In this case, contact the creator who added ShapePlus to the outfit.

If the target is connected and the correction still does not appear in the Scene view, check that both **Enable** and **Preview** are **On**.

<figure style="margin-inline: 0;">
  <img src="{{BASE_PATH}}/media/shapeplus/inspector.png" alt="ShapePlus Inspector showing Enable, Preview, the Shrink mode, and the Body_base target mesh" width="414" height="232" loading="lazy" />
  <figcaption>The Inspector for an outfit part with a saved correction. Its settings include <strong>Enable</strong>, <strong>Preview</strong>, and <strong>Target Meshes</strong>.</figcaption>
</figure>

## Component reference

### Buttons and settings

| Setting | What it does |
| --- | --- |
| **Language** | Sets the component's display language to Korean, Japanese, or English. |
| **Enable** | Turns all corrections on this component on or off. The avatar build follows this setting. |
| **Preview** | Shows or hides the correction in the Scene view while you are in Edit Mode. Use it to compare the result while keeping the saved data. |
| **BlendShapes** | Lists each correction by name, along with its mode and **Target Meshes**. |
| **Shrink / Delete** | Changes how the correction is applied. Shrink requires saved BlendShape deformation data. |
| **Target Meshes** | Reconnects the original mesh under the same avatar when the target moves or is renamed. |
| **−** | Removes the named correction from the list. To hide the effect temporarily for comparison, turn off **Preview**. |

### Shrink and Delete modes

<figure style="margin-inline: 0;">
  <img src="{{BASE_PATH}}/media/shapeplus/correction-modes-en.png" alt="Shrink moves the body surface inward, and Delete hides faces in the selected area" width="940" height="442" loading="lazy" />
  <figcaption>Start with Shrink near edges where skin should be visible. Use Delete for areas the outfit keeps covered.</figcaption>
</figure>

| Mode | What changes? | Example |
| --- | --- | --- |
| **Shrink** | Applies the saved deformation as a BlendShape to move the body surface inward. | A short sleeve or side slit where skin may be visible in some poses |
| **Delete** | Hides the selected faces of the body mesh. Selecting an area that should be visible with the outfit may leave a visible gap. | A section of the torso that stays covered by a thick coat while the avatar moves |

### Finding an outfit correction or target mesh

If you do not see the ShapePlus component, check the **outfit root** and the Inspector for the individual outfit parts. Corrections saved with **Save per Mesh** are attached to the individual parts.

If you see <strong>Target Mesh not found.</strong>, check that the outfit and body mesh are under the same avatar in the Hierarchy. If the body object was renamed or moved, assign the original mesh used to create the correction in the Inspector's **Target Meshes** field.

If you see <strong>Vertex count mismatch.</strong>, reconnect the mesh used to create the correction. If the body mesh was replaced or its **vertex order** changed, create a new correction for it in ShapePlus Studio. Meshes with the same vertex count can still apply a correction in the wrong place if their vertex order differs.

| Symptom | What to check |
| --- | --- |
| The component is present, but Preview is unavailable. | Check that a compatible version of NDMF is installed and **Enable** is **On**. |
| The Inspector says **No saved BlendShapes.** | The component is empty. Use **Save to Outfit** or **Save per Mesh** in ShapePlus Studio to add a correction. If you saved it as a Mask Filter, check the outfit's MA component. |
| I see a gap in the skin at the sleeve opening after turning on Delete. | Use the **Restore Brush** in ShapePlus Studio to restore those faces and save the correction, or use Shrink around the edge where skin should be visible. |

[Create or edit a correction in ShapePlus Studio →](../shapeplus-studio/)

## Where can I get EDEN - ShapePlus?

Outfit creators may **include EDEN - ShapePlus when distributing an outfit package**. If the file comes with the outfit, import it into your Unity project along with the outfit.

If you need to install it separately, you can **download EDEN - ShapePlus for free** from the bottom of the [Kisetter product page on BOOTH](https://booth.pm/en/items/7721082).
