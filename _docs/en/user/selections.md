---
title: "Cursor and Selections"
permalink: /docs/en/user/selections/
locale: en-US
translation_url: /docs/zh/user/selections/
toc: true
sidebar:
  nav: guide-en
---

## Confirm the affected range

Click a byte to position the cursor. Drag to select a range. Each hex digit is a nibble, while file offsets count bytes. Before filling, deleting, copying, or saving a selection, verify the highlighted range and status bar. With multiple selections, use a fixture to verify the ranges and output order.

{% include screenshot.html id="user-range-selection-en" alt="Selected bytes highlighted in the hex and decoded text columns" caption="The hex and decoded text columns highlight the current selection together" %}

## Add or remove ranges

| Modifier while dragging | Behavior |
| --- | --- |
| `Shift` | Add the range to the existing selections. |
| `Alt` | Subtract the range from the existing selections. |
| `Ctrl` or `Shift+Alt` | Clear existing selections and replace them with the dragged range. |
| No modifier | With multiple ranges already selected, the new preview disappears when you release the mouse. The existing selections stay. |

Open the Linux WingHexExplorer2 executable and practice on the first row:

1. Drag to create a range, then hold `Shift` and drag across a separate range.
2. Hold `Alt` and drag across the middle of the second range. This subtracts those bytes and splits that range in two.
3. Release the modifier keys and drag a new range. The preview disappears when you release the mouse, and the existing selections stay.
4. Drag with `Ctrl` and then with `Shift+Alt`. Each drag should leave only the new range.

If your desktop uses `Alt`-drag to move windows, check the system's window-move shortcut.

{% include guide-animation.html scene="selection" width="537" height="157" lang="en" alt="Creating a selection, adding with Shift, subtracting with Alt, previewing without modifiers, and replacing with Ctrl or Shift+Alt" %}

## Overwrite and insert

Press `Insert` in the hex view of a writable file to switch modes. Overwrite suits fixed-size fields. Insert shifts later bytes. The edit lock and resizing control under **View** affect which changes can proceed. If typing has no effect, check that the active file is writable, focus is in the hex view, and editing is unlocked.

## Operate on selected bytes

Before writing, verify the selected bytes with **Copy hex**, then work on a writable copy.

1. In a copy of the WingHexExplorer2 executable, select offsets `0x04` through `0x07` and use **Edit → Fill with zeros**. All four bytes should read `00` and the file must still begin with `7F 45 4C 46`.
2. Use **Copy hex** to put the selection on the clipboard as hex text. Use **Paste hex** to place pairs of hex digits at a target offset. Verify the edit mode and any length change after pasting.
3. If the range was wrong, undo the change and select again at the intended offset. Choose ordinary Copy or Copy hex according to what the destination application expects. [Editing and saving]({{ '/docs/en/user/edit-and-save/' | relative_url }})
