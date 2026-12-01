---
title: "Plugin Development Setup"
permalink: /docs/en/plugins/environment/
locale: en-US
translation_url: /docs/zh/plugins/environment/
toc: true
sidebar:
  nav: guide-en
---

## Choose a plugin type

| Project | Output | Interface and data boundary |
| --- | --- | --- |
| Native ordinary plugin | `.wingplg` library | Implements `IWingPlugin` to register menus, panels, or events. |
| Luau ordinary plugin | `.wingplg` bundle | The `.wluaproj` kind is `plugin`, and the entry returns a plugin object. |
| Native device plugin | `.wingdrv` library | Implements `IWingDevice` to provide a data device to the explorer. |
| Luau device plugin | `.wingdrv` bundle | The `.wluaproj` kind is `device`, and the plugin implements device callbacks. |

A device plugin supplies a data source. Use an ordinary plugin to add an analysis view for an already open document. A standalone script runs directly from the script editor.

## Match the host version

1. Record the application, Qt, and plugin SDK versions under **Settings → Application → General**. Match them to the intended release and source tag.
2. For C++, use a compatible Qt version, compiler, runtime, and target architecture. Check out the release source and initialize the `WingPlugin` submodule. Use the example CMake project to check SDK linkage and retain symbols for debugging the target package.
3. For Luau, open the project in the target host's script editor. Check the public API against its symbol catalog and type definitions. Test that ordinary and device projects can access the host APIs for their respective plugin kinds.

[Minimal C++ plugin]({{ '/docs/en/plugins/cpp/' | relative_url }}) · [Luau plugins]({{ '/docs/en/plugins/luau/' | relative_url }}) · [SDK version declaration]({{ site.data.project.sdk_repository }}/blob/{{ site.data.project.sdk_ref }}/wingplugin_global.h)

{% include screenshot.html id="user-about-en" alt="About dialog showing WingHexExplorer version 3.0.0" caption="Identify the running host and use the SDK from its matching source revision" %}

## Establish a reproducible build

In the host source directory, run `git submodule update --init --recursive`, then record the SDK commit with `git submodule status WingPlugin`. Match CMake's Qt path, compiler and target architecture to the host you will test. Configure a new build directory when changing Qt or the compiler so cached values cannot select an earlier toolchain.

Build and load the minimal plugin first. Record the full artifact path and the ID shown in Plugin Management. Use distinct output directories for Debug, Release or different SDK versions. If the new version is missing, confirm which installation and user data directories the host scans, then look for an older file with the same ID.

<figure>
  <a href="{{ '/assets/figures/plugins-environment-en.svg' | relative_url }}">
    <img src="{{ '/assets/figures/plugins-environment-en.svg' | relative_url }}" width="1260" height="348" loading="lazy" decoding="async" alt="Regular plugin, ribbon / events / service, .wingplg. Device plugin, byte source / device I/O, .wingdrv">
  </a>
  <figcaption>A .wingplg registers tools or services. A .wingdrv provides a byte source</figcaption>
</figure>
