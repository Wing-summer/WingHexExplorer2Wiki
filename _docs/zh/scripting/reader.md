---
title: "读取文档"
permalink: /docs/zh/scripting/reader/
locale: zh-CN
translation_url: /docs/en/scripting/reader/
toc: true
sidebar:
  nav: guide-zh
---

## 按字段读取 ELF 文件头

在 Linux 上[打开 WingHexExplorer2 本体]({{ '/docs/zh/user/quick-start/' | relative_url }})，将可执行文件设为活动文档。在完整模式的脚本编辑器中运行下例。偏移从零计数，第二个参数是要读取的字节数。先检查签名，再读取与它紧邻的类别字段。

```lua
local analysis = require("@s/analysis")
local bytes = require("@s/bytes")

analysis.current(function(document)
    local magic = document:read_bytes(0, 4)
    assert(magic == "\x7FELF", "Expected an ELF header")

    local class = document:read_bytes(4, 1)
    assert(#class == 1, "Missing EI_CLASS")
    print("EI_MAG   " .. bytes.to_hex(magic) .. "\n"
        .. "EI_CLASS " .. bytes.to_hex(class))
end)
```

{% include screenshot.html id="script-read-elf-zh" alt="十六进制文档及控制台中的 EI_MAG 和 EI_CLASS" caption="分别读取偏移 0x00 的四字节签名和偏移 0x04 的类别字节" %}

| 文件偏移 | 字段 | 读取长度 | 本例输出 |
| --- | --- | --- | --- |
| `0x00` | `EI_MAG` | 4 字节 | `7f454c46` |
| `0x04` | `EI_CLASS` | 1 字节 | `02`（ELF64） |

## 指定文档并管理访问范围

`@s/analysis` 的 `current` 在回调期间访问活动文档。输入涉及多个文件时，用 `@s/hexdoc` 的 `open_file`、`open_workspace` 或 `open_ext` 取得具体对象，每次在一个同步 `use` 回调内处理一个对象。相同执行上下文重复打开同一文档时可以共享句柄。`close_handle()` 会释放该访问句柄，`close()` 则会请求关闭文档。

`reader.is_file_opened(handle)` 与 `reader.opened_files()` 的查询范围为当前执行上下文。`reader.all_opened_files()` 查询宿主已打开的浏览器页。列表顺序未作保证。

## 校验短读与输入格式

把活动文档切换到在教程中导出的四字节签名文件。签名检查仍会通过，读取 `0x04` 后应报 `Missing EI_CLASS`。处理其他字段时，也先核对读取长度，再转换数字。对于多字节字段，先从格式头确认字节序。继续读取后续结构可参考[结构解析与标注]({{ '/docs/zh/scripting/documents/' | relative_url }})。
