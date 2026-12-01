---
title: "安装与启动"
permalink: /docs/zh/user/installation/
locale: zh-CN
translation_url: /docs/en/user/installation/
toc: true
sidebar:
  nav: guide-zh
---

## 选择发行包

在发布页先确认版本、系统和架构，再选择对应附件。安装包及便携包的提供情况随版本变化；按该版本说明完成安装或解压，并保留随包提供的运行库与资源。使用插件前，在 **设置 → 应用设置 → 基本** 的信息区记录软件版本、Qt 版本和插件 SDK 版本。 [GitHub 发行版]({{ site.data.project.releases }})

{% include screenshot.html id="user-about-zh" alt="关于窗口显示 WingHexExplorer 3.0.0" caption="安装后从关于窗口核对实际启动的版本" %}

## 启动方式

| 入口 | 适用场景 |
| --- | --- |
| `WingHexExplorer2 [files...]` | 完整界面。打开普通文件后可编辑、标注、使用脚本及插件。 |
| `WingHexExplorer2 --diff [left.bin [right.bin]]` | 独立比较窗口。载入的文件以只读方式打开。 |
| `WingHexExplorer2 --script [files...]` | 独立脚本编辑器。参数中的源码会打开，运行由用户触发。 |
| `WingHexExplorer2 --headless task.luau` | 从终端运行单次任务，无十六进制编辑窗口。 |

这些模式选项互斥。相对路径以终端当前目录为准；以 `-` 开头的文件名放在 `--` 之后。Windows 命令行使用安装目录中的可执行文件，可用引号包住含空格的路径。

## 排查启动失败

先用同一可执行文件运行 `--version`，确认终端和桌面快捷方式指向同一版本。若提示缺少运行库，按发行说明安装对应依赖。若程序启动正常但脚本编辑器无法进入，检查是否启用脚本支持。记录系统、版本、启动参数及完整错误，再提交反馈。 [启动模式]({{ site.data.project.repository }}/blob/{{ site.data.project.source_ref }}/docs/startup-modes.md)

## 确认启动的是同一版本

如果机器上同时有便携版和安装版，先记录你启动的完整路径。在终端用这个路径执行 `--version`，再和图形界面基本设置中的版本比较。比较窗口能打开而脚本编辑器进不去时，先检查脚本支持开关，再检查安装包内容。把路径、版本和启动参数放在同一份反馈里。

<figure>
  <a href="{{ '/assets/figures/user-installation-zh.svg' | relative_url }}">
    <img src="{{ '/assets/figures/user-installation-zh.svg' | relative_url }}" width="1260" height="348" loading="lazy" decoding="async" alt="桌面入口, Application settings &gt; General, host / Qt / SDK version. 终端入口, WingHexExplorer2 --version, executable path / host version">
  </a>
  <figcaption>从桌面和终端启动的实例可分别核对版本，便于定位实际使用的程序</figcaption>
</figure>
