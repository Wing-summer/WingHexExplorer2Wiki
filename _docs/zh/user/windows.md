---
title: "视图与布局"
permalink: /docs/zh/user/windows/
locale: zh-CN
translation_url: /docs/en/user/windows/
toc: true
sidebar:
  nav: guide-zh
---

## 在多个文档间切换

打开多个文件后，通过标签页切换当前文档。查找、复制、保存与关闭之前应先确认活动标签。需要同时显示两个文件时，将停靠标签拖到目标区域，观察放置预览后再释放。需要报告差异时，可改用独立双栏比较窗口。

## 克隆视图

1. 打开 WingHexExplorer2 的 Linux 可执行文件，让原视图停在文件头。选择 **编辑 → 克隆**。同一文件会出现第二个标签。
2. 在克隆视图中选择 **编辑 → 跳转**，输入 `0x200`。切回原标签，确认它仍停在文件头。需要同时看两个区域时，再将克隆标签拖到停靠区域的侧边，出现并排预览后释放。
3. 如需检查编辑是否共享，使用可写副本，在克隆视图改动一个字节，再到原视图查看同一偏移。撤销一次后，两个视图都应恢复原值。

{% include guide-animation.html scene="clone" lang="zh" width="960" height="564" alt="克隆当前文件的视图，并在新标签跳到偏移 0x200" %}

{% include screenshot.html id="user-cloned-view-zh" alt="克隆操作后主窗口中的文档标签" caption="克隆视图在同一文档上提供独立的定位与选区" %}

<figure>
  <a href="{{ '/assets/figures/user-windows-zh.svg' | relative_url }}">
    <img src="{{ '/assets/figures/user-windows-zh.svg' | relative_url }}" width="1260" height="348" loading="lazy" decoding="async" alt="克隆视图, View A + View B, one byte buffer and undo history. 独立文档, sample.bin + edited.bin, separate byte buffers">
  </a>
  <figcaption>克隆视图共享原始数据和撤销记录。独立打开的两份文件分别编辑</figcaption>
</figure>

## 在安装之间导出布局

1. 从 **视图** 的工具菜单显示**数值**和**标注**，安排为一个结构分析布局。选择 **视图 → 保存布局**，例如命名为 `structure`。
2. 再安排一个查找布局，保留**搜索结果**面板，保存为 `search`。在 **视图 → 恢复布局** 中交替选择 `structure` 和 `search`，核对面板位置和可见性。
3. 到 **设置 → 应用设置 → 其他 → 打开配置文件夹**，进入 `layouts/`，复制 `structure.wing-layout` 即可导出。将该文件放入另一安装的同名目录，重启后从 **恢复布局** 选择它。使用了插件面板的布局需要相应插件才能完整恢复。

布局文件记录界面排列。文件的标注和书签由 [工作区]({{ '/docs/zh/user/workspaces/' | relative_url }}) 保存。
