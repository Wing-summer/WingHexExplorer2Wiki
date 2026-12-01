---
title: "写入与撤销"
permalink: /docs/zh/scripting/ctl/
locale: zh-CN
translation_url: /docs/en/scripting/ctl/
toc: true
sidebar:
  nav: guide-zh
---

## 准备可写副本

按[编辑与保存]({{ '/docs/zh/user/edit-and-save/' | relative_url }})导出四字节的 `elf-signature.bin`，打开并激活一份可写副本。确认“编辑锁定”已解除。脚本通过 `@s/analysis` 访问当前文档，先核对原始签名，再写入偏移 `0x00`。

## 执行覆写并核对结果

```lua
local analysis = require("@s/analysis")

analysis.current(function(document)
    assert(document:read_bytes(0, 4) == "\x7FELF", "Expected the original ELF signature")
    analysis.transaction(document, "ELF signature", function()
        assert(document:write_bytes(0, "\xFF"), "Could not overwrite offset 0")
        assert(document:read_bytes(0, 1) == "\xFF", "Read-back failed")
    end)
    print("0x00: 7F -> FF")
end)
```

{% include screenshot.html id="script-edit-elf-zh" alt="脚本控制台输出 0x00 从 7F 改为 FF" caption="脚本在导出的四字节副本中执行覆写，并读回校验结果" %}

## 验证撤销和保存

1. 核对十六进制区的内容为 `FF 45 4C 46`，文件长度仍为四字节。
2. 在主窗口撤销一次，应恢复 `7F 45 4C 46`。在事务回调抛出错误时，`analysis.transaction` 会回滚该撤销组。
3. 重做后另存为新文件，再打开新文件核对四字节内容。脚本中的写入修改活动文档，文件落盘由保存操作完成。

如果需要直接使用 `ctl` 打开文档、控制编辑或管理撤销组，先在符号表核对目标句柄和返回值。字段级写回可继续参阅[结构解析与标注]({{ '/docs/zh/scripting/documents/' | relative_url }})。
