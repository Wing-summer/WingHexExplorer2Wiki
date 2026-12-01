---
title: "C++ Plugins"
permalink: /docs/en/plugins/cpp/
locale: en-US
translation_url: /docs/zh/plugins/cpp/
toc: true
sidebar:
  nav: guide-en
---

## Prepare the toolchain and example

Use the Qt version, compiler, and target architecture required by the host release. Check out that release's source and initialize its SDK submodule. The example uses the host's CMake helper and SDK. Check its headers and the host settings for the exact SDK number. [SDK header]({{ site.data.project.sdk_repository }}/blob/{{ site.data.project.sdk_ref }}/iwingplugin.h)

Save these three files to one directory:

- [CMakeLists.txt]({{ '/assets/examples/cpp-plugin/CMakeLists.txt' | relative_url }}) calls the host's `add_wing_plugin` helper to build an ordinary plugin.
- [HelloWingPlugin.cpp]({{ '/assets/examples/cpp-plugin/HelloWingPlugin.cpp' | relative_url }}) inherits `IWingPlugin` and implements initialization, unload, name, and description.
- [HelloWingPlugin.json]({{ '/assets/examples/cpp-plugin/HelloWingPlugin.json' | relative_url }}) supplies Qt metadata with a stable ID, SDK number, and version.

## Build and check the result

Run these commands from that directory, substituting the source checkout path:

```sh
cmake -S . -B build -DWINGHEX_SOURCE=/path/to/WingHexExplorer2 -DCMAKE_BUILD_TYPE=Release
cmake --build build --config Release
```

Look for `HelloWingPlugin.wingplg`. Multi-config generators typically put it in `build/Release/`. Follow the [installation guide]({{ '/docs/en/user/plugins/' | relative_url }}) to place it in a trusted location, enable the ID `HelloWingPlugin`, and check that **Hello Wing Plugin** loads. The minimal example implements the lifecycle. For Ribbon actions, menus, and document interfaces, explore the matching `TestPlugin` source one feature at a time. [Native plugin example]({{ site.data.project.repository }}/tree/{{ site.data.project.source_ref }}/TestPlugin)

{% include screenshot.html id="plugin-native-device-en" alt="TestPlugin panel alongside a hex document" caption="The native TestPlugin registers actions and provides a docked panel for its test functions" %}

For an SDK mismatch, rebuild against the same release source. For Qt load failures, check ABI compatibility, architecture, and runtime libraries. When distributing the plugin, verify dependencies and signatures on the target platform and document the host version, SDK, and installation steps.

## Check the entry and metadata

Open the example JSON and C++ source, confirm that the metadata reference points to the intended file and check the artifact extension. If the old description is still shown, look for an earlier binary with the same ID in that installation. With a debugger, verify that successful loading reaches initialization, then exit normally to check unloading.

<figure>
  <a href="{{ '/assets/figures/plugins-cpp-en.svg' | relative_url }}">
    <img src="{{ '/assets/figures/plugins-cpp-en.svg' | relative_url }}" width="1260" height="462" loading="lazy" decoding="async" alt="Plugin declaration, HelloWingPlugin.json, ID + SDK + version. Plugin implementation, HelloWingPlugin.cpp, init + unload + description. Host loading, HelloWingPlugin.wingplg, plugin manager">
  </a>
  <figcaption>The metadata declares the ID, SDK, and version. The host loads the implementation from the resulting .wingplg</figcaption>
</figure>

## Verify a host call with TestPlugin

The minimal example checks loading and initialization. For a document API test, enable `WINGHEX_BUILD_TEST_PLUGIN` when configuring the matching host source, build TestPlugin, and enable it in the development host. Open the Linux WingHexExplorer2 executable as a document. Choose **TestPlugin → Test**, switch to **Reader**, set offset to 0 and length to 4, then click **ByteArray**. Expect `[ReadByteArray] 7f 45 4c 46`.

When using `readBytes()` in your own plugin, check the document and the actual length returned. A missing page, an expired target, or a read near the end of the file can leave fewer bytes than expected. Use the SDK's `WingHexDocument` and its `use()` scope to hold a specific target for an operation. [Debug the call step by step]({{ '/docs/en/plugins/debugging/' | relative_url }})
