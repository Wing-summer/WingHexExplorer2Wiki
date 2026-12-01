---
title: "Luau 插件"
permalink: /docs/zh/plugins/luau/
locale: zh-CN
translation_url: /docs/en/plugins/luau/
toc: true
sidebar:
  nav: guide-zh
---

## 运行普通插件

1. 从发行源码复制整个 `examples/plugins/hello/` 目录。通过完整编辑器进入脚本编辑器，打开 `hello.wluaproj`。检查该项目的类型和 `main.luau` 入口。 [Luau 插件示例]({{ site.data.project.repository }}/tree/{{ site.data.project.source_ref }}/examples/plugins/hello)
2. 选择 **调试器 → 运行**。切回主窗口，应出现 **Byte inspector** 标签页。点击 **Inspect bytes**，按钮文字应变为 `3 bytes, 1 NUL`。
3. 要检查回调，先停止开发插件，再在 `init` 或点击处理函数设置断点，执行 **调试**。处理函数中的局部信息可以用单步和变量视图查看。
4. 关闭项目卸载开发插件。确认相应 UI 随之消失。若项目处理过宿主服务调用，按提示确认卸载。

{% include screenshot.html id="plugin-luau-ribbon-zh" alt="开发中的 Luau 插件在主窗口注册了 Byte inspector 工具页" caption="运行示例并点击工具按钮后，功能区显示统计结果" %}

## 理解入口和打包

`require("@b/plugin")` 提供当前插件环境的 API，入口返回插件实例。名称和说明由回调提供；`init` 返回是否初始化成功，宿主随后收集并注册工具、事件和其他接口。该模块在普通脚本中不可用。

从源码根目录运行：

```sh
WingHexExplorer2 --package examples/plugins/hello/hello.wluaproj -o hello.wingplg
```

确认生成 `.wingplg` 后再进行安装验证。分发时按照宿主规则配置证书，保护私钥，并在匹配发行版中检查签名和加载结果。打包错误与加载错误分别查看构建输出及宿主日志。 [Luau 插件接口]({{ site.data.project.repository }}/blob/{{ site.data.project.source_ref }}/docs/luau-plugins.md)

## 把服务测试与按钮测试分开

普通插件可以在没有点击工具栏的情况下收到服务调用。完成加载并保留项目运行状态，在宿主控制台执行下面的示例。返回的表应包含 `length = 3`、`zeros = 1` 和 `printable = 2`。如果按钮成功而服务调用失败，核对插件清单中的 ID 与导出的服务名称。两条调用路径在[插件原理]({{ '/posts/plugin-calls/' | relative_url }})中有图解。

```lua
local qt = require("@b/qt")
local ok, result = service.invoke_service(
    "LuauByteInspector", "byte_summary",
    qt.QMetaType.new(qt.QMetaType.Type.QVariant), {"A\0B"})
assert(ok)
print(result)
```

## 用两个输入核对服务返回值

在普通插件加载后保留服务调用中的插件 ID 和 `QVariant` 返回类型。先传 `"A\0B"`，再把唯一参数改成 `"AB"`。第二次应得到 `length=2`、`zeros=0`、`printable=2`。按钮使用的是固定的三字节输入，切换控制台参数不会改变按钮的统计。

接下来把服务名暂改为不存在的名称，确认失败可由返回的成功标志识别。恢复名称后在 `main.luau` 的导出函数内设断点，重新启动调试，再从宿主控制台调用。分别查看调用方信息、`bytes` 和返回表。最后停止开发项目，再检查功能区入口是否消失。
