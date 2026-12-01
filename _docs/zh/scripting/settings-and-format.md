---
title: "脚本设置与格式化"
permalink: /docs/zh/scripting/settings-and-format/
locale: zh-CN
translation_url: /docs/en/scripting/settings-and-format/
toc: true
sidebar:
  nav: guide-zh
---

## 设置脚本环境

主窗口的脚本设置管理启用状态、脚本分类及文件操作策略。读文件、创建文件、覆盖已有文件、移除或移动文件属于不同操作。脚本收到拒绝时，先确认它是否在修改已有文件，以及适用的是文件覆盖选项还是文件系统写入设置。读取普通文件不要求打开覆盖权限。

在脚本编辑器的 **设置** 页，分别打开 **编辑器**、**控制台** 和 **Luau**。编辑区和控制台各有显示或缩进设置；Luau 页负责格式化策略。若无法运行脚本，先确认主程序脚本支持已启用，再排查单次运行环境。

{% include screenshot.html id="script-environment-zh" alt="脚本环境的编辑设置显示字体、缩进和编辑选项" caption="脚本编辑器的显示与输入选项集中在脚本环境设置" %}

## 格式化源码

1. 打开 `.luau` 源码，随意调整一段代码的缩进和字符串引号。
2. 在 **设置 → Luau** 选择缩进宽度、制表符、空行及引号规则。使用 **编辑 → 代码格式化** 应用。
3. 查看变更范围并运行脚本复核输出。开启自动格式化后，保存源码时也可能应用当前规则。若格式化失败，先处理语法诊断，再确认打开的是 Luau 源码页。

要把脚本放进独立工作目录并管理依赖，参阅[脚本项目]({{ '/docs/zh/scripting/projects/' | relative_url }})。 [文件系统权限说明]({{ site.data.project.repository }}/blob/{{ site.data.project.source_ref }}/docs/luau-filesystem.md)

## 单独验证格式规则和访问权限

先复制一份只有几行的脚本，修改缩进和引号，格式化后对照源码并重跑。测试权限时改用可丢弃的目标文件，分别验证读取和覆盖。某次写入被拒绝时记录操作类型和路径，再检查对应设置，这比一次调整多项权限更容易定位问题。

<figure>
  <a href="{{ '/assets/figures/scripting-settings-and-format-zh.svg' | relative_url }}">
    <img src="{{ '/assets/figures/scripting-settings-and-format-zh.svg' | relative_url }}" width="1260" height="348" loading="lazy" decoding="async" alt="源码格式化, copy a short script, compare indentation and quotes. 文件操作策略, use a disposable file, test reading and overwriting">
  </a>
  <figcaption>用脚本副本核对格式化效果，用临时文件验证读写权限</figcaption>
</figure>
