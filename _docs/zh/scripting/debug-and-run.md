---
title: "运行与调试"
permalink: /docs/zh/scripting/debug-and-run/
locale: zh-CN
translation_url: /docs/en/scripting/debug-and-run/
toc: true
sidebar:
  nav: guide-zh
---

## 在 Luau 项目中调试

1. 保留 `examples/luau-project/script/` 的目录结构，在脚本编辑器用 **文件 → 打开项目** 打开 `luau-project.wluaproj`。展开项目树中的 `lib/` 和 `assets/`。 [项目源码]({{ site.data.project.repository }}/tree/{{ site.data.project.source_ref }}/examples/luau-project/script)
2. 在 `main.luau` 打印 `luau-project: ok` 的语句上添加断点，选择 **调试器 → 调试**。暂停后展开 **变量** 中的 `result`，核对 `length = 14`、`zero_bytes = 2`。用 **栈跟踪** 确认当前文件和行号。
3. 选择 **继续**，确认输出包含 `luau-project: ok (14 bytes, 2 NUL bytes)` 和 `bundle API: ok`。

{% include screenshot.html id="script-project-debug-zh" alt="调试器暂停在 main.luau 的断点，变量面板展开 result，栈跟踪显示当前行" %}

## 单步检查统计模块

暂停在 `main.luau` 后，用调用栈确认当前选中的是入口帧。要查看统计函数内部，先停止并在调用该函数的那一行设置断点，重新启动，再用 **单步进入** 跟进模块。观察同一份输入如何形成长度和零字节计数。用 **单步跳出** 返回入口，再看 `result`。最后继续运行，核对输出里的 `luau-project: ok`。

若提示断点不可用，检查断点设在可执行语句上，而且当前打开的是项目树中的源文件。修改入口或模块后，重新启动调试，让调试器载入更新后的源码。

## 查阅符号表

切换到 **符号**，展开 **标准库 → bundle**，核对 `@s/bundle` 的函数声明。项目通过该模块检查包元数据并读取 `assets/note.md`。符号表用于浏览 API，断点处的运行时值在 **变量** 中查看。

{% include screenshot.html id="script-project-symbols-zh" alt="符号表展开 bundle 模块并显示 info、list 与 read 的声明" %}

## 在完整编辑器中后台运行

1. 按[脚本仓库教程]({{ '/docs/zh/scripting/projects/' | relative_url }})建立分类，把 `hello.luau` 放入分类。确认该分类已显示在主窗口 **脚本** 页。
2. 从分类菜单选择 `hello`，再打开 **后台脚本输出** 面板。选择本次任务，核对输出 `Hello from WingHexExplorer2` 和完成状态。
3. 若长任务需要终止，在面板选中对应任务再选择终止命令。其他任务有各自的输出页。后台环境用满时，先结束一个进行中的任务再启动。

{% include screenshot.html id="script-background-zh" alt="后台脚本输出面板显示 hello.luau 成功结束" caption="后台输出按任务区分，可在任务结束后核对脚本输出" %}

## 选择运行方式

- 需要读写 GUI 正在编辑的文档时，从完整编辑器打开脚本编辑器运行，并保持目标文档为当前文档。
- 只需编辑脚本时，用 `WingHexExplorer2 --script hello.luau` 打开独立脚本编辑器。打开文件后，从 **调试器 → 运行** 启动脚本。
- 一次性终端任务使用 `WingHexExplorer2 --headless hello.luau`。用[第一篇的 hello 脚本]({{ '/assets/examples/hello.luau' | relative_url }})验证输出。无界面模式中没有 GUI 活动文档。
- 需要常驻任务时，参阅源码中的无头服务文档及命令行示例。 [启动模式]({{ site.data.project.repository }}/blob/{{ site.data.project.source_ref }}/docs/startup-modes.md) · [无头执行]({{ site.data.project.repository }}/blob/{{ site.data.project.source_ref }}/docs/headless.md)
