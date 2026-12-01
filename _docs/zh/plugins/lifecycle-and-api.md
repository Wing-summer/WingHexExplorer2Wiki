---
title: "插件生命周期"
permalink: /docs/zh/plugins/lifecycle-and-api/
locale: zh-CN
translation_url: /docs/en/plugins/lifecycle-and-api/
toc: true
sidebar:
  nav: guide-zh
---

## 在正确的阶段注册能力

| 阶段 | 插件职责 |
| --- | --- |
| 初始化 | 读取插件设置、检查必需资源、准备本次运行状态。初始化失败时返回失败结果，便于宿主报告。 |
| 宿主注册 | 根据普通或设备插件的接口声明界面、事件或服务。原生普通插件可用 `registeredEvents()` 订阅事件。 |
| 回调与服务 | 验证所需文档仍有效，按约定返回值。同步 Luau 回调应在本次调用中完成。 |
| 卸载 | 停止插件发起的活动、解绑插件管理的资源，并在适用时保存设置。卸载设备插件前先处理打开的设备文档。 |

普通插件可提供功能区按钮、十六进制右键菜单、停靠面板和设置页。注册文档专属界面时，为每个编辑视图创建自己的实例。插件应分别测试完整编辑器和它声明支持的独立模式。独立或无头模式中可用的界面入口取决于宿主。

{% include screenshot.html id="plugin-native-device-zh" alt="TestPlugin 提供可停靠的测试窗口" caption="TestPlugin 将原生操作注册给宿主，并通过可停靠的窗口提供交互" %}

## 公开原生接口给 Luau

在原生插件的 `onRegisterScriptObj` 中用同一个 `ScopeBuilder` 注册运行时对象和 `.d.luau` 定义。声明中的全局名称应与实际插件 ID 一致。运行一个调用验证返回值，再在脚本编辑器核对签名补全和定义定位。若运行成功但编辑器缺少补全，检查定义是否在注册阶段提交、资源路径可读以及签名与运行时一致。 [SDK 定义文件指南]({{ site.data.project.sdk_repository }}/blob/{{ site.data.project.sdk_ref }}/docs/luau-script-definitions.md)

Luau 插件可在入口或初始化阶段导出服务。可以从宿主控制台调用普通插件示例的字节统计服务，核对长度、零字节和可打印字节的统计结果。 [服务示例]({{ site.data.project.repository }}/blob/{{ site.data.project.source_ref }}/examples/plugins/README.md) · [插件调用原理]({{ '/posts/plugin-calls/' | relative_url }})

### 核对一个 C++ 绑定

TestPlugin 在 `onRegisterScriptObj()` 中用 `scope.addFunction("testAdd", ...)` 注册两个整数参数，并通过 `scope.addDefinitionFile()` 提交资源中的 `testplugin.d.luau`。启用插件后，在完整宿主的控制台执行 `assert(TestPlugin.testAdd(2, 3) == 5)`。再到脚本编辑器键入 `TestPlugin.`，查看 `testAdd` 的补全及签名。调用成功但缺少补全时，检查资源前缀、定义文件路径和全局插件 ID。 [TestPlugin 的实现和定义]({{ site.data.project.repository }}/tree/{{ site.data.project.source_ref }}/TestPlugin)

## 验证初始化、调用和卸载

启动宿主，确认插件按钮已注册。点击按钮，检查回调收到的参数和返回值。卸载插件后，确认按钮已经移除。若 Luau 调用成功而编辑器没有补全，检查类型声明的注册位置。

<figure>
  <a href="{{ '/assets/figures/plugins-lifecycle-and-api-zh.svg' | relative_url }}">
    <img src="{{ '/assets/figures/plugins-lifecycle-and-api-zh.svg' | relative_url }}" width="1260" height="348" loading="lazy" decoding="async" alt="生命周期, load &gt; init &gt; register, callback &gt; unload. 脚本接口, runtime registration, editor type declaration">
  </a>
  <figcaption>插件在初始化时注册入口。脚本运行时绑定与编辑器类型声明需要保持一致</figcaption>
</figure>

## 对同一个动作做两次文档测试

在初始化时创建控件和动作，随后从相应的登记接口返回。按钮回调运行时再取得当前文档。例如先打开 WingHexExplorer2 自身的 ELF 文件，再打开它的四字节签名导出。分别在两个页上读取偏移 0，然后改读偏移 4。前者仍能读到 `EI_CLASS`，后者已经到达文件末尾。关闭所有测试页后再触发同一动作，插件应当能处理没有可用文档的情况。

需要让一个动作连续访问同一文档时，在 `WingHexDocument::use()` 的作用域内完成这些读写。用到的是已选定的文档上下文，即使其他窗口也有同名文件。把打开、登记和运行时回调分别设为断点，可核对生命周期中的调用顺序。
