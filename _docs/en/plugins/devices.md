---
title: "Device Plugins"
permalink: /docs/en/plugins/devices/
locale: en-US
translation_url: /docs/zh/plugins/devices/
toc: true
sidebar:
  nav: guide-en
---

## Open shared memory with native plugins

1. Enable TestPlugin and ShareMemoryDrv in a local development build with the matching SDK. Build them using the CMake options `WINGHEX_BUILD_TEST_PLUGIN` and `WINGHEX_BUILD_SHARED_MEM_EXT`, respectively. [TestPlugin source]({{ site.data.project.repository }}/tree/{{ site.data.project.source_ref }}/TestPlugin) · [ShareMemoryDrv source]({{ site.data.project.repository }}/tree/{{ site.data.project.source_ref }}/ShareMemoryDrv)
2. In the main window's script console, run `assert(TestPlugin.createTestShareMem("WingHexDemo"))`.
3. Choose **File → Open device → Shared memory** and enter `WingHexDemo`. The device should show 20 bytes, with `WingSummer` at the start of the decoded text. Right-click the hex view to see the submenu registered by TestPlugin.
4. Close the device document before exiting the test instance.

{% include screenshot.html id="plugin-shared-memory-en" alt="The WingHexDemo shared memory document shows WingSummer, and the console verifies a length of 20 bytes" %}

## Run the read-only file-tail example

1. Copy `examples/plugins/device/` from the release source. From the full editor, open `device.wluaproj` in the script editor and choose **Debugger → Run**. [Device example source]({{ site.data.project.repository }}/tree/{{ site.data.project.source_ref }}/examples/plugins/device)
2. Return to the main window and use **File → Open device → File tail (Luau, read-only)** and select the WingHexExplorer2 executable. The device shows the last 4096 bytes. To verify the mapping in the regular file view, jump to the file length minus 4096.
3. Close the device document, then the plugin project. Reopen the device menu and check that the development device has been unloaded.

## Implement and test a device

- A Luau device uses `DevicePlugin` and returns a device object from `on_open_file`. Supply `read` and `size`, plus `seek` for random access and `write` for writable devices. Native plugins implement `IWingDevice` and return a `WingIODevice` that follows the SDK contract. [Luau device contract]({{ site.data.project.repository }}/blob/{{ site.data.project.source_ref }}/docs/luau-plugins.md#设备-io--device-io) · [Native device interface]({{ site.data.project.sdk_repository }}/blob/{{ site.data.project.sdk_ref }}/iwingdevice.h)
- Test end-of-file reads, out-of-range seeks, closing, and reopening with fixed input. For writable devices, also test short writes, partial data after errors, and size constraints. Start with a disposable fixture.
- Package the Luau example with `WingHexExplorer2 --package examples/plugins/device/device.wluaproj --bytecode -o device.wingdrv`. Use CMake type `DEVDRV` for a native device. Install the `.wingdrv` and validate it from the host's device menu.

## Verify logical offset mapping

The eight-byte sample covers the case where no truncation is needed. In a disposable 5000-byte file, put a recognizable byte at source offset 904. Open the tail device. Its logical byte 0 should match that byte, its length should be 4096, and its final byte should map to source offset 4999. Close the document before stopping the plugin.

<figure>
  <a href="{{ '/assets/figures/plugins-devices-en.svg' | relative_url }}">
    <img src="{{ '/assets/figures/plugins-devices-en.svg' | relative_url }}" width="1260" height="348" loading="lazy" decoding="async" alt="Source file, [0, 904) + [904, 5000), 5000 bytes. Tail device, [0, 4096) maps to [904, 5000), 4096 bytes">
  </a>
  <figcaption>The device exposes the last 4,096 bytes. Device offset 0 maps to offset 904 in the original file</figcaption>
</figure>

## Check seeks against known source offsets

Use a 5,000-byte test file with known marks. In the regular file view, record the bytes at offsets 904, 920, and 4,999. Open the same input with the read-only file-tail device. Its offsets `0`, `0x10`, and `0xFFF` should match those bytes respectively. Its logical length should be 4,096. A four-byte read at `0xFFF` can return only one byte. A read at `0x1000` should reach EOF.

If offset 0 matches and a later seek does not, log the logical position passed to `seek`. Check that `read` adds the window start and advances the position by the actual count returned. Close and reopen the device page to verify that it begins with fresh per-instance state.
