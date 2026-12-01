---
title: "Quick Start"
permalink: /docs/en/user/quick-start/
locale: en-US
translation_url: /docs/zh/user/quick-start/
toc: true
sidebar:
  nav: guide-en
---

## Open WingHexExplorer2 itself

1. Launch the main window. Choose **File → Open** and select the program's own executable. On Windows, select `WingHexExplorer2.exe` in the installation directory. On Linux, select the installed or built ELF executable.
2. Check that the address column starts at `0x00`. The hex view displays raw bytes and the decoded column shows readable text. Opening the executable as a document reads its contents.
3. On Linux, expect the ELF signature `7F 45 4C 46`. A Windows executable starts with `4D 5A` (`MZ`). Place the cursor in the header and use the **Number** pane to inspect values at that position.

{% include screenshot.html id="user-self-binary-en" alt="WingHexExplorer2 opens its own Linux executable and displays the ELF header and numeric inspector" caption="The WingHexExplorer2 ELF header starts at offset 0x00" %}

## Check class and byte order

| Offset | Field | Values |
| --- | --- | --- |
| `0x04` | `EI_CLASS` | `01` for ELF32, `02` for ELF64 |
| `0x05` | `EI_DATA` | `01` for little-endian, `02` for big-endian |

Move the caret to each offset in turn. The Linux build shown here reads `02 01`, which means later address fields are eight bytes wide and little-endian. Match the numeric inspector’s byte order to the file before interpreting those fields.

## Inspect the header further

Use [Find and Jump]({{ '/docs/en/user/search-and-compare/' | relative_url }}) to locate the signature and class field. Save bookmarks and annotations in a [workspace]({{ '/docs/en/user/workspaces/' | relative_url }}) or run a [structure parser]({{ '/docs/en/scripting/documents/' | relative_url }}) to annotate the header, sections, and segments.

For byte-editing practice, use a disposable sample from [Edit and Save]({{ '/docs/en/user/edit-and-save/' | relative_url }}).
