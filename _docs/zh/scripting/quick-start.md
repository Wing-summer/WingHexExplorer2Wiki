---
title: "第一个 Luau 脚本"
permalink: /docs/zh/scripting/quick-start/
locale: zh-CN
translation_url: /docs/en/scripting/quick-start/
toc: true
sidebar:
  nav: guide-zh
---

## 在脚本编辑器运行

1. 打开完整编辑器，选择 **脚本 → 脚本编辑器**。如果没有脚本标签页，到应用设置启用脚本支持，再按提示启动应用。
2. 新建编辑页，输入下列代码，保存为 `hello.luau`。也可以直接打开[示例脚本]({{ '/assets/examples/hello.luau' | relative_url }})。

   ```lua
   print("Hello from WingHexExplorer2")
   ```

3. 选择 **调试器 → 运行**，在脚本输出中找到 `Hello from WingHexExplorer2`。如果打开了脚本项目，先关闭它，否则运行命令会以项目入口为目标。

{% include screenshot.html id="script-first-run-zh" alt="脚本编辑器显示 hello.luau 和执行输出" %}

## 读取活动文档

在主窗口[打开 WingHexExplorer2 本体]({{ '/docs/zh/user/quick-start/' | relative_url }})并将其设为活动文档。把 [read-header.luau]({{ '/assets/examples/read-header.luau' | relative_url }}) 加载到脚本编辑器并运行。

```lua
local analysis = require("@s/analysis")
local bytes = require("@s/bytes")

analysis.current(function(document)
    local magic = document:read_bytes(0, 4)
    assert(magic == "\x7FELF", "Open the Linux WingHexExplorer2 executable")
    print("Header: " .. bytes.to_hex(magic))
end)
```

控制台应输出 `Header: 7f454c46`。`analysis.current` 在回调期间访问当前文档，结束后释放访问句柄。若打印示例能运行而读取失败，检查主窗口活动标签是否为 Linux 可执行文件。切换到其他格式重试，可以核对脚本是否正确报告签名不匹配。下一步参阅[读取文档]({{ '/docs/zh/scripting/reader/' | relative_url }})。 [Luau 官方语法](https://luau.org/syntax/) · [Luau 标准库](https://luau.org/library/)
