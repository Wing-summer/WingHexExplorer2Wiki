---
title: "Script UI and Utilities"
permalink: /docs/en/scripting/ui-and-utilities/
locale: en-US
translation_url: /docs/zh/scripting/ui-and-utilities/
toc: true
sidebar:
  nav: guide-en
---

## Use Qt UI from a graphical script

`@b/qt` provides the Qt bindings. Run this example in the full-mode script console and check the message title, text, and confirmation button.

```lua
local qt = require("@b/qt")
qt.QMessageBox.information(nil, "Header check", "ELF signature: 7F 45 4C 46")
```

{% include screenshot.html id="script-qt-message-en" alt="Qt message box displaying the ELF file signature" caption="The graphical script displays the file signature through QMessageBox" %}

This standalone example uses no parent widget. For a plugin that already owns a window, pass that window as the parent to the dialog. Use the symbol table to check the overloads and return types for `QInputDialog` and `QFileDialog`.

## Select an output or conversion API

- Use script output or logs for operation details. In a GUI, use `toast` for short feedback. For headless tasks, use standard output and standard error.
- Use `qt.QClipboard` to access the clipboard. To copy byte selections as a C/C++ array, see the official example. [Copy-selection example]({{ site.data.project.repository }}/blob/{{ site.data.project.source_ref }}/examples/copyascarray.luau)
- The host provides JSON, CBOR, XML, hashing, and filesystem modules. Choose text or binary representations according to the signature. Keep GUI interactions in a separate entry point if the same task also runs in batch mode. [Module index]({{ '/docs/en/scripting/modules/' | relative_url }})

## Test the file-picker interaction

Test the dialog with a sample whose result is known. On selection, confirm the returned path before passing it to the analysis function. Invoke it again and cancel. All processing that depends on the path should stop. Have the analysis return data independently so you can verify it in script output with the same sample.

<figure>
  <a href="{{ '/assets/figures/scripting-ui-and-utilities-en.svg' | relative_url }}">
    <img src="{{ '/assets/figures/scripting-ui-and-utilities-en.svg' | relative_url }}" width="1260" height="348" loading="lazy" decoding="async" alt="File selected, path returned, validate, then analyze. Selection cancelled, no path, return to the caller">
  </a>
  <figcaption>Validate the returned path when a file is selected. If the picker is canceled, return to the caller</figcaption>
</figure>
