---
title: "快速入门"
permalink: /docs/zh/user/quick-start/
locale: zh-CN
translation_url: /docs/en/user/quick-start/
toc: true
sidebar:
  nav: guide-zh
---

## 打开程序自身

1. 启动 WingHexExplorer2 主窗口。用 **文件 → 打开** 选择程序自身的可执行文件。Windows 选择安装目录中的 `WingHexExplorer2.exe`，Linux 选择安装或构建目录中的 ELF 程序文件。
2. 在地址列确认当前位置为 `0x00`。十六进制列显示原始字节，右侧的解码列显示可读文本。打开程序自身只会读取文件内容。
3. Linux 的 ELF 签名是 `7F 45 4C 46`。Windows 可执行文件以 `4D 5A`（`MZ`）开始。将光标放在文件头上，在 **数值** 面板查看当前位置的解释结果。

{% include screenshot.html id="user-self-binary-zh" alt="WingHexExplorer2 打开自己的 Linux 可执行文件，显示 ELF 文件头和数值面板" caption="WingHexExplorer2 的 ELF 文件头从偏移 0x00 开始" %}

## 核对类别和字节序

| 偏移 | 字段 | 可能取值 |
| --- | --- | --- |
| `0x04` | `EI_CLASS` | `01` 为 ELF32，`02` 为 ELF64 |
| `0x05` | `EI_DATA` | `01` 为小端，`02` 为大端 |

把光标依次移到这两个位置。以截图中的 Linux 构建为例，读数为 `02 01`。这决定了后续地址字段按八字节、小端读取。使用数值面板解读字段时，把显示字节序切换到与文件一致。

## 继续检查文件头

打开[查找与跳转]({{ '/docs/zh/user/search-and-compare/' | relative_url }})，定位签名和类型字段。随后可用[工作区]({{ '/docs/zh/user/workspaces/' | relative_url }})记录书签和标注，或运行[结构解析脚本]({{ '/docs/zh/scripting/documents/' | relative_url }})为文件头、节和段自动生成标注。

需要练习字节写入时，使用[编辑与保存]({{ '/docs/zh/user/edit-and-save/' | relative_url }})中的可丢弃样本。
