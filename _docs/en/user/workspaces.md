---
title: "Bookmarks and Workspaces"
permalink: /docs/en/user/workspaces/
locale: en-US
translation_url: /docs/zh/user/workspaces/
toc: true
sidebar:
  nav: guide-en
---

## Mark the executable header

1. Open [the WingHexExplorer2 Linux executable]({{ '/docs/en/user/quick-start/' | relative_url }}). Jump to `0x04`, choose **Edit → Bookmark**, and enter `EI_CLASS`.
2. Select the four bytes at `0x00–0x03`. Choose **Edit → Add annotation**, pick a background color, and enter `EI_MAG`. Check that the annotation covers `7F 45 4C 46`.
3. Verify the offsets and comments in **Bookmark** and **Annotations**. If you ran the [header parser]({{ '/docs/en/scripting/documents/' | relative_url }}), you can use the `ELF.EI_MAG` annotation it created.

## Save and reopen the workspace

1. Choose **File → Convert to workspace** and save `WingHexExplorer2.wingpro`.
2. Close the document and use **File → Open workspace** to open the saved file.
3. Check the source name, the bookmark at offset 4, and the annotation on the first four bytes. If you move the workspace, keep the executable with it and check that its referenced path still resolves.

{% include screenshot.html id="user-self-workspace-en" alt="The ELF signature is annotated and the Bookmark pane shows EI_CLASS at offset 4" %}

## Verify the marks and the source file

After reopening the workspace, jump to `0x04` and verify that the bookmark points to the class field. Open the original executable separately and confirm it still starts with `7F 45 4C 46`. If source resolution is in doubt, use File Information to identify the associated path. After replacing the source file, validate the marked offsets against the new file before relying on them.

## Control annotation visibility

Use **View → Annotations** to toggle foreground colors, background colors, and comments independently. **Show all annotations** and **Hide all annotations** switch them together. The annotation panel still lists the saved ranges and comments for navigation. Hover over an annotated byte to inspect its comment. Use **Edit → Edit annotation** to change the annotation itself.

A `.wingpro` file stores the file or device reference and analysis metadata. When moving a regular-file workspace, copy the source file and `.wingpro` together and keep their relative paths. After reopening, check the source in **File Information**, then verify the bookmark and first annotation.
