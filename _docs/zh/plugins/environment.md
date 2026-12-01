---
title: "插件开发环境"
permalink: /docs/zh/plugins/environment/
locale: zh-CN
translation_url: /docs/en/plugins/environment/
toc: true
sidebar:
  nav: guide-zh
---

## 选择插件类型

| 项目 | 输出 | 界面与数据边界 |
| --- | --- | --- |
| C++ 普通插件 | `.wingplg` 原生库 | 实现 `IWingPlugin`，可以注册菜单、面板和事件。 |
| Luau 普通插件 | `.wingplg` 项目包 | `.wluaproj` 的类型为 `plugin`，入口返回插件对象。 |
| C++ 设备插件 | `.wingdrv` 原生库 | 实现 `IWingDevice`，向浏览器提供数据设备。 |
| Luau 设备插件 | `.wingdrv` 项目包 | `.wluaproj` 的类型为 `device`，实现设备回调。 |

设备插件适合提供独立数据源。为某个已打开的普通文件增加分析视图时，使用普通插件。普通脚本可在脚本编辑器独立运行，无需注册插件。

## 核对宿主与 SDK 版本

1. 在宿主 **设置 → 应用设置 → 常规** 记录软件、Qt 和插件 SDK 版本。将这些值与目标发行包和源码标签对照。
2. C++ 插件使用与宿主兼容的 Qt、编译器、运行库和目标架构。检出发行版源码并初始化 `WingPlugin` 子模块。使用示例的 CMake 工程验证可链接 SDK；构建时保留用于目标包调试的符号。
3. Luau 插件在目标宿主的脚本编辑器打开项目。用其附带的符号表和类型定义核对公开 API。测试插件项目和设备项目分别能调用各自的宿主接口。

[最小 C++ 插件]({{ '/docs/zh/plugins/cpp/' | relative_url }}) · [Luau 插件]({{ '/docs/zh/plugins/luau/' | relative_url }}) · [SDK 版本声明]({{ site.data.project.sdk_repository }}/blob/{{ site.data.project.sdk_ref }}/wingplugin_global.h)

{% include screenshot.html id="user-about-zh" alt="关于对话框显示 WingHexExplorer 版本 3.0.0" caption="先从宿主的关于窗口确认运行版本，再使用对应源码中的 SDK" %}

## 准备构建环境

在宿主源码目录执行 `git submodule update --init --recursive`，再用 `git submodule status WingPlugin` 记录 SDK 的提交。CMake 的 Qt 路径、编译器和目标架构应与测试宿主对应。更换 Qt 或编译器时，从新的构建目录配置，避免使用旧缓存。

先构建并加载最小插件。记录构建输出的完整路径和插件管理中看到的 ID。以后切换 Debug、Release 或不同 SDK 时，使用各自独立的输出目录。插件管理看不到新版本时，核对宿主实际扫描的安装目录和用户数据目录，再检查是否存在同 ID 的旧文件。

<figure>
  <a href="{{ '/assets/figures/plugins-environment-zh.svg' | relative_url }}">
    <img src="{{ '/assets/figures/plugins-environment-zh.svg' | relative_url }}" width="1260" height="348" loading="lazy" decoding="async" alt="普通插件, ribbon / events / service, .wingplg. 设备插件, byte source / device I/O, .wingdrv">
  </a>
  <figcaption>普通插件通过 .wingplg 注册工具或服务，设备插件通过 .wingdrv 提供字节数据源</figcaption>
</figure>
