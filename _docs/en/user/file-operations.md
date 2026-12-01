---
title: "File Operations"
permalink: /docs/en/user/file-operations/
locale: en-US
translation_url: /docs/zh/user/file-operations/
toc: true
sidebar:
  nav: guide-en
---

## Open the right source

Under **File**, **New** creates an unsaved buffer. **Open** loads a regular file, **Open workspace** reads a `.wingpro` source reference and its marks, and **Open device** uses an enabled device extension. With several open files, verify the active tab before saving or deleting bytes. Use **Recent files** to revisit an earlier document.

{% include screenshot.html id="user-file-info-en" alt="File Information dialog with the executable path, size, and type" caption="Use the full path in File Information to distinguish files with the same name" %}

## Choose a save operation

| Operation | Result |
| --- | --- |
| Save | Writes the current document. A new buffer first needs a destination. |
| Save as | Writes to a chosen path so you can keep the input sample. Verify the output path and bytes. |
| Save selection | Writes selected bytes to a separate file. Check the output length and boundary bytes. |
| Save all | Processes multiple modified items and reports their outcomes. Review individual failures or cancellations before retrying. |

To reread disk contents, first save any changes you need to keep, then use **File → Reload**. When closing a modified document, choose to save, discard, or cancel at the prompt. Cancelling returns you to the unsaved document.

## Export the executable signature

1. On Linux, [open WingHexExplorer2 itself]({{ '/docs/en/user/quick-start/' | relative_url }}) and check the input path in **File Information**.
2. Select offsets `0x00–0x03` and confirm a four-byte selection. Choose **File → Save selection** and save it as `elf-signature.bin`.
3. Reopen the export and verify that it contains only `7F 45 4C 46` and is four bytes long. If the output is the size of the full executable, check which save command you used.

Use the export for the overwrite and insert exercises in [Edit and Save]({{ '/docs/en/user/edit-and-save/' | relative_url }}). To check complete file revisions, use [Binary Comparison]({{ '/docs/en/user/binary-comparison/' | relative_url }}).
