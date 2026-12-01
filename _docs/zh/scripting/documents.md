---
title: "分析二进制文件"
permalink: /docs/zh/scripting/documents/
locale: zh-CN
translation_url: /docs/en/scripting/documents/
toc: true
sidebar:
  nav: guide-zh
---

## 标注 WingHexExplorer2 的文件头

1. 在完整编辑器中打开 [WingHexExplorer2 的 Linux 可执行文件]({{ '/docs/zh/user/quick-start/' | relative_url }})。下载 [elf-header.luau]({{ '/assets/examples/elf-header.luau' | relative_url }})。
2. 在主窗口选择 **脚本 → 脚本编辑器**，打开脚本并选择 **调试器 → 运行**。脚本从当前文档读取 ELF 签名、位数和字节序，再按 ELF32 或 ELF64 的布局建立字段范围。
3. 回到主窗口打开 **标注** 面板。双击 `ELF.EI_CLASS` 可定位到偏移 `0x04`。`ELF.e_entry`、`ELF.e_phoff` 和 `ELF.e_shoff` 的起止偏移随位数而变化。

{% include screenshot.html id="script-elf-annotations-zh" alt="WingHexExplorer2 自身的 ELF 文件头按字段着色，标注面板列出 ELF.EI_MAG、ELF.EI_CLASS 和后续字段" caption="ELF 文件头的着色范围和字段名称" %}

## 按字段读取并生成标注

`@s/binaryreader` 负责检查读取边界并记录字段范围。`@s/analysis` 在验证完成后把这些范围作为一组标注应用到文档。一次撤销可撤回本次标注，也可将分析保存为[工作区]({{ '/docs/zh/user/workspaces/' | relative_url }})。

要继续解析节、段和目录，使用仓库中完整的 `elfparser.luau` 或 `peparser.luau`。复制整个示例目录，保留两个入口使用的 `lib/`。 [ELF 与 PE 完整示例]({{ site.data.project.repository }}/tree/{{ site.data.project.source_ref }}/examples/file-structure)

## 核对脚本标注的字段

| 字段 | ELF32 偏移 | ELF64 偏移 |
| --- | --- | --- |
| `e_entry` | `0x18` | `0x18` |
| `e_phoff` | `0x1C` | `0x20` |
| `e_shoff` | `0x20` | `0x28` |

`EI_CLASS` 决定三处字段是四字节还是八字节，`EI_DATA` 决定解析字节序。脚本最后核对 `e_ehsize` 与解析出的总长度，通过后才提交标注。在只导出了签名的文件上重试时，脚本应在读取余下字段时停止，标注列表不会添加部分结果。
