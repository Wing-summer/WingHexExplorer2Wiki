---
title: "Plugin Lifecycle"
permalink: /docs/en/plugins/lifecycle-and-api/
locale: en-US
translation_url: /docs/zh/plugins/lifecycle-and-api/
toc: true
sidebar:
  nav: guide-en
---

## Register capabilities at the appropriate stage

| Stage | Plugin responsibility |
| --- | --- |
| Initialization | Read plugin settings, verify required resources, and prepare runtime state. Report failure if initialization cannot complete. |
| Host registration | Declare UI contributions, events, or services through the interface for the plugin kind. Native ordinary plugins subscribe through `registeredEvents()`. |
| Callbacks and services | Verify that the required document is still live and return the expected result. Synchronous Luau callbacks complete in the current invocation. |
| Unload | Stop plugin-owned activity, release resources it manages, and save settings where applicable. Close open device documents before unloading their device plugin. |

Ordinary plugins can contribute Ribbon buttons, hex context menus, docks, and settings pages. Create a fresh instance for each editor view when registering document-specific UI. Test the full editor and any standalone modes the plugin claims to support. Available UI entry points depend on the host mode.

{% include screenshot.html id="plugin-native-device-en" alt="TestPlugin dockable test window" caption="TestPlugin registers native actions and exposes its interface in a dockable window" %}

## Expose native APIs to Luau

In a native plugin's `onRegisterScriptObj`, use the same `ScopeBuilder` to register runtime objects and `.d.luau` definitions. The declaration's global name must match the actual plugin ID. Run a call to verify the return value, then check signature completion and definition navigation. For missing completion on a working call, check that the file was submitted during registration, that the resource path is readable, and that the signature matches runtime behavior. [SDK definition guide]({{ site.data.project.sdk_repository }}/blob/{{ site.data.project.sdk_ref }}/docs/luau-script-definitions.md)

Luau plugins can export services at entry or during initialization. Call the byte-statistics service from the ordinary plugin example in the host console and verify the length, zero-byte, and printable-byte counts. [Service example]({{ site.data.project.repository }}/blob/{{ site.data.project.source_ref }}/examples/plugins/README.md) · [Plugin dispatch article (Chinese)]({{ '/posts/plugin-calls/' | relative_url }})

### Verify a C++ binding

In `onRegisterScriptObj()`, TestPlugin uses `scope.addFunction("testAdd", ...)` to register two integer parameters and `scope.addDefinitionFile()` to submit its embedded `testplugin.d.luau`. Enable the plugin and run `assert(TestPlugin.testAdd(2, 3) == 5)` in the full application's console. Then type `TestPlugin.` in the script editor and check completion and the signature for `testAdd`. If the call succeeds and completion is missing, inspect the resource prefix, definition file path, and global plugin ID. [TestPlugin implementation and definitions]({{ site.data.project.repository }}/tree/{{ site.data.project.source_ref }}/TestPlugin)

## Verify initialization, invocation and cleanup

Choose one observable resource such as a regular plugin's ribbon action. Check that it appears after startup, invoke it once and record arguments and results, then confirm it disappears on stop. For an interface exposed to Luau, also check declarations in the editor and make an actual call to distinguish editor hints from runtime behavior.

<figure>
  <a href="{{ '/assets/figures/plugins-lifecycle-and-api-en.svg' | relative_url }}">
    <img src="{{ '/assets/figures/plugins-lifecycle-and-api-en.svg' | relative_url }}" width="1260" height="348" loading="lazy" decoding="async" alt="Lifecycle, load &gt; init &gt; register, callback &gt; unload. Script interface, runtime registration, editor type declaration">
  </a>
  <figcaption>Plugins register entry points during initialization. Runtime script bindings and editor type declarations must agree</figcaption>
</figure>

## Exercise the same action on two documents

Create controls and actions during initialization and return them from the matching registration hook. Acquire the current document inside the button callback. Open the WingHexExplorer2 ELF executable and a separate four-byte export of its signature. Read offset 0 in both pages, then read offset 4. The executable still has an `EI_CLASS` field, whereas the export has reached EOF. Close both test pages and invoke the action again to check how it handles an unavailable document.

When one action must keep reading or writing the same document, hold a `WingHexDocument::use()` scope for those operations. This selects one document context even if other windows show the same name. Set separate breakpoints for initialization, registration, and the action to verify their order.
