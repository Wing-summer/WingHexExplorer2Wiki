---
title: "Analyze Binary Files"
permalink: /docs/en/scripting/documents/
locale: en-US
translation_url: /docs/zh/scripting/documents/
toc: true
sidebar:
  nav: guide-en
---

## Annotate the WingHexExplorer2 file header

1. Open [the WingHexExplorer2 Linux executable]({{ '/docs/en/user/quick-start/' | relative_url }}) in the full editor. Download [elf-header.luau]({{ '/assets/examples/elf-header.luau' | relative_url }}).
2. Choose **Script → Script editor**, open the script, and select **Debugger → Run**. It reads the ELF signature, class, and byte order from the active document, then maps the fields using the ELF32 or ELF64 layout.
3. Return to the main window and open **Annotations**. Double-click `ELF.EI_CLASS` to jump to offset `0x04`. The ranges of `ELF.e_entry`, `ELF.e_phoff`, and `ELF.e_shoff` depend on the ELF class.

{% include screenshot.html id="script-elf-annotations-en" alt="The WingHexExplorer2 ELF header is color-coded, and the Annotations pane lists ELF.EI_MAG, ELF.EI_CLASS, and the following fields" caption="The ELF header with annotated field names and byte ranges" %}

## Read fields and apply annotations

`@s/binaryreader` checks read boundaries and records field ranges. After validation, `@s/analysis` applies the annotations as one group. Undo the group in one step or save the analysis in a [workspace]({{ '/docs/en/user/workspaces/' | relative_url }}).

To inspect sections, segments, and directories, use the full `elfparser.luau` or `peparser.luau` example from the repository. Keep the entire example directory together, including the shared modules in `lib/`. [Full ELF and PE examples]({{ site.data.project.repository }}/tree/{{ site.data.project.source_ref }}/examples/file-structure)

## Verify the annotated fields

| Field | ELF32 offset | ELF64 offset |
| --- | --- | --- |
| `e_entry` | `0x18` | `0x18` |
| `e_phoff` | `0x1C` | `0x20` |
| `e_shoff` | `0x20` | `0x28` |

`EI_CLASS` selects four- or eight-byte fields and `EI_DATA` selects their byte order. The script checks `e_ehsize` against the parsed header size before applying the marks. Run it against a signature-only export to verify that a truncated input stops the read before any partial annotations are added.
