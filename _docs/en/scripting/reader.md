---
title: "Read Documents"
permalink: /docs/en/scripting/reader/
locale: en-US
translation_url: /docs/zh/scripting/reader/
toc: true
sidebar:
  nav: guide-en
---

## Read the ELF header field by field

On Linux, [open WingHexExplorer2 itself]({{ '/docs/en/user/quick-start/' | relative_url }}) and make the executable the active document. Run this example in the full-mode script editor. Offsets are zero-based and the second argument counts bytes. Check the signature before reading the adjacent class field.

```lua
local analysis = require("@s/analysis")
local bytes = require("@s/bytes")

analysis.current(function(document)
    local magic = document:read_bytes(0, 4)
    assert(magic == "\x7FELF", "Expected an ELF header")

    local class = document:read_bytes(4, 1)
    assert(#class == 1, "Missing EI_CLASS")
    print("EI_MAG   " .. bytes.to_hex(magic) .. "\n"
        .. "EI_CLASS " .. bytes.to_hex(class))
end)
```

{% include screenshot.html id="script-read-elf-en" alt="Hex document and console output for EI_MAG and EI_CLASS" caption="Read the four-byte signature at 0x00 and the class byte at 0x04 as separate fields" %}

| File offset | Field | Read length | Example output |
| --- | --- | --- | --- |
| `0x00` | `EI_MAG` | 4 bytes | `7f454c46` |
| `0x04` | `EI_CLASS` | 1 byte | `02` (ELF64) |

## Select a document and scope access

`current` from `@s/analysis` exposes the active document for the duration of the callback. When processing several inputs, use `open_file`, `open_workspace`, or `open_ext` from `@s/hexdoc` to select a document explicitly. Process one document in each synchronous `use` callback. Repeated opens of the same document can share a handle within an execution context. `close_handle()` releases that handle, while `close()` requests that the document close.

`reader.is_file_opened(handle)` and `reader.opened_files()` query the current execution context. `reader.all_opened_files()` queries the pages open in the host. The order of either list is unspecified.

## Validate short reads and input format

Make the four-byte signature export from the editing guide active and rerun the reader. The signature check passes, and the read at `0x04` should report `Missing EI_CLASS`. Check the returned length before converting a field. For multibyte values, take byte order from the file format header. Continue with [Structure Parsing and Annotations]({{ '/docs/en/scripting/documents/' | relative_url }}).
