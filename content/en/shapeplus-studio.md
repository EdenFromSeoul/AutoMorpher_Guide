---
title: "ShapePlus Studio Guide"
slug: "shapeplus-studio"
category: "User Guide"
description: "Find poses where an avatar's skin clips through an outfit, correct the body mesh, and save the correction to the outfit."
order: 51
version: "3.7.5"
---

<div class="guide-intro">
  <p><strong>ShapePlus Studio</strong> is a Unity tool that helps you find where an avatar's skin clips through an outfit, such as when the avatar raises an arm or bends at the waist. You can then adjust the affected area of the body mesh.</p>
  <p>Create the correction in Studio, then view and manage it in the outfit's <strong>EDEN - ShapePlus</strong> component.</p>
</div>

## When should I use it?

| What you see | What to use |
| --- | --- |
| The outfit looks fine at rest, but skin pokes through a sleeve or underarm when the avatar raises an arm. | Use **Manual Inspection** to reproduce the pose, then use **Shrink** to move the body surface slightly inward. |
| Skin clips through an area that the outfit always covers, such as the inside of a thick coat. | Use **Delete** to choose which faces of the body mesh to hide while the outfit is worn. |
| You see clipping during a dance or gesture and need to find the frame where it happens. | In **Automatic Inspection**, specify an Animation Clip and frame range. |
| The outfit clips only when a PhysBone moves. | Use **Inspection with Physics (Play Mode)**. |
| The outfit itself is too large or sits too far from the body. | First adjust the outfit in [Auto Fitting](../auto-fitting/) or [Mesh Studio](../mesh-editing/). |

The basic workflow is to assign the Outfit Root and body mesh, find the pose where clipping occurs, correct the body mesh, and save the result to the outfit. You can see the saved correction in the outfit's Inspector.

## First correction · Skin clipping through a sleeve

### 1. Assign the outfit and body mesh

1. Install **Kisetter**, **EDEN - ShapePlus**, and **NDMF** in your Unity project. NDMF applies saved corrections when the avatar is built. In the Hierarchy, place the outfit under the avatar.
2. In Unity's Edit Mode, open **EDEN LABS → きせった (Kisetter)** and go to the **ShapePlus Studio** tab at the top.
3. From the Hierarchy, drag the parent object of the outfit that contains the sleeve into **Outfit Root**. For example, if the hierarchy is `Avatar → Jacket → Sleeve`, drag in `Jacket`.
4. Under **Target Mesh**, assign the body mesh you want to correct. Review the meshes found automatically. If the list is empty or you need to include a separate body mesh such as the hands, click **+ Add** and assign the appropriate mesh from the same avatar.
5. **Outfit SMRs** lists the outfit parts that can be inspected for clipping. Check that the eye icon is on for the part that contains the sleeve. Inspection includes parts whose GameObject and Renderer are both enabled, even when the list is collapsed. SMR stands for **Skinned Mesh Renderer**, the component that displays a mesh that deforms with the bones.

<figure style="margin-inline: 0;">
  <img src="{{BASE_PATH}}/media/shapeplus/studio-reference.png" alt="Targets panel with Shinano_Navy_01 as Outfit Root, Body_base as Target Mesh, and outfit parts listed under Outfit SMRs" width="704" height="475" loading="lazy" />
  <figcaption>The screenshots on this page show the Korean Unity interface. In this example, Body_base is the body mesh to correct. Outfit parts such as UV2_Top are used to detect clipping.</figcaption>
</figure>

### 2. Reproduce the clipping pose and correct it

1. Scroll down to **Pose and Penetration → Manual Inspection → Default Pose**. Use the **Pose** arrows or slider to choose a pose with the arm extended forward. The example uses `UpperArm_Forward_090`. If clipping only occurs in a specific animation, assign an **Animation Clip** and go to the affected frame.
2. Click **Inspect Current Pose** or **Inspect Current Frame**. Look for the red **Penetration Overlay** in the Scene view and check areas where skin should normally be visible, such as the sleeve opening. If skin is already clipping in the starting pose, choose **Inspection Settings → Starting-Pose Penetration → Include** and run the inspection again.
3. Under **Vertex Editing**, set **Edit Mode** to **Shrink** and click **Apply Shrink**. Use the **Shrink Brush** to refine problem areas and the **Restore Brush** to undo any excessive shrinkage.
4. Inspect the same pose again to see the result. Click **Return to Original Pose** to return to the pose you started editing in. Check the sleeve openings and neckline for unwanted changes where skin should stay visible.

<figure style="margin-inline: 0;">
  <img src="{{BASE_PATH}}/media/shapeplus/manual-inspection.png" alt="Manual inspection of a default pose showing the candidate vertex count and the Apply Shrink button" width="704" height="281" loading="lazy" />
  <figcaption>The result on the left shows the number of candidate vertices. Click <strong>Apply Shrink</strong> on the right to start the correction.</figcaption>
