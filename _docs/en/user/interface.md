---
title: "Editor Interface"
permalink: /docs/en/user/interface/
locale: en-US
translation_url: /docs/zh/user/interface/
toc: true
sidebar:
  nav: guide-en
---

## Window regions

| Region | Purpose |
| --- | --- |
| Ribbon | Use **File** to open and save, **Edit** to modify, search, and annotate, and **View** to configure the layout and current file display. Script and plugin tabs depend on application settings. |
| Editor area | Tabs contain files or devices. Ribbon commands target the active editor view, so check which tab is selected first. |
| Dock panels | Numeric values, bookmarks, annotations, search results, and logs have separate panels. Closing a panel hides it. Show it again from **View**. |
| Status bar | Check the cursor position, edit mode, access state, and editing lock. This area also shows operation status and error feedback. |

{% include screenshot.html id="user-self-binary-en" alt="Main window showing the WingHexExplorer2 ELF addresses, bytes, decoded text, and numeric inspector" %}

## Read a hex row

The address column identifies the first byte on each row. Each subsequent hex cell is one byte. The displayed address may include a base address, while a file offset is counted from the start of the file. On a row beginning at base address `0x1000`, the fifth byte is still at file offset `0x04`. The text column decodes the same bytes using the selected encoding. Changing the encoding changes the display.

## Zoom, toggle columns, and decode values

1. Click the hex pane and hold `Ctrl` while scrolling the mouse wheel. Scroll up to enlarge the view and down to shrink it. Choose **View → Reset zoom** to return to the normal scale. Zoom applies to the current hex view.
2. Under **View → Editor layout**, toggle **Show headers**, **Show address column**, and **Show decoded text** independently. Hiding columns makes room for the bytes in a narrow pane. Restore the columns and check that the caret remained at the same offset.
3. Open **Number** and place the caret on the first byte of the ELF file. Right-click the Number panel, select **Little-endian**, and enable **Unsigned hexadecimal**. The `ushort` row should show `0x457F`. Switch to big-endian to get `0x7F45`. Move the caret to see the values update.

Interpret the same bytes as signed integers, unsigned integers, or floating-point values according to the file format. The decoded text column uses the selected text encoding.

## Convert a displayed address

With 16 bytes per row, column 03 on the row starting at displayed address 1010 is at displayed address 1013. With base address 1000, use file offset 13 in hexadecimal to jump there. Move the caret to that byte, check its highlight in the decoded column, and read the status bar. On another file, first confirm the base address and row width for that view.

<figure>
  <a href="{{ '/assets/figures/user-interface-en.svg' | relative_url }}">
    <img src="{{ '/assets/figures/user-interface-en.svg' | relative_url }}" width="1260" height="348" loading="lazy" decoding="async" alt="Display address, BASE 0x1000 + OFFSET 0x13, = 0x1013. File offset, 0x1013 - 0x1000, = 0x13">
  </a>
  <figcaption>With a base address of 0x1000, the displayed address 0x1013 corresponds to file offset 0x13</figcaption>
</figure>
