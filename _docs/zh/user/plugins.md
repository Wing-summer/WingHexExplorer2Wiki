---
title: "插件管理"
permalink: /docs/zh/user/plugins/
locale: zh-CN
translation_url: /docs/en/user/plugins/
toc: true
sidebar:
  nav: guide-zh
---

## 安装和启用

1. 从可信发布渠道取得与宿主版本、SDK、操作系统及架构匹配的插件。普通插件使用 `.wingplg`，设备插件使用 `.wingdrv`。
2. 从 **设置 → 应用设置 → 其他**选择 **打开配置文件夹**。把插件按其安装说明放入宿主的 `plugin/` 或 `devdrv/` 目录。若分发说明要求可信签名，使用开发者发布的已签名包。
3. 在完整编辑器打开 **插件 → 插件**，查看插件列表、ID 和状态。若新文件没有出现，重启应用后重新检查。启用目标插件，保存设置，再按应用提示重新加载。
4. 普通插件可能增加 Ribbon、右键菜单或停靠窗口。设备插件通过 **文件 → 打开设备**使用。先用测试数据验证插件能按预期工作。

{% include screenshot.html id="user-plugin-settings-zh" alt="应用设置的插件页，包含启用外部插件的开关及插件、设备和证书标签" %}

## 排查加载问题

找不到插件页时，先确认应用设置启用了插件系统。若插件被阻止，检查日志中同一 ID 的诊断，以及 SDK、依赖、签名和平台要求。要停用设备插件，先关闭由它打开的文档，再在插件设置中停用。

## 按观察结果排查

查看列表时记下插件 ID。列表无该 ID 时，从目录、后缀和重启后的发现状态排查。有 ID 且显示错误时，从同一 ID 的第一条日志往下看。状态正常但找不到入口时，先确认它是普通插件还是设备插件，再到对应功能区或打开设备菜单查询。

<figure>
  <a href="{{ '/assets/figures/user-plugins-zh.svg' | relative_url }}">
    <img src="{{ '/assets/figures/user-plugins-zh.svg' | relative_url }}" width="1260" height="462" loading="lazy" decoding="async" alt="没有对应 ID, plugin/ or devdrv/, check discovery and extension. 列表中显示错误, plugin manager + logs, check the first diagnostic. 列表状态正常, ribbon or Open Device, check the plugin kind">
  </a>
  <figcaption>插件列表可区分发现失败、加载错误和正常加载三种情况</figcaption>
</figure>
