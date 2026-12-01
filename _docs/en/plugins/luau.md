---
title: "Luau Plugins"
permalink: /docs/en/plugins/luau/
locale: en-US
translation_url: /docs/zh/plugins/luau/
toc: true
sidebar:
  nav: guide-en
---

## Run an ordinary plugin

1. Copy the entire `examples/plugins/hello/` directory from the release source. Open the script editor from the full host and open `hello.wluaproj`. Check the project kind and the `main.luau` entry. [Luau plugin example]({{ site.data.project.repository }}/tree/{{ site.data.project.source_ref }}/examples/plugins/hello)
2. Choose **Debugger → Run**. In the main window, open the **Byte inspector** tab and click **Inspect bytes**. The button should change to `3 bytes, 1 NUL`.
3. To inspect a callback, stop the development plugin, set a breakpoint in `init` or the click handler, and choose **Debug**. Use stepping and the variable view to inspect its state.
4. Close the project to unload the development plugin and confirm that its UI disappears. Confirm the unload if the host prompts after service calls.

{% include screenshot.html id="plugin-luau-ribbon-en" alt="The development Luau plugin's Byte inspector tab in the main window" caption="The ribbon button displays the result after the sample callback runs" %}

## Understand the entry point and package it

`require("@b/plugin")` supplies the current plugin's API, and the entry returns a plugin instance. Callbacks provide its name and description. `init` reports whether initialization succeeded, then the host collects and registers tools, events, and other capabilities. Ordinary scripts cannot import the plugin module.

From the source root, run:

```sh
WingHexExplorer2 --package examples/plugins/hello/hello.wluaproj -o hello.wingplg
```

Check that the package exists before testing installation. Configure the certificate under the host's distribution rules, protect the private key, and verify signatures and loading with the matching release. For packaging errors, read build output. For load failures, inspect the host log. [Luau plugin APIs]({{ site.data.project.repository }}/blob/{{ site.data.project.source_ref }}/docs/luau-plugins.md)

## Test the service separately from the button

An ordinary plugin can accept a service invocation without a ribbon click. Keep the loaded project running and execute the example in the host console. The result should contain `length = 3`, `zeros = 1` and `printable = 2`. If the button works but the service fails, check the manifest ID and exported service name. The [plugin internals article]({{ '/posts/plugin-calls/' | relative_url }}) illustrates both paths.

```lua
local qt = require("@b/qt")
local ok, result = service.invoke_service(
    "LuauByteInspector", "byte_summary",
    qt.QMetaType.new(qt.QMetaType.Type.QVariant), {"A\0B"})
assert(ok)
print(result)
```

## Verify the service with two inputs

Keep the plugin ID and `QVariant` return type in the console call. Send `"A\0B"` first, then change the sole argument to `"AB"`. The second call should return `length=2`, `zeros=0`, and `printable=2`. The ribbon button uses a fixed three-byte sample, so changing the console argument leaves the button's result the same.

Temporarily use an unknown service name and confirm that the success flag reports the failed lookup. Restore the name, set a breakpoint in the exported function in `main.luau`, and start a fresh debug session. Invoke it from the host console and inspect the caller information, `bytes`, and the returned table. Stop the development project and check that its ribbon entry disappears.