</figure>

### 3. Save to the outfit and review

1. Click **Save to Outfit**. If the save method tabs appear, choose **Save as New**. Under **Name**, enter a name that identifies the affected area, such as `Jacket_ArmClip`.
2. Click **Save** to keep editing or **Save and End Editing** to close the Scene editing session.
3. Select the outfit object in the Hierarchy and check the correction name and target mesh under **EDEN - ShapePlus** in the Inspector. Turn on **Enable** and **Preview** to view the saved result in the Scene view. Save the Unity Scene to keep your work.

<figure style="margin-inline: 0;">
  <img src="{{BASE_PATH}}/media/shapeplus/save-window.png" alt="The first ShapePlus save dialog, with a name field and the Save and Save and End Editing buttons" width="422" height="144" loading="lazy" />
  <figcaption>The name field may appear immediately the first time you save.</figcaption>
</figure>

[View and manage saved ShapePlus corrections →](../shapeplus/)

## Poses and clipping inspection

### Manual Inspection · Check a specific pose

| Pose source | How to use it |
| --- | --- |
| **Rotate Bones** | Select a bone on a Humanoid avatar in the Scene view and use the rotation handle. Use **Mirror Pose** to move both sides together and **Reset Bone Rotation** to reset the selected bone. |
| **Default Pose** | Step through built-in poses such as raising an arm or bending at the waist. Turn on **Inspect on Pose Change** to run the inspection as you step through poses. Built-in poses are available for Humanoid avatars. |
| **Animation Clip** | Assign a clip from the Project window and select a **Frame**. Turn on **Inspect on Frame Change** to run the inspection as you change frames. |

In **Inspection Settings**, you can show or hide the **Penetration Overlay** in the Scene view. The default scope, **Parts Following the Body**, focuses on areas of the outfit that move with the body, such as sleeves. Choose **Inspect All** to include areas like accessories that are attached to other bones. To detect clipping that is already visible in the starting pose, choose **Starting-Pose Penetration → Include**.

Inspection highlights candidate vertices. Review the affected area in the Scene view before choosing **Apply Shrink** or **Apply to Delete**. You can refine the selection with brushes after applying the result.

### Automatic Inspection · Check several poses or frames at once

1. Save or discard any current edits and open **Automatic Inspection**. Choose **Default Pose** or **Animation Clip**. For a clip, set the start and end of the **Frame Range** where you suspect clipping.
2. Click **Inspection without Physics (Editor Mode)** to quickly scan how the body and outfit deform. Click **Inspection with Physics (Play Mode)** to see the result after PhysBones and accessory bones move. Play Mode inspection requires the VRChat SDK, a Scene saved in the project, and **Apply MA** selected. **MA** stands for Modular Avatar. If you are inspecting a clip, save it in the project as well. Studio returns to the editing screen when Play Mode inspection finishes.
3. Step through each **Result** to see the detected poses. Use **Recheck Current Pose** to inspect an area again after correcting it. Click **Return to Original Pose** from the results screen to return to the starting pose.
4. If automatic shrinking produces corrections that can be saved, click **Add ShapePlus per Outfit SMR** to create corrections for individual outfit parts. For meshes listed under **Inspection-only targets**, you can view the results in the Scene view. If clipping remains after automatic shrinking, refine those poses with manual inspection and the brushes.

<figure style="margin-inline: 0;">
  <img src="{{BASE_PATH}}/media/shapeplus/automatic-inspection.png" alt="Automatic Inspection with Editor Mode and Play Mode buttons, a pose with detected clipping, and the Add ShapePlus per Outfit SMR button" width="704" height="346" loading="lazy" />
  <figcaption>Example of an Editor Mode inspection. Step through the results to see the poses where clipping was detected and recheck any clipping that remains after shrinking.</figcaption>
</figure>

Play Mode inspection uses the base shape set in the Scene. If changing the base shape in Studio disables Play Mode inspection, save your changes, then click **Restart Editing from Scene Base Shape**.

## Base Shape · Work with existing body shapes and corrections

The **Base Shape** is how the body looks before you start correcting it. For example, if an outfit is usually worn with a waist-slimming BlendShape active, you can inspect it with that value applied. A BlendShape is a saved mesh deformation that Unity lets you control with a weight.

1. In **Base Shape → Meshes**, select an item under **Target Mesh** or **Outfit ShapePlus**.
2. Select the BlendShape you want to include and adjust its **Weight**. For a Delete correction, use the checkbox on its row to turn it on or off.
3. Select **Apply MA** to use the outfit and body after Modular Avatar processing. Select **Ignore MA** to use them as they are in the Scene.
4. Review the preview in the Scene view and click **Apply**. Click **Cancel selection** to return to the last applied base shape.

If **Target Mesh Weights** appears when saving, choose **Apply to Target Mesh** to write the adjusted weights to the mesh in the Scene. To save only the outfit correction, choose **Keep Original Values**.

