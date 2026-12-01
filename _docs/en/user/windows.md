---
title: "Views and Layouts"
permalink: /docs/en/user/windows/
locale: en-US
translation_url: /docs/zh/user/windows/
toc: true
sidebar:
  nav: guide-en
---

## Switch between documents

With several files open, use their tabs to choose the active editor. Check the active tab before searching, copying, saving, or closing. To display two documents at once, drag a dock tab to the target area and check the docking preview before releasing it. Use the standalone comparison window when you need a list of differences.

## Clone a view

1. Open the Linux WingHexExplorer2 executable and leave the original view at the file header. Choose **Edit → Clone** to open a second tab for the same file.
2. In the clone, choose **Edit → Go to** and enter `0x200`. Switch to the original tab and check that it is still at the header. To view the two offsets side by side, drag the cloned tab to the side of the dock area and release when the preview shows both views.
3. To verify that edits are shared, use a writable copy. Change one byte in the clone, then check the same offset in the original. One undo should restore the old byte in both views.

{% include guide-animation.html scene="clone" lang="en" width="960" height="564" alt="Clone the current view and go to offset 0x200 in the new tab" %}

{% include screenshot.html id="user-cloned-view-en" alt="Document tabs in the main window after cloning a view" caption="A cloned view provides independent navigation and selections on the shared document" %}

<figure>
  <a href="{{ '/assets/figures/user-windows-en.svg' | relative_url }}">
    <img src="{{ '/assets/figures/user-windows-en.svg' | relative_url }}" width="1260" height="348" loading="lazy" decoding="async" alt="Cloned views, View A + View B, one byte buffer and undo history. Independent documents, sample.bin + edited.bin, separate byte buffers">
  </a>
  <figcaption>Cloned views share the same data and undo history. Independently opened files have separate edit histories</figcaption>
</figure>

## Export a layout to another installation

1. In the **View** tab, open **Number** and **Annotations** from the tools menu and arrange them for structure analysis. Choose **View → Save layout**, then name it `structure`.
2. Arrange a second layout with the **Search results** panel visible and save it as `search`. Alternate between `structure` and `search` using **View → Restore layout**. Check panel positions and visibility after each switch.
3. Use **Settings → Application → Other → Open application data folder**, then enter `layouts/`. Copy `structure.wing-layout` to export it. Put the file in the matching directory of the other installation. After restarting, select it from **Restore layout**. A layout containing plugin panels needs the corresponding plugins to restore them.

The layout records the placement of interface panels. Save file annotations and bookmarks in a [workspace]({{ '/docs/en/user/workspaces/' | relative_url }}).
