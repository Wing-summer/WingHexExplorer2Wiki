---
title: "应用设置"
permalink: /docs/zh/user/settings/
locale: zh-CN
translation_url: /docs/en/user/settings/
toc: true
sidebar:
  nav: guide-zh
---

## 按设置的作用范围调整

从 **设置 → 应用设置** 打开设置窗口。文档当前视图也有自己的显示命令，因此更改前应先区分应用设置和当前视图。

| 页面 | 可调整项目 | 检查方法 |
| --- | --- | --- |
| 基本 | 语言、主题、界面字体和窗口启动状态 | 应用后核对界面文案、配色和字体。需要重启时按提示执行。 |
| 编辑器 | 字体、每行字节数、列显隐、复制和解码上限 | 新开一个文档检查布局，使用已知长度选区检查限制。 |
| 编辑器 | 每文档新增编辑数据的内存预算 | 设置后新建或重新打开文档；超额部分写入临时文件。 |
| 其他 | 应用数据目录等入口 | 通过应用的打开目录命令定位配置及用户数据。 |

脚本设置中的读写策略影响脚本从宿主访问文件的行为，详见[脚本设置]({{ '/docs/zh/scripting/settings-and-format/' | relative_url }})。插件启用、签名和诊断见[插件管理]({{ '/docs/zh/user/plugins/' | relative_url }})。

{% include screenshot.html id="user-settings-zh" alt="应用设置窗口中的基本页面，显示主题、语言和字体控制" %}

## 排查设置未生效

记录更改前的数值，每次调整一项并保存设置。某个已有视图仍保留原来的列宽时，在新打开的文档中验证默认值。更改超大文件内存预算后，通过关闭再打开文档确认新配置生效。报告问题时附上设置项、应用版本及观察到的行为。

## 用两个文档验证作用范围

先打开示例文件，记录每行字节数。修改当前视图的显示宽度，再打开另一份副本，看它是否仍沿用应用默认值。随后在应用设置中更改对应默认值并新开文档复测。如果测试的是内存预算，用关闭再打开的文件核对。记录哪些视图在设置保存前已经打开。

<figure>
  <a href="{{ '/assets/figures/user-settings-zh.svg' | relative_url }}">
    <img src="{{ '/assets/figures/user-settings-zh.svg' | relative_url }}" width="1260" height="348" loading="lazy" decoding="async" alt="当前视图, View settings, check the active document. 默认设置, Application Settings, check a newly opened document">
  </a>
  <figcaption>视图设置作用于当前文档。应用设置中的默认值可用新打开的文档核对</figcaption>
</figure>

## 切换深色和浅色主题

1. 打开 **设置 → 应用设置 → 基本**，在 **主题** 中选择 **暗黑** 或 **浅色** 并应用。选择 **系统默认** 时，软件使用系统的配色方案。
2. 回到十六进制视图，检查选区、前景色和背景色标注是否易读。若标注在另一主题下不够清晰，在标注编辑器中调整颜色，再保存工作区。
