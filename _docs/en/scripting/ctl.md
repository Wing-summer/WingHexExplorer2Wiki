---
title: "Write and Undo"
permalink: /docs/en/scripting/ctl/
locale: en-US
translation_url: /docs/zh/scripting/ctl/
toc: true
sidebar:
  nav: guide-en
---

## Prepare a writable copy

Follow [Edit and Save]({{ '/docs/en/user/edit-and-save/' | relative_url }}) to export the four-byte `elf-signature.bin`. Open a writable copy, make it active, and unlock editing. The script uses `@s/analysis` to access the active document and checks the original signature before writing to offset `0x00`.

## Overwrite the byte and verify the result

```lua
local analysis = require("@s/analysis")

analysis.current(function(document)
    assert(document:read_bytes(0, 4) == "\x7FELF", "Expected the original ELF signature")
    analysis.transaction(document, "ELF signature", function()
        assert(document:write_bytes(0, "\xFF"), "Could not overwrite offset 0")
        assert(document:read_bytes(0, 1) == "\xFF", "Read-back failed")
    end)
    print("0x00: 7F -> FF")
end)
```

{% include screenshot.html id="script-edit-elf-en" alt="Script console showing byte 0x00 changed from 7F to FF" caption="The script overwrites one byte in the four-byte export and verifies it by reading it back" %}

## Verify undo and saving

1. In the hex pane, check for `FF 45 4C 46` and confirm the length is still four bytes.
2. Undo once in the main window. The original `7F 45 4C 46` should return. If the transaction callback raises an error, `analysis.transaction` rolls back the undo group.
3. Redo the change, save under a new name, and reopen the new file to verify the four bytes. The script writes to the active document. The save command writes it to disk.

When calling `ctl` directly to open documents, control editing, or manage undo groups, check the target handle and return values in the symbol table. For field-level write-back, see [Structure Parsing and Annotations]({{ '/docs/en/scripting/documents/' | relative_url }}).
