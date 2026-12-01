---
title: "查找与跳转"
permalink: /docs/zh/user/search-and-compare/
locale: zh-CN
translation_url: /docs/en/user/search-and-compare/
toc: true
sidebar:
  nav: guide-zh
---

## 查找 ELF 签名

1. 打开 [WingHexExplorer2 自身的可执行文件]({{ '/docs/zh/user/quick-start/' | relative_url }})，选择 **编辑 → 查找**。
2. 在 **十六进制** 模式输入 `7F 45 4C 46`，用 **全局搜索** 查找。Linux 可执行文件的首个匹配应在 `0x00`。
3. 切换到 **ASCII**，查找 `ELF`。这次省略了首字节 `7F`，文件头的命中位置变为 `0x01`。双击结果可定位到相应偏移。

{% include screenshot.html id="user-self-find-zh" alt="在 WingHexExplorer2 自身的 ELF 文件中搜索 ELF，首条结果位于 0x01" caption="第一个 ASCII 命中对应 ELF 文件签名中的三个字母" %}

{% include guide-animation.html scene="search" lang="zh" width="950" height="790" alt="在查找窗口输入 ELF，双击偏移 0x01 的搜索结果" %}

## 跳转到类型字段

选择 **编辑 → 跳转**，选择**偏移**并输入 `0x04`。该字节为 `EI_CLASS`，ELF32 为 `01`，ELF64 为 `02`。

Windows 可执行文件可查找 `4D 5A`，再跳到 `0x3C` 读取小端 32 位字段 `e_lfanew`。字段值指向 PE 签名 `50 45 00 00`，用跳转核对该位置。

## 缩小查找范围

搜索结果的偏移以文件开头为基准。即使只搜索一个选区，双击命中项仍会跳到文件内的对应位置。文本搜索先按选定的编码转换搜索词。编辑后要重新搜索。

1. 在 Linux 可执行文件中选中 `0x00–0x03`，将查找范围设为 **选区**，以 ASCII 搜索 `ELF`。应命中 `0x01`。双击这一行，光标应落在 `45` 上。
2. 把选区缩到 `0x00–0x02` 后重试。由于缺少末尾的 `46`，结果应为空。搜索大量重复内容时也可以用连续选区缩小范围。

## 计算整文件或选区的校验和

1. 打开 WingHexExplorer2 自身的 Linux 可执行文件，拖选 `0x00–0x03`，确认只有 `7F 45 4C 46` 四字节被选中。
2. 选择 **编辑 → 校验和**，勾选 SHA-256 并确认。**校验和** 面板应显示下面的值，字母大小写可能不同。

   `3bdbb4fe8397cd2b842430b39ccff01a8663c751945ef5e9a09e267fb8b1d359`

3. 单击字节清除这个单一选区，再计算一次 SHA-256，结果对应整个文档。若保留多个选区，校验和针对各选区字节拼接后的序列。对照外部工具时使用同一范围、算法和文件版本。
