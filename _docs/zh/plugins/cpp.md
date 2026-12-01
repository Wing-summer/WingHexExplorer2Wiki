---
title: "C++ 插件"
permalink: /docs/zh/plugins/cpp/
locale: zh-CN
translation_url: /docs/en/plugins/cpp/
toc: true
sidebar:
  nav: guide-zh
---

## 准备工具链和示例

准备与宿主发行版匹配的 Qt、编译器和目标架构。检出发行版源码并初始化 SDK 子模块。本示例使用宿主提供的 CMake 辅助函数及 SDK。SDK 号以该版头文件和宿主设置中显示的值为准。 [SDK 头文件]({{ site.data.project.sdk_repository }}/blob/{{ site.data.project.sdk_ref }}/iwingplugin.h)

将以下三个文件保存到同一目录：

- [CMakeLists.txt]({{ '/assets/examples/cpp-plugin/CMakeLists.txt' | relative_url }})包含宿主的 `add_wing_plugin`，并选择普通插件输出。
- [HelloWingPlugin.cpp]({{ '/assets/examples/cpp-plugin/HelloWingPlugin.cpp' | relative_url }})继承 `IWingPlugin`，提供初始化、卸载、名称和说明。
- [HelloWingPlugin.json]({{ '/assets/examples/cpp-plugin/HelloWingPlugin.json' | relative_url }})声明稳定 ID、SDK 号和版本。Qt 元对象从这里取得元数据。

## 构建并检查

在这三个文件所在目录运行，替换源码路径：

```sh
cmake -S . -B build -DWINGHEX_SOURCE=/path/to/WingHexExplorer2 -DCMAKE_BUILD_TYPE=Release
cmake --build build --config Release
```

确认生成 `HelloWingPlugin.wingplg`。多配置生成器通常将其放到 `build/Release/`。按[插件安装指引]({{ '/docs/zh/user/plugins/' | relative_url }})放入受信任的位置，再在插件管理中启用 ID `HelloWingPlugin`。确认显示名称为 **Hello Wing Plugin**，且重新加载后状态正常。这个最小示例只实现生命周期；扩展 Ribbon、菜单和文档接口时，可逐项参考宿主自带的 `TestPlugin`。 [原生插件示例]({{ site.data.project.repository }}/tree/{{ site.data.project.source_ref }}/TestPlugin)

{% include screenshot.html id="plugin-native-device-zh" alt="TestPlugin 的功能窗口与十六进制文档并排显示" caption="原生插件 TestPlugin 通过宿主注册操作，并在独立面板中提供测试功能" %}

若 SDK 不匹配，从同一份发行源码重建。若 Qt 无法装载二进制，核对 ABI、目标架构及运行库。面向用户分发时在目标平台验证依赖和签名，并附上宿主版本、SDK 和安装说明。

## 核对入口与元数据

打开示例的 JSON 和 C++ 源文件，确认元数据路径指向正确文件，并在构建结果中找到目标后缀。若列表显示旧描述，查看当前安装里是否还有同 ID 的旧产物。用调试器确认成功装载时能进入初始化，再正常退出检查卸载调用。

<figure>
  <a href="{{ '/assets/figures/plugins-cpp-zh.svg' | relative_url }}">
    <img src="{{ '/assets/figures/plugins-cpp-zh.svg' | relative_url }}" width="1260" height="462" loading="lazy" decoding="async" alt="插件声明, HelloWingPlugin.json, ID + SDK + version. 插件实现, HelloWingPlugin.cpp, init + unload + description. 宿主加载, HelloWingPlugin.wingplg, plugin manager">
  </a>
  <figcaption>元数据声明 ID、SDK 和版本，宿主从生成的 .wingplg 加载实现</figcaption>
</figure>

## 用 TestPlugin 验证一次宿主调用

最小示例能验证宿主加载和初始化。要测试文档 API，使用同一发行源码中的 TestPlugin。配置宿主构建时启用 `WINGHEX_BUILD_TEST_PLUGIN`，构建并在开发宿主中启用 TestPlugin。打开 WingHexExplorer2 的 Linux 可执行文件，从 **TestPlugin → 测试** 打开测试窗口，切到 **读取器**，将偏移和长度分别设为 0 和 4，点击 **ByteArray**。窗口应输出 `[ReadByteArray] 7f 45 4c 46`。

在自己的插件中使用 `readBytes()` 时，先确认文档有效，再检查返回数组的实际长度。页面没有打开、目标文档失效或读到文件末尾时，都可能拿不到预期的四字节。要在整个操作中固定目标，可用 SDK 的 `WingHexDocument` 和 `use()` 作用域。 [逐站跟踪一次读取]({{ '/docs/zh/plugins/debugging/' | relative_url }})
