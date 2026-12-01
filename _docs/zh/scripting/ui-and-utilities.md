---
title: "脚本界面与工具"
permalink: /docs/zh/scripting/ui-and-utilities/
locale: zh-CN
translation_url: /docs/en/scripting/ui-and-utilities/
toc: true
sidebar:
  nav: guide-zh
---

## 在图形脚本中使用 Qt 界面

`@b/qt` 提供 Qt 绑定。在完整模式的脚本控制台运行下例，检查消息标题、正文和确认按钮。

```lua
local qt = require("@b/qt")
qt.QMessageBox.information(nil, "文件头检查", "ELF 文件签名：7F 45 4C 46")
```

{% include screenshot.html id="script-qt-message-zh" alt="Qt 消息框显示真实 ELF 文件签名" caption="图形脚本通过 QMessageBox 显示文件签名" %}

这个独立示例没有父窗口。插件已有界面时，将插件窗口传给对话框，使窗口归属和生命周期明确。可从符号表核对 `QInputDialog` 和 `QFileDialog` 各重载的参数及返回值。

## 选择输出和转换接口

- 用脚本输出或日志记录操作详情。运行在 GUI 中时可使用 `toast` 显示简短提示；无头任务应使用标准输出和错误输出。
- 剪贴板由 `qt.QClipboard` 提供。需要把选择的字节转换成 C/C++ 数组时，可复用官方示例。 [复制选区示例]({{ site.data.project.repository }}/blob/{{ site.data.project.source_ref }}/examples/copyascarray.luau)
- 宿主提供 JSON、CBOR、XML、散列与文件系统模块。根据对象的类型签名选择文本或二进制表示。跨批处理和交互环境时，把界面交互单独封装。 [模块索引]({{ '/docs/zh/scripting/modules/' | relative_url }})

## 把文件选择变成交互测试

用一个可确定结果的样本测试对话框。选择文件时先确认返回的路径，再由分析函数读取。重新触发并取消，所有依赖路径的处理此时都应停止。让处理函数返回独立的数据结果，即可用同一份样本在脚本输出中验证它。

<figure>
  <a href="{{ '/assets/figures/scripting-ui-and-utilities-zh.svg' | relative_url }}">
    <img src="{{ '/assets/figures/scripting-ui-and-utilities-zh.svg' | relative_url }}" width="1260" height="348" loading="lazy" decoding="async" alt="选择文件, path returned, validate, then analyze. 取消选择, no path, return to the caller">
  </a>
  <figcaption>选择文件时先验证返回的路径。取消选择后直接返回调用方</figcaption>
</figure>
