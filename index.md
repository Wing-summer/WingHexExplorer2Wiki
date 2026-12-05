---
layout: splash
classes: home-page
title: WingHexExplorer2
seo_title: WingHexExplorer2 — 开源十六进制浏览器与二进制分析工具
translation_url: /en/
description: 羽云十六进制浏览器2是用于查看、比较、编辑和自动化分析二进制数据的开源桌面工具。
excerpt: 查看和编辑原始字节，比较文件版本，用 Luau 解析结构并自动化分析。
header:
  overlay_color: "#22272d"
  overlay_image: /assets/images/home-header-zh.jpg
  overlay_filter: "linear-gradient(to bottom, rgba(30, 34, 39, 0.96) 0%, rgba(30, 34, 39, 0.88) 50%, rgba(30, 34, 39, 0.52) 100%)"
  title_suffix: 羽云十六进制浏览器2
  actions:
    - label: 下载发行版
      project_url: releases
    - label: 查看文档
      url: /docs/
---

<section class="home-feature">
<h2>十六进制浏览与编辑</h2>
<div class="home-feature__image">
{% include screenshot.html id="home-overview-zh" alt="PE 文件的十六进制视图、数值面板、搜索结果和 Luau 控制台" %}
</div>
<div class="home-feature__copy">
<p>在 Ribbon 功能区打开文件或设备，直接查看和编辑十六进制字节。64 位版本支持打开 <strong>TB 级超大文件</strong>。</p>
<ul>
<li><strong>浏览和解码。</strong> 用 Ctrl + 滚轮缩放十六进制视图，按需隐藏表头、地址列或解码列。数值面板实时解释整数、浮点数等常见类型。</li>
<li><strong>定位和校验。</strong> 快速查找字节模式或字符串，对整份文件或选定字节计算校验和。</li>
<li><strong>编辑与选区。</strong> 支持覆写、插入及导出。用 Shift 添加选区、Alt 裁剪、Ctrl 替换选区。</li>
</ul>
<p class="home-feature__links"><a href="{{ '/docs/zh/user/interface/' | relative_url }}">浏览与解码</a> · <a href="{{ '/docs/zh/user/search-and-compare/' | relative_url }}">查找与校验</a> · <a href="{{ '/docs/zh/user/selections/' | relative_url }}">多选区</a> · <a href="{{ '/docs/zh/user/large-files/' | relative_url }}">超大文件</a></p>
</div>
</section>

<section class="home-feature">
<h2>标注、工作区与布局</h2>
<div class="home-feature__image">
{% include screenshot.html id="user-self-workspace-zh" alt="标有 ELF 字段的工作区和 EI_CLASS 书签" %}
</div>
<div class="home-feature__copy">
<ul>
<li><strong>标注与书签。</strong> 为字节范围添加颜色和备注，为关键偏移添加书签。保存为工作区文件后可恢复这些分析记录。</li>
<li><strong>克隆编辑。</strong> 将同一文件的视图并排停靠，分别定位到文件头和数据区。两个视图共享修改和撤销记录。</li>
<li><strong>自定义布局。</strong> 自由排列停靠面板，保存、导出和切换常用布局。应用内可切换深色与浅色主题。</li>
</ul>
<p class="home-feature__links"><a href="{{ '/docs/zh/user/workspaces/' | relative_url }}">标注和工作区</a> · <a href="{{ '/docs/zh/user/windows/' | relative_url }}">克隆与布局</a> · <a href="{{ '/docs/zh/user/settings/' | relative_url }}">主题设置</a></p>
</div>
</section>

<section class="home-feature">
<h2>二进制比较</h2>
<div class="home-feature__image">
{% include screenshot.html id="diff-7zip-zh" alt="7-Zip 21.07 与 22.01 的 TAR 包并排显示，下方列出差异区间" %}
</div>
<div class="home-feature__copy">
<p>并排比较二进制文件。选中差异即可跳到对应字节，分别查看替换、插入和删除。</p>
<p class="home-feature__links"><a href="{{ '/docs/zh/user/binary-comparison/' | relative_url }}">比较文件</a></p>
</div>
</section>

<section class="home-feature">
<h2>Luau 脚本</h2>
<div class="home-feature__image">
{% include screenshot.html id="script-project-debug-zh" alt="luau-project 项目树、main.luau 中的断点、局部变量与调用栈" %}
</div>
<div class="home-feature__copy">
<p>用 Luau 批量分析二进制数据。内置脚本编辑器提供语言服务器、代码补全、跳转到定义、源码格式化和断点调试。通过变量、调用栈和符号表查看运行状态与接口定义。</p>
<p class="home-feature__links"><a href="{{ '/docs/zh/scripting/debug-and-run/' | relative_url }}">运行与调试</a> · <a href="{{ '/docs/zh/scripting/projects/' | relative_url }}">示例项目</a></p>
<div class="home-feature__detail">
{% include screenshot.html id="script-project-symbols-zh" alt="符号表展开 @s/bundle，显示模块函数及声明" %}
</div>
</div>
</section>

<section class="home-feature">
<h2>插件与设备</h2>
<div class="home-feature__image">
{% include screenshot.html id="plugin-native-device-zh" alt="共享内存文档显示 WingSummer 字节，右键菜单展开 TestPlugin 子菜单" %}
</div>
<div class="home-feature__copy">
<p>原生与 Luau 插件可扩展功能区、右键菜单和停靠面板。C++ SDK 提供组件注册及面向 Luau 的函数绑定。设备插件将共享内存等数据源直接接入十六进制视图。</p>
<p class="home-feature__links"><a href="{{ '/docs/zh/plugins/environment/' | relative_url }}">插件开发</a> · <a href="{{ '/docs/zh/plugins/devices/' | relative_url }}">设备接口</a></p>
</div>
</section>

## 下载与源码

主程序采用 AGPL-3.0 许可，C++ 插件 SDK 采用 BSD 3-Clause 许可。

[发行版]({{ site.data.project.releases }}) · [Gitee 镜像]({{ site.data.project.mirror }}) · [源码]({{ site.data.project.repository }}) · [技术博客]({{ '/posts/' | relative_url }})
