---
title: "First Luau Script"
permalink: /docs/en/scripting/quick-start/
locale: en-US
translation_url: /docs/zh/scripting/quick-start/
toc: true
sidebar:
  nav: guide-en
---

## Run a script in the editor

1. Open the full editor and choose **Script → Script editor**. If the Script tab is missing, enable scripting in application settings and restart if prompted.
2. Create an editor tab, enter the following line, and save it as `hello.luau`. You can also open the [sample script]({{ '/assets/examples/hello.luau' | relative_url }}) directly.

   ```lua
   print("Hello from WingHexExplorer2")
   ```

3. Choose **Debugger → Run** and look for `Hello from WingHexExplorer2` in script output. Close any active project first, since **Run** targets the project entry while a project is open.

{% include screenshot.html id="script-first-run-en" alt="The script editor showing hello.luau and its output" %}

## Read the active document

In the main window, [open WingHexExplorer2 itself]({{ '/docs/en/user/quick-start/' | relative_url }}) and make it the active document. Open [read-header.luau]({{ '/assets/examples/read-header.luau' | relative_url }}) in the script editor and run it.

```lua
local analysis = require("@s/analysis")
local bytes = require("@s/bytes")

analysis.current(function(document)
    local magic = document:read_bytes(0, 4)
    assert(magic == "\x7FELF", "Open the Linux WingHexExplorer2 executable")
    print("Header: " .. bytes.to_hex(magic))
end)
```

The console should print `Header: 7f454c46`. `analysis.current` acquires the active document for the callback and releases access afterward. If the greeting works and reading fails, check that the main window’s active tab is the Linux executable. Open another file format and rerun to verify the signature check rejects the input. Continue with [Read Documents]({{ '/docs/en/scripting/reader/' | relative_url }}). [Official Luau syntax](https://luau.org/syntax/) · [Luau standard library](https://luau.org/library/)
