---
title: "Binary Comparison"
permalink: /docs/en/user/binary-comparison/
locale: en-US
translation_url: /docs/zh/user/binary-comparison/
toc: true
sidebar:
  nav: guide-en
---

## Open two versions

Prepare the Windows distribution files for 7-Zip 21.07 and 22.01 as two TAR archives. Choose **Edit → Compare** from the main window, or launch the standalone comparison from a terminal.

```sh
WingHexExplorer2 --diff 7-Zip_21.07.win.tar 7-Zip_22.01.win.tar
```

1. Put 21.07 on the left and 22.01 on the right, then select **Compare / Refresh**.
2. Select a row in the difference list. Both views move to the corresponding byte positions and highlight the change.
3. Read the offsets and lengths on each side. A replacement has a range on both sides. An insertion or deletion has only a boundary on one side. The precision column identifies ranges the comparison reports as coarse.

{% include screenshot.html id="diff-7zip-en" alt="The binary comparison of two 7-Zip TAR archives with precise and coarse ranges in the difference list" caption="The 7-Zip archive comparison lists each change by its offset and length on both sides" %}

## Synchronize and refresh

Use **View** to control scroll and cursor synchronization independently. Cursor synchronization uses the comparison to map positions, so the two offsets can differ after insertion or deletion. Reload and compare again when sources change.

## Interpret a difference boundary

| Precision | How to read the row |
| --- | --- |
| Exact | Use the offset and length on each side to locate the change. A side with zero length identifies a boundary. |
| Coarse | This range contains changes and may include identical bytes. Use the range to narrow your inspection. |

Offsets refer to bytes in the TAR archives. To identify the affected member, inspect the surrounding archive header before reading its contents. After replacing an input, refresh the comparison and verify the paths on both sides.
