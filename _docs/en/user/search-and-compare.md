---
title: "Find and Jump"
permalink: /docs/en/user/search-and-compare/
locale: en-US
translation_url: /docs/zh/user/search-and-compare/
toc: true
sidebar:
  nav: guide-en
---

## Find the ELF signature

1. Open [WingHexExplorer2's executable]({{ '/docs/en/user/quick-start/' | relative_url }}) and choose **Edit → Find**.
2. Select **Hexadecimal**, enter `7F 45 4C 46`, and leave the scope at **None** to search the full document. The first match in the Linux executable should be at `0x00`.
3. Switch to **ASCII** and search for `ELF`. This omits the first byte, `7F`, so the header match is at `0x01`. Double-click the result to jump to it.

{% include screenshot.html id="user-self-find-en" alt="A search for ELF in the WingHexExplorer2 executable shows its first match at 0x01" caption="The first ASCII hit is the three-letter part of the ELF signature" %}

{% include guide-animation.html scene="search" lang="en" width="950" height="790" alt="Search for ELF in ASCII, then double-click the result at offset 0x01" %}

## Jump to the class field

Choose **Edit → Go to**, select **Offset**, and enter `0x04`. This byte is `EI_CLASS`: `01` for ELF32 or `02` for ELF64.

For a Windows executable, search for `4D 5A`, then jump to `0x3C` to read the little-endian 32-bit field `e_lfanew`. Its value points to the PE signature `50 45 00 00`.

## Limit a search to selected bytes

Result offsets are measured from the start of the file, even for a search within a selection. Double-click a result to jump to that file offset. Text searches encode the query using the selected encoding. Run the search again after editing.

1. In the Linux executable, select `0x00–0x03`, set the search scope to **Selection**, and search for `ELF` in ASCII. Expect a match at `0x01`. Double-click that row to place the caret on `45`.
2. Reduce the selection to `0x00–0x02` and search again. The final byte `46` falls outside the selection, so the result should be empty. Use the same approach to narrow a search that generates too many matches.

## Calculate checksums for a document or selection

1. Open the Linux WingHexExplorer2 executable and select offsets `0x00–0x03`. Confirm that only the four bytes `7F 45 4C 46` are selected.
2. Choose **Edit → Checksum**, select SHA-256, and confirm. The **Checksum** panel should display this value. The letter case may vary.

   `3bdbb4fe8397cd2b842430b39ccff01a8663c751945ef5e9a09e267fb8b1d359`

3. Click a byte to clear this single selection, then calculate SHA-256 again for the entire document. If multiple selections are active, the host hashes their concatenated bytes. Compare other tools using the same algorithm, byte range, and file revision.
