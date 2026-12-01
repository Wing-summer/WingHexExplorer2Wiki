---
title: "Edit and Save"
permalink: /docs/en/user/edit-and-save/
locale: en-US
translation_url: /docs/zh/user/edit-and-save/
toc: true
sidebar:
  nav: guide-en
---

## Inspect the data

Open a writable copy. The address column shows each row's starting offset. A two-digit hex value represents one byte, and the decoded text column interprets bytes with the selected encoding. Use the numeric panel to inspect values under the cursor. Check byte order when interpreting multiple bytes as an integer. Changing display encoding leaves the underlying bytes intact.

## Choose an edit mode

1. Use overwrite mode to keep file length fixed. After modifying a fixed-size field, verify the file size and offsets of later fields.
2. Before inserting or deleting bytes, confirm that the file format permits a length change. Offsets after the edit will shift.
3. **Edit → Copy hex** copies readable hex text. Use **Paste hex** to enter a known byte sequence elsewhere, then check the resulting range.
4. Choose **Edit → Clone** to open a second view of the same document. Jump to the header in one view and the data in the other. Both views show the same document content.

{% include screenshot.html id="script-edit-elf-en" alt="Exported ELF file signature alongside the overwrite result in the console" caption="Overwrite the first byte in the four-byte export, then verify the byte and the file length" %}

## Save and verify

- **Save** writes the current document. Use **Save as** to preserve the original sample, then reopen the output and check its bytes.
- **Save selection** exports the selected bytes. Check that the output length matches the selection when preparing a minimal sample.
- When editing several files, choose **Save all** and review the result. Files whose saves failed or were cancelled stay open so you can inspect the details and retry.

## Practice overwrite and insert on exported bytes

Select the first four bytes from [the WingHexExplorer2 ELF header]({{ '/docs/en/user/quick-start/' | relative_url }}). Use **Save selection** to export `elf-signature.bin` and make two working copies.

- Overwrite offset `0x00` with `FF`. The bytes become `FF 45 4C 46` and the length stays at four bytes.
- Insert `FF` at offset `0x00`. The bytes become `FF 7F 45 4C 46` and the length grows to five bytes.

Undo each edit and check the first byte and file length. To keep a result, use **Save As** and reopen the output to verify it.
