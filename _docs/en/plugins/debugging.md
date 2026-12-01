---
title: "Plugin Debugging"
permalink: /docs/en/plugins/debugging/
locale: en-US
translation_url: /docs/zh/plugins/debugging/
toc: true
sidebar:
  nav: guide-en
---

## Debug a native plugin

1. Build with a host-compatible toolchain and retain debug symbols. Use a separate development installation and test data.
2. Deploy the plugin to the relevant folder and enable its ID in plugin settings. Launch or attach to the host from an IDE. Set breakpoints in `init` and in a callback triggered by a user action.
3. Start the host and inspect `init`, including the settings object, resource paths, and return value. Trigger the plugin action and inspect the callback's document, offset, and arguments. Check cleanup on normal shutdown.

## Trace TestPlugin's ELF signature read

Prepare the host and TestPlugin with debug symbols as described in [C++ Plugins]({{ '/docs/en/plugins/cpp/' | relative_url }}). Confirm that the debugger loaded symbols for the binaries you are running. Open the Linux executable in the host. In **TestPlugin → Test → Reader**, enter offset 0 and length 4, then click **ByteArray**.

| Breakpoint | What to inspect |
| --- | --- |
| `ReaderTestForm::readByteArray()` | The two controls supply 0 and 4. |
| `IWingPluginCallsOp::readBytes()` | Step over `SETUP_CALL_CONTEXT`. Check `m.isValid()` and the additional sender parameter on the host method. |
| `PluginSystem::readBytes()` | `sender` is TestPlugin. Step into `pluginCurrentEditor()` and confirm that it resolves to the open ELF file. |
| `EditorView::readBytes()` | Inspect the offset, count and returned bytes. The plugin window should show `7f 45 4c 46`. |

If `m` is invalid after the macro, check the `[InvokeCall]` log and SDK compatibility. If the host slot runs but selects the wrong page, inspect the plugin's document handle. Repeat the read at the end of a known file to verify that the caller handles a short result.

## Debug a Luau plugin

Open the plugin's `.wluaproj` from the full editor. Set a breakpoint in its entry or a callback and choose **Debug**. Trigger the action in the main window and inspect variables and the call stack. If you edit the source while paused, restart the session to run a snapshot of the updated source. Close test device documents before ending a device plugin session. [Luau plugin example]({{ '/docs/en/plugins/luau/' | relative_url }})

{% include screenshot.html id="script-project-debug-en" alt="Luau debugger paused with local variables and the call stack visible" caption="At a breakpoint, use the call stack to identify the function and inspect the selected frame’s locals" %}

## Locate the failing stage

- **Discovery.** Check the directory, extension, and access permissions for the plugin kind.
- **Loading.** Look up the ID in the host log. Verify SDK, target architecture, dependencies, enablement, and trust configuration.
- **Invocation.** Reproduce with the smallest input and check the registered name, document validity, and signature. Include the host version, plugin kind, and first relevant error in a report.

## Find the failing call

Verify the loading process with a known example before switching to the artifact under test. If the initialization breakpoint never hits, check discovery, trust and binary compatibility first. If initialization hits and the action does not, verify which handler was registered and how it was triggered. Change one input at a time to identify which step caused the failure.

<figure>
  <a href="{{ '/assets/figures/plugins-debugging-en.svg' | relative_url }}">
    <img src="{{ '/assets/figures/plugins-debugging-en.svg' | relative_url }}" width="1260" height="462" loading="lazy" decoding="async" alt="First load, inspect plugin ID and logs, did the initialization run?. Action callback, invoke one known action, did the callback return?. Normal unload, close the test document, did the registered entry disappear?">
  </a>
  <figcaption>Check that initialization runs, the callback returns, and the registered entry disappears on unload</figcaption>
</figure>
