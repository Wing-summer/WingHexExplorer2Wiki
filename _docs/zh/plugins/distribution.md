---
title: "插件发布"
permalink: /docs/zh/plugins/distribution/
locale: zh-CN
translation_url: /docs/en/plugins/distribution/
toc: true
sidebar:
  nav: guide-zh
---

## 生成交付产物

C++ 插件构建为目标系统上的原生模块，随包提供允许再分发且运行所需的依赖。用与目标宿主兼容的 Qt 和 SDK 构建。Luau 插件从 `.wluaproj` 打包，生成普通插件 `.wingplg` 或设备插件 `.wingdrv`。核对入口、依赖模块和声明的资源。

Luau 包可以保留源码，或把可执行模块编译为字节码。资源路径相对于项目根目录。打包后在独立测试环境加载实际产物，验证源目录已移走时仍能找到包内资源。 [项目与包格式]({{ site.data.project.repository }}/blob/{{ site.data.project.source_ref }}/docs/luau-projects.md)

## 配置签名并验证安装

按宿主的证书规则准备签名证书和受信任的注册环境。Luau 项目填对应指纹，构建时选择匹配的签名私钥；原生插件按其元数据和宿主签名工具的规则构建。私钥仅用于签名，应和可分发产物分别保存。

1. 在测试安装部署实际附件，检查插件管理中的 ID、版本和状态。安装说明注明目标宿主版本及 SDK。
2. 验证普通插件的一个入口及退出后的清理，或设备插件的读取、定位、关闭和重复打开。可写设备还要验证错误时的返回值及已写入范围。
3. 如果包能构建但宿主不能加载，先比对签名、证书、SDK 与依赖，再检查入口和运行期日志。 [宿主证书要求]({{ site.data.project.repository }}/blob/{{ site.data.project.source_ref }}/SECURITY.md)

{% include screenshot.html id="user-plugin-settings-zh" alt="插件管理窗口显示插件和证书分类" caption="在目标安装中检查插件记录和证书设置" %}

## 用发布文件复测签名和依赖

1. 构建前记录插件 ID 和版本。Luau 源码包、字节码包都可以测试，但发布时应清楚标明实际交付的文件。
2. 把普通插件放到测试宿主识别的 `plugin/`，设备插件放到 `devdrv/`。退出开发会话，移开旧版本，重启测试宿主后再核对插件 ID 和加载状态。
3. 在与源码无关的目录下复测。普通插件至少运行一次动作或服务，设备插件至少完成打开、跳转、末尾读取和正常关闭。签名或信任状态变化后，应重新执行同一组步骤。

<figure>
  <a href="{{ '/assets/figures/plugins-distribution-zh.svg' | relative_url }}">
    <img src="{{ '/assets/figures/plugins-distribution-zh.svg' | relative_url }}" width="1260" height="462" loading="lazy" decoding="async" alt="构建产物, .wingplg / .wingdrv, check SDK and dependencies. 签名检查, test installation, check trust and load status. 功能验证, invoke the installed package, verify output or device data">
  </a>
  <figcaption>用待发布的产物核对 SDK 和依赖、签名信任状态，以及实际加载和运行结果</figcaption>
</figure>
