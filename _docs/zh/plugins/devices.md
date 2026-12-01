---
title: "设备插件"
permalink: /docs/zh/plugins/devices/
locale: zh-CN
translation_url: /docs/en/plugins/devices/
toc: true
sidebar:
  nav: guide-zh
---

## 用原生插件打开共享内存

1. 在匹配 SDK 的本地开发构建中启用源码仓库的 TestPlugin 和 ShareMemoryDrv。分别用 CMake 选项 `WINGHEX_BUILD_TEST_PLUGIN` 和 `WINGHEX_BUILD_SHARED_MEM_EXT` 构建这两个示例。 [TestPlugin 源码]({{ site.data.project.repository }}/tree/{{ site.data.project.source_ref }}/TestPlugin) · [ShareMemoryDrv 源码]({{ site.data.project.repository }}/tree/{{ site.data.project.source_ref }}/ShareMemoryDrv)
2. 在主窗口脚本控制台执行 `assert(TestPlugin.createTestShareMem("WingHexDemo"))`。
3. 选择 **文件 → 打开设备 → 共享内存**，输入 `WingHexDemo`。设备应显示 20 字节，解码列以 `WingSummer` 开头。右键十六进制区域，可查看 TestPlugin 注册的子菜单。
4. 先关闭设备文档，再退出测试实例。

{% include screenshot.html id="plugin-shared-memory-zh" alt="共享内存设备打开 WingHexDemo，十六进制视图和控制台核对 WingSummer 及 20 字节长度" %}

## 运行只读文件尾部示例

1. 复制发行源码的 `examples/plugins/device/` 目录，从完整编辑器打开 `device.wluaproj`，选择 **调试器 → 运行**。 [设备示例源码]({{ site.data.project.repository }}/tree/{{ site.data.project.source_ref }}/examples/plugins/device)
2. 回到主窗口，选择 **文件 → 打开设备 → File tail (Luau, read-only)**，选择 WingHexExplorer2 自身的可执行文件。设备文档显示原文件最后 4096 字节，可用普通文件视图跳到文件长度减 4096 的位置核对。
3. 关闭设备文档，再关闭插件项目。重新打开菜单，确认该开发设备已经卸载。

## 实现和测试自己的设备

- Luau 设备使用 `DevicePlugin`，在 `on_open_file` 返回设备对象并提供 `read`、`size`；随机访问提供 `seek`，可写设备还需实现 `write`。原生插件实现 `IWingDevice`，返回符合 SDK 契约的 `WingIODevice`。 [Luau 设备契约]({{ site.data.project.repository }}/blob/{{ site.data.project.source_ref }}/docs/luau-plugins.md#设备-io--device-io) · [原生设备接口]({{ site.data.project.sdk_repository }}/blob/{{ site.data.project.sdk_ref }}/iwingdevice.h)
- 用固定输入测试读到末尾、越界定位、关闭和重复打开。可写设备额外验证短写、错误后的已写入区间和长度约束。请先使用可丢弃样本。
- 对 Luau 示例，使用 `WingHexExplorer2 --package examples/plugins/device/device.wluaproj --bytecode -o device.wingdrv` 打包。原生插件使用 CMake 类型 `DEVDRV`。设备包按 `.wingdrv` 安装，在宿主设备菜单完成回归验证。

## 验证逻辑偏移的映射

八字节样本可验证没有截尾时的行为。再用一个 5000 字节的可丢弃文件，在原文件偏移 904 放入可识别的字节。打开末尾设备后，逻辑偏移 0 应显示同一个字节，设备长度为 4096，末尾对应原文件偏移 4999。关闭文档后再停止插件。

<figure>
  <a href="{{ '/assets/figures/plugins-devices-zh.svg' | relative_url }}">
    <img src="{{ '/assets/figures/plugins-devices-zh.svg' | relative_url }}" width="1260" height="348" loading="lazy" decoding="async" alt="原始文件, [0, 904) + [904, 5000), 5000 bytes. 文件尾设备, [0, 4096) maps to [904, 5000), 4096 bytes">
  </a>
  <figcaption>设备暴露尾部 4096 字节。设备偏移 0 对应原文件偏移 904</figcaption>
</figure>

## 从逻辑首字节检查定位

用一个带已知标记的 5000 字节测试文件。在普通文件视图分别记录偏移 904、920 和 4999 的字节。然后用只读文件尾设备打开同一文件，检查偏移 `0`、`0x10` 和 `0xFFF` 的值是否一一相同。设备应为 4096 字节，从 `0xFFF` 请求四字节只能读到一个字节，从 `0x1000` 读取应到达 EOF。

如果设备偏移 0 正确但跳转之后的结果错误，从 `seek` 记录逻辑位置，再核对 `read` 是否叠加窗口起点、是否按实际读出的字节数更新位置。关闭设备页后重新打开，应从独立的设备状态开始。
