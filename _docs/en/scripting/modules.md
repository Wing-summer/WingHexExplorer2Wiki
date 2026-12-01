---
title: "Luau Modules"
permalink: /docs/en/scripting/modules/
locale: en-US
translation_url: /docs/zh/scripting/modules/
toc: true
sidebar:
  nav: guide-en
---

## Choose an import form

| Form | Purpose and examples |
| --- | --- |
| `require("./parser")` | Load a project module relative to the script. Keep the paths consistent when packaging. |
| `require("@s/binary")` | Use Luau modules shipped with the host, such as `binary`, `analysis`, and `bundle`. |
| `require("@b/qt")` | Select a host builtin explicitly, such as the Qt bindings. |
| `reader`, `ctl`, `hex` | Host globals for document reading, control, and related types. |

Static imports influence which files enter the bundle. For project aliases or dynamic imports, verify the project's configuration and declare dynamic modules where needed. Check that analysis and execution both resolve the dependency.

## Preserve the meaning of text, bytes, and integers

A Luau `string` can hold binary data with embedded zero bytes. If a Qt text API expects `ustring`, follow its text conversion signature and retain the original bytes for comparison. Qt buffers may use `bytearray`. For large offsets and sizes, `int64` and `uint64` preserve integers outside the exact range of Luau's `number`.

## Look up signatures and overloads

Use the editor's symbol catalog, check the version's installed `luaudef` definitions, and inspect signatures in the editor. Check the installed version’s constructor signature and use colon calls for instance methods. [Public host modules]({{ site.data.project.repository }}/blob/{{ site.data.project.source_ref }}/docs/luau-modules.md) · [Official Luau syntax](https://luau.org/syntax/) · [Luau standard library](https://luau.org/library/)

{% include screenshot.html id="script-project-symbols-en" alt="Script editor symbol table with modules and their members" caption="Expand a module in the symbol table and inspect the declaration of the member you intend to call" %}

## Diagnose an import in context

Reduce the script to one module import and a reproducible output. Record whether it runs as a standalone script, plugin or headless task. If the module loads but a method fails, compare its parameter and result types and check byte-string lengths. Use representations that preserve embedded NULs and integers exceeding Luau number precision.

<figure>
  <a href="{{ '/assets/figures/scripting-modules-en.svg' | relative_url }}">
    <img src="{{ '/assets/figures/scripting-modules-en.svg' | relative_url }}" width="1260" height="462" loading="lazy" decoding="async" alt="Project module, require(&quot;./lib/example&quot;), resolve relative to the caller. Standard module, require(&quot;@s/analysis&quot;), deployed with the application. Host binding, require(&quot;@b/winghex&quot;), check the execution context">
  </a>
  <figcaption>Relative paths resolve from the caller. Standard modules and host bindings use their own import prefixes</figcaption>
</figure>

## Isolate a project import

Next to the project entry point, create `parser.luau` containing `return { signature = "7f454c46" }`. Use the following code in the entry point. It should print `7f454c46`. If it works from source but the package cannot find the module, compare the static relative path with the module inventory in the package. Moving the call to another directory changes the path it resolves.

```lua
local parser = require("./parser")
assert(parser.signature == "7f454c46", "Unexpected parser module")
print(parser.signature)
```