## Vertex editing tools

| Tool | When to use it |
| --- | --- |
| **Shape View** | Look around the corrected mesh. Turn on **Vertices** to see the mesh points. |
| **Shrink Brush** | Move the selected area of the body surface inward a little at a time. |
| **Delete Brush** | In **Delete** mode, select body mesh faces that the outfit should keep covered. |
| **Restore Brush** | In Shrink mode, restore vertices toward the **Editing Basis** or **Original Mesh**. In Delete mode, restore deleted faces. If you brush over faces removed by an existing ShapePlus correction, Studio asks you to confirm the restoration. |
| **Smooth Brush** | In Shrink mode, smooth uneven edges left by shrinking or moving vertices. |
| **Vertex Editing** | Drag a box to select vertices. Hold **Shift** to add to the selection or **Ctrl/Cmd** to remove from it. In Shrink mode, adjust the **Shrink Ratio** or press **W / E / R** to move, rotate, or scale. In Delete mode, use **Delete Selection** to delete faces based on the selected vertices. |

- In **Shrink Method**, choose **Perpendicular to Bone Axis** or **Toward Dominant Bone**. A **Shrink Ratio** of `0` is the starting position. A value of `1` is the target position.
- For moving, rotating, or scaling vertices, set **Handle Axes** to **World** or **Vertex Normal**. You can edit the selection alone or use **Include Nearby** to widen the effect. If other areas that overlap in the Scene view move with the selection, try **Connected Distance** to limit the effect based on distance along the mesh. You can use this distance setting for smoothing as well.
- Turn on **Symmetry** to edit the opposite side at the same time. To work with vertices hidden behind the visible surface, choose **Occluded → Show**. Orbit the view to check the opposite side for unwanted edits.
- Use **Shift + scroll wheel** to change the brush radius, and **Shift + Ctrl/Cmd + scroll wheel** to change brush strength in Shrink mode. Press **G** to temporarily hide selected vertices and **Shift + G** to show them all again.
- Use Unity's Undo and Redo shortcuts to step through recent edits. To return the whole session to its last saved state, click **Discard Changes**.

## Where and how to save

| Menu option | What it saves |
| --- | --- |
| **Save to Outfit** | Saves an **EDEN - ShapePlus** correction on the Outfit Root. Use this when the correction applies to the whole outfit. |
| **Outfit SMRs → Save per Mesh** | Saves the correction on the object for that outfit mesh. Use this if parts, such as the top and sleeves, can be toggled separately. |
| **Save as New / Overwrite** | Creates a correction under a new name or updates an existing correction at the same location. If you only restored faces from an existing Delete correction, use **Save Restoration** to select which corrections to update. |
| **Save as Mask Filter** | Saves faces deleted in the current session as a PNG mask and as Modular Avatar Mesh Cutter and Mask Filter components. Follow the steps below. |

If several objects share the same hierarchy path and Studio cannot identify the target mesh, it skips only that mesh when saving. Give the object named in the message or its parent a distinct name, check the target list, and save again. The skipped mesh's edits stay in the current session so you can continue editing and save them afterward.

Clicking **End Editing**, clearing or replacing the Outfit Root, switching tabs, or closing the window clears the pose preview and temporary editing display. Saved corrections stay on the outfit.

### Save deleted faces as a Mask Filter

1. Select **Delete** and remove faces in the area that the outfit always covers. Choose **Save as Mask Filter** under **Save to Outfit** or **Save per Mesh**. This requires a version of Modular Avatar that supports Mesh Cutter and mask UV channels.
2. In the save window, check **PNG Folder** and **Deleted Area Color**. If you select a folder manually, choose a location under the Unity project's `Assets` folder.
3. Review the target mesh, material slot, and UV channel shown in the window. Choose **Save as New** to create a mask or **Merge** to add to a compatible existing filter. After saving, select the outfit to review the new MA components and their result.

Studio shows a reason for each entry if the mesh has no UVs suitable for a mask or if faces changed by MA cannot be matched to the original material slot. If you see a slot matching message, try editing the area again with **Ignore MA** selected.

## Troubleshooting

| What you see | What to check |
| --- | --- |
| I can't assign the Outfit Root. | Drag the outfit object from the main Scene's Hierarchy. Check that it is under the avatar. The Prefab asset in the Project window cannot be assigned as the Outfit Root. |
| I see clipping, but the inspection finds nothing. | Check that the target body mesh and outfit Renderer are active. If clipping is visible in the starting pose, select **Include**. If it involves an accessory, use **Inspect All** or run a Play Mode inspection. |
| I can't click **Save to Outfit**. | Check that you changed at least one vertex and applied or canceled any **Base Shape** selections. Look for installation or version messages about NDMF or ShapePlus. |
| The inspection shows results, but I can't save one of the meshes. | Look for the **inspection-only** message. If vertices on the MA-processed mesh could not be matched to the original, try editing that area again with **Ignore MA** selected. |
