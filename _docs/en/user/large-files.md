---
title: "Very Large Files"
permalink: /docs/en/user/large-files/
locale: en-US
translation_url: /docs/zh/user/large-files/
toc: true
sidebar:
  nav: guide-en
---

## Open a terabyte-scale file

Terabyte-scale files require the 64-bit build. Check the source size in **Edit → File information**, then use **Edit → Go to** to enter an offset near the end. For a file of `N` bytes, the final byte is at the zero-based offset `N − 1`. Enter a decimal offset directly, or prefix a hexadecimal offset with `0x` and verify that the address column now shows the expected region.

After opening, the view reads the data it needs on demand. Whole-file checksums, searches, and saves may traverse a much larger part of the source. When investigating the tail, jump to the region first and limit the search to that selection. Before saving, check free space on the destination and in temporary storage.

## Open and edit

1. Open a working copy, with free space on both the destination disk and the system's temporary storage. Use **Go to** and limit searches to the range you need.
2. Use overwrite mode for fixed-size fields. Before inserting or deleting a large range, note the original file length and the offsets you want to verify.
3. After saving, check the length in file information and revisit the edited offsets. Use **Save as** to keep the original available.

## Configure edit data memory

Open **Settings → Application → Editor** and find **Edit data memory per document**. The default is **16 MiB** and the range is **1–1024 MiB**. Changes apply when you create or reopen a document. Clones share their document's budget.

This setting limits added edit payload. Original file pages, index nodes, and undo metadata have separate costs. Added data above the budget moves to temporary files. Saving in place or saving to a new file can also require disk space for old bytes retained by undo.

{% include screenshot.html id="user-large-file-settings-en" alt="The Edit data memory per document setting" caption="The default resident edit-data budget is 16 MiB per document" %}

If saving runs out of space, check both the destination and the temporary directory. Some device plugins expose live data. After a device reports a write failure, check which ranges it wrote using the device's own tools. [Piece Tree technical article in Chinese]({{ '/posts/piece-tree/' | relative_url }})

## Verify an overwrite at a high offset

1. In a test copy, use **Go to** to enter a hex offset near the end, leaving room for a byte on either side. Record the target byte, both neighbors, and the file length.
2. Unlock editing and confirm overwrite mode in the hex view. Enter a different target byte, then check both neighbors and the length.
3. Save as a new file and reopen it. Use the same offset to read the change back. To check undo after saving, return to the original view with the existing undo history and undo once. Verify the old byte there. The file on disk reflects that undo only after another save.

<figure>
  <a href="{{ '/assets/figures/user-large-files-en.svg' | relative_url }}">
    <img src="{{ '/assets/figures/user-large-files-en.svg' | relative_url }}" width="1260" height="348" loading="lazy" decoding="async" alt="File page cache, Original bytes, 16 MiB. Added edit data, New bytes, RAM budget / temporary file">
  </a>
  <figcaption>Original bytes are read through the file page cache. The edit budget governs whether new bytes stay in memory or spill to a temporary file</figcaption>
</figure>
