---
title: "ShapePlus Q&A"
slug: "shapeplus-faq"
category: "Features"
description: "Common questions about installing and using ShapePlus, target mesh errors, and where corrections are stored."
order: 63
version: "3.7.5"
parent: "shapeplus"
headerNote: "Based on EDEN - ShapePlus 1.1.0"
---

## Do I also need Kisetter to use an outfit with ShapePlus?

You do not need きせった (Kisetter) to use ShapePlus. Install the free **EDEN - ShapePlus** component. See [How to Use ShapePlus](../shapeplus-usage/) for setup and installation.

If your outfit package doesn’t include it, download it at the bottom of the product options on the [Kisetter BOOTH page](https://booth.pm/ja/items/7721082).

## How can I tell if the correction is applied?

Add the outfit and check that the body shape looks right.

To see which area ShapePlus affects, turn on **Gizmos** in the Scene view and select the outfit object with ShapePlus or its parent. A **green wireframe** marks the affected area.

[Check that ShapePlus is applied →](../shapeplus-usage/#check-that-shapeplus-is-applied)

## Target Mesh not found.

The automatic link may have stopped working because the body object was moved or renamed after the correction was saved.

In the Hierarchy, find the original body mesh under the same avatar as the outfit and drag it into the **Target Mesh** field in the Inspector.

## Vertex count mismatch.

This message appears if you connected the wrong mesh or the current avatar mesh differs from the one used to make the BlendShape. It can also happen if you use a different avatar version or have edited the body mesh. In that case, **contact the creator who added ShapePlus to the outfit**.

## No saved BlendShapes.

The ShapePlus component currently has no saved corrections.

The data may be damaged or may not have been saved correctly.

In that case, contact the creator who added ShapePlus to the outfit.

## Can I save BlendShapes only on an SMR?

In ShapePlus Studio, you can save to the outfit root or assign a GameObject as the outfit root and add ShapePlus to that object.

[How to save in ShapePlus Studio →](../shapeplus-studio/)

## Can I use Shrink and Delete at the same time?

Yes.

Save the areas for **Shrink** and **Delete** as separate ShapePlus corrections. You can hide faces in one area while applying a BlendShape to another.

## Which Unity projects support ShapePlus?

ShapePlus works in Unity projects with **Modular Avatar 1.16.1 or later** installed.

## How do I use ShapePlus?

In Unity’s **Hierarchy**, place the outfit with ShapePlus under your avatar as you would with any other outfit. ShapePlus automatically finds the target mesh and applies the correction.

- ShapePlus uses NDMF to add the BlendShape without altering the original mesh asset.
- In Unity’s Edit Mode, the Scene view previews the result without modifying the mesh.
- The correction is applied to the target mesh in Play Mode or during the avatar build for VRChat upload.

For instructions on each control, see [How to Use ShapePlus](../shapeplus-usage/).

## How do I add a BlendShape to ShapePlus?

Use **ShapePlus Studio** in きせった (Kisetter) to create ShapePlus on the outfit and save the BlendShape. See the guide below for more detail.

[Create corrections in ShapePlus Studio →](../shapeplus-studio/)

## How do I share an outfit with ShapePlus?

We distribute **EDEN - ShapePlus** for free to support creators. Outfit creators can include the component in the outfit package. Import the included file into your Unity project along with the outfit.

If you need to install it separately, download **EDEN Shape Plus** for free at the bottom of the product options on the [Kisetter BOOTH page](https://booth.pm/ja/items/7721082).
