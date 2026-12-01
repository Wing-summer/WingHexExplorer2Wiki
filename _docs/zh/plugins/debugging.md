---
title: "插件调试"
permalink: /docs/zh/plugins/debugging/
locale: zh-CN
translation_url: /docs/en/plugins/debugging/
toc: true
sidebar:
  nav: guide-zh
---

## 调试原生插件

1. 使用与宿主兼容的工具链构建插件并保留调试符号。准备独立的开发安装和测试数据。
2. 将插件部署到该安装的对应目录，在插件设置中启用 ID。用 IDE 启动或附加到宿主进程，给 `init` 和一个由用户操作触发的回调设置断点。
3. 启动宿主并观察 `init`。检查设置对象、资源路径、返回值。触发插件命令并核对回调中的文档、偏移和参数。正常退出时检查清理流程。

## 跟踪 TestPlugin 读取 ELF 签名

按 [C++ 插件教程]({{ '/docs/zh/plugins/cpp/' | relative_url }})准备带调试符号的宿主和 TestPlugin，确认调试器已加载所运行二进制的符号。打开 Linux 可执行文件，在 **TestPlugin → 测试 → 读取器** 中填写偏移 0、长度 4，点击 **ByteArray**。

| 断点 | 到达后检查 |
| --- | --- |
| `ReaderTestForm::readByteArray()` | 两个控件分别传入 0 和 4。 |
| `IWingPluginCallsOp::readBytes()` | 单步越过 `SETUP_CALL_CONTEXT`，确认 `m.isValid()`，签名带有宿主的首个发送者参数。 |
| `PluginSystem::readBytes()` | `sender` 是 TestPlugin。单步进入 `pluginCurrentEditor()`，确认所选页与打开的 ELF 文件一致。 |
| `EditorView::readBytes()` | 检查偏移、长度和返回数据。回到插件，窗口应显示 `7f 45 4c 46`。 |

如果宏后 `m` 无效，查看 `[InvokeCall]` 日志和宿主 SDK 是否匹配。如果进入了宿主槽却没有正确的浏览页，检查插件文档句柄。还可在已知文件尾部重复读取，确认调用方检查了实际返回长度。 [宏和 Qt 派发实现]({{ '/posts/plugin-calls/' | relative_url }})

## 调试 Luau 插件

从完整编辑器打开插件的 `.wluaproj`。在入口或需要检查的插件回调处设断点，启动 **调试**。在主窗口触发插件操作，检查变量和调用栈。暂停时若要继续调试已修改的源码，停止当前会话后重新启动，执行快照与新源码才能一致。设备插件会话结束前先关闭测试设备文档。 [Luau 插件运行示例]({{ '/docs/zh/plugins/luau/' | relative_url }})

{% include screenshot.html id="script-project-debug-zh" alt="Luau 调试器停在断点，显示局部变量和调用栈" caption="调试器暂停后，通过调用栈确认进入了哪个函数，再核对该帧的局部变量" %}

## 按故障阶段定位

- **未发现。** 检查普通与设备插件的存放目录、后缀及文件权限。
- **发现但加载失败。** 在宿主日志按 ID 查找状态。先核对 SDK、平台架构、依赖、启用状态及信任配置。
- **加载后调用失败。** 用最小的输入复现，检查回调实际注册的名称、目标文档有效性和签名。报告中附宿主版本、插件类型和第一条相关错误。

## 定位失败的调用

先在开发安装用已知可用的样例验证装载流程，再换为待调试产物。初始化断点未命中时先检查发现、信任和二进制兼容性。初始化命中但操作断点未命中时，核对实际注册的回调与触发位置。复测时每次只改动一个输入，记录首个未命中的断点或报错位置。

<figure>
  <a href="{{ '/assets/figures/plugins-debugging-zh.svg' | relative_url }}">
    <img src="{{ '/assets/figures/plugins-debugging-zh.svg' | relative_url }}" width="1260" height="462" loading="lazy" decoding="async" alt="首次装载, inspect plugin ID and logs, did the initialization run?. 操作回调, invoke one known action, did the callback return?. 正常卸载, close the test document, did the registered entry disappear?">
  </a>
  <figcaption>调试时分别核对初始化是否执行、回调是否返回，以及卸载后入口是否消失</figcaption>
</figure>
