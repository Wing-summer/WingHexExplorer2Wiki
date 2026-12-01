---
title: "脚本编辑器"
permalink: /docs/zh/scripting/editor/
locale: zh-CN
translation_url: /docs/en/scripting/editor/
toc: true
sidebar:
  nav: guide-zh
---

## 选择编辑和执行环境

需要读取当前十六进制文档时，先在主窗口选中文档，再从 **脚本 → 脚本编辑器** 打开编辑器。只需编辑脚本时，可启动 `WingHexExplorer2 --script file.luau`。独立编辑器会打开指定文件，由 **运行**或 **调试**启动执行。

| 区域 | 用途 |
| --- | --- |
| 源码编辑区 | 修改独立脚本、项目模块和支持的文本资源。Luau 源码可显示诊断、跳转到定义和补全调用。 |
| 项目文件 | 检查活动项目的入口、模块和资源。项目打开后，运行目标是项目入口。 |
| 控制台 | 交互式执行代码并查看即时结果。适合检查值和验证单个 API 调用。 |
| 输出与调试面板 | 查看脚本输出。调试暂停后，使用变量、调用栈等信息定位错误。 |

{% include screenshot.html id="script-first-run-zh" alt="脚本编辑器打开 hello.luau，下方显示运行输出。" %}

## 用符号和诊断定位问题

1. 打开[读取文件头的脚本]({{ '/assets/examples/read-header.luau' | relative_url }})，在 `document:read_bytes` 处查看签名，确认参数是起始偏移和读取长度。
2. 模块无法解析时，核对导入路径相对哪个脚本、项目是否已打开，以及使用的是 `@s/` 还是 `@b/`。可在符号目录中查看宿主模块或插件公开接口。
3. 完成修改后，在活动的示例文档上运行。预期输出为 `Header: 7f454c46`。若控制台能执行同类调用，而完整脚本失败，核对执行上下文、活动文档及模块路径。 [模块解析]({{ '/docs/zh/scripting/modules/' | relative_url }}) · [调试]({{ '/docs/zh/scripting/debug-and-run/' | relative_url }})

## 检查补全与运行目标

在独立源文件中输入示例的 print 调用，先用补全确认符号，再查看诊断行，最后保存并运行。若控制台可执行同一行但文件没有输出，检查运行目标是否变成了项目入口。需要报告问题时记录源码页、项目入口和输出所在面板。

<figure>
  <a href="{{ '/assets/figures/scripting-editor-zh.svg' | relative_url }}">
    <img src="{{ '/assets/figures/scripting-editor-zh.svg' | relative_url }}" width="1260" height="462" loading="lazy" decoding="async" alt="编辑源码时, symbol completion, available types and signatures. 运行前, diagnostics, source location and message. 运行后, script output, entry point and printed values">
  </a>
  <figcaption>补全提供类型和签名，诊断定位源代码问题，运行输出显示脚本结果</figcaption>
</figure>

## 区分脚本输出和应用日志

脚本控制台显示当前命令的执行结果。脚本用 `log.info()`、`log.warn()` 和 `log.error()` 写出的消息可在主窗口的 **日志** 面板查看。每条消息都有级别前缀。

{% include screenshot.html id="user-log-levels-zh" alt="主窗口并排显示脚本控制台和日志面板，日志包含信息、警告与错误" caption="控制台和应用日志在当前主题下显示各级消息" %}
