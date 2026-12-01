---
title: WingHexExplorer2 插件调用机制
permalink: /posts/plugin-calls/
series: technical
toc: true
excerpt: 插件 SDK 如何建立调用契约，借助 Qt 元对象分派请求，并在 PluginSystem 中解析调用者及其文档上下文。
---

## 接口契约与调用方向

原生插件和宿主分别编译。SDK 为插件提供带有确定参数与返回类型的 C++ 函数，宿主负责实现这些函数所代表的能力，例如读取字节、定位光标、登记界面组件和调用服务。插件调用宿主接口时，通过 Qt 元对象描述找到实现入口。宿主窗口、停靠布局和文件缓冲区仍由宿主维护。

一次插件侧调用包含四步：

| 层 | 输入 | 职责 |
| --- | --- | --- |
| SDK 函数 | 插件提供的业务参数 | 定义公开签名、返回值及调用方式 |
| `SETUP_CALL_CONTEXT` | 函数名、成员函数指针及当前调用表 | 生成签名键，取得宿主的 `QMetaMethod` |
| Qt 元调用 | 接收对象、调用者、业务参数和返回值存储 | 按元方法描述执行目标槽 |
| `PluginSystem` | 发送对象和业务参数 | 校验调用方，定位文档或服务，执行具体操作 |

插件装载时建立的是这条调用路径的上下文；按钮点击、脚本绑定或其他插件逻辑可以在其后触发多次调用。宿主主动调用插件实现的生命周期方法、已登记的操作或事件回调，是另一条调用方向。以菜单动作为例，宿主先分派动作，动作回调内部才可能通过上表所示的路径读写文档。

## 宿主如何建立调用表

`PluginSystem` 构造时从自己的 Qt 元对象遍历方法，并按两项条件收录方法：公开槽，首个参数的元类型为 `const QObject *`。对于每个符合约定的入口，宿主用方法名和**首参之后**的参数类型 ID 生成 `FunctionSig`，把完整的 `QMetaMethod` 作为值存入调用表。

这种映射同时保留了两种签名。按 SDK 签名查表时，键只有插件交付的业务参数。执行时使用 Qt 保留的完整签名，宿主因此可以得到调用者。不同重载按业务参数类型区分，返回类型由实际调用时的返回参数与元方法对应。

<figure>
  <a href="{{ '/assets/figures/plugin-load.svg' | relative_url }}">
    <img src="{{ '/assets/figures/plugin-load.svg' | relative_url }}" width="1260" height="621" loading="lazy" decoding="async" alt="宿主装载候选插件，经原生或 Luau 载体创建对象，再完成初始化和登记">
  </a>
  <figcaption>装载产生插件实例，调用表在初始化前交付</figcaption>
</figure>

普通插件装载时，`applyFunctionTables()` 通过 `CallTableEvent` 将调用表及接收对象交给插件。SDK 内部的 `WingPluginCallsCore` 处理这次事件。该过程发生在 `init()` 之前，插件构造函数中的对象尚未收到调用表。插件创建 `WingPluginWidget` 时，窗口从所有者取得表和接收对象，并保存插件身份。因而一个按钮即使位于插件窗口内，宿主识别出的调用者仍是该插件实例。

[宿主建表和装载时机]({{ site.data.project.repository }}/blob/{{ site.data.project.source_ref }}/src/class/plugin/pluginsystem.cpp) · [SDK 接收调用表]({{ site.data.project.sdk_repository }}/blob/{{ site.data.project.sdk_ref }}/wingplugincalls.cpp) · [插件窗口的调用上下文]({{ site.data.project.sdk_repository }}/blob/{{ site.data.project.sdk_ref }}/wingpluginwidget.cpp)

## 公共宏与 Qt 元对象分派

`SETUP_CALL_CONTEXT` 是这组 SDK 函数的共同入口。它用 `__func__` 得到名称，并从成员函数指针的参数类型生成元类型 ID；签名键可以在同一个函数内复用。宏从当前对象的调用表取得对应的 `QMetaMethod`。类型无法组成签名或签名不在表中时，SDK 会留下 `[InvokeCall]` 诊断信息。

随后由 SDK 函数显式调用 `QMetaMethod::invoke()`。接收对象来自 `callReceiver()`，首个实参由 `getSender()` 提供，业务参数随后传入。具有返回值的接口还会提供 `qReturnArg`，由元调用把返回值写入 SDK 的局部变量。元对象描述负责方法匹配和调用；当接口指定 `Qt::DirectConnection` 时，目标槽立即在发起调用的线程执行。线程约束仍由各接口约定，直接连接本身不会将操作转交给 GUI 线程。

注册自定义参数时应保持 SDK、插件与宿主使用相同的类型声明。遇到查表失败，先核对构建所用 SDK 和参数类型。若已取得有效的元方法，则继续核对调用方式、返回值类型和实际传入的对象。

[公共宏和签名生成]({{ site.data.project.sdk_repository }}/blob/{{ site.data.project.sdk_ref }}/wingcore.h) · [SDK 调用实现]({{ site.data.project.sdk_repository }}/blob/{{ site.data.project.sdk_ref }}/iwingplugincalls.cpp)

## 宿主如何解析调用上下文

`PluginSystem` 的文档接口通过发送对象识别所属插件，并检查对象类型及停用状态。定位文档时，插件若在当前上下文中选定了文档句柄，宿主会查询该插件的句柄记录。当前句柄不存在时，由接口选择适用的回退；例如读取入口在没有指定句柄时使用主窗口的活动页。已经指定的句柄若解析失败，读取返回空结果。持有明确的文档上下文，可以让一组操作针对同一份文档，并使目标选择独立于当前可见的标签。

查表失败、元调用未成功、宿主无法定位文档和文档的实际短读属于不同层级。SDK 读取函数会初始化一个空的 `QByteArray`，因此单看空数组无法区分这些原因。宿主侧的发送者校验、句柄选择以及读出的实际长度，分别提供了定位依据。

插件间服务调用在宿主内部还有一次路由。`invokeService()` 把插件 ID、服务名、连接类型及参数描述交给 `PluginSystem::invokeServiceImpl()`。原生目标匹配接收插件的 Qt 元方法，并补入表示调用方的 `SenderInfo`。Luau 目标查找其导出的服务，把参数经 Qt 值转换交给目标 VM，再按请求类型转换返回值。普通文档调用与跨插件服务共用宿主管理的身份和生命周期，各自查找的是不同的目标。

[原生分派与句柄解析]({{ site.data.project.repository }}/blob/{{ site.data.project.source_ref }}/src/class/plugin/pluginsystem.cpp) · [Luau 服务的参数与返回值转换]({{ site.data.project.repository }}/blob/{{ site.data.project.source_ref }}/src/luau/runtime/scriptserviceapi.cpp)

## 实例：TestPlugin 读取 ELF 签名

TestPlugin 的 `ReaderTestForm` 是 `WingPluginWidget`。点击 **ByteArray** 后，回调从界面取出偏移和长度，并调用 SDK 的 `readBytes()`。输入 `0` 和 `4` 时，该调用沿以下路径分派：

```text
ReaderTestForm::readByteArray()
  → IWingPluginCallsOp::readBytes(0, 4)
  → SETUP_CALL_CONTEXT：用 readBytes(qsizetype, qsizetype) 取出 QMetaMethod
  → QMetaMethod::invoke()：传入 PluginSystem、TestPlugin、0 和 4
  → PluginSystem::readBytes(sender, offset, count)
  → pluginCurrentEditor() → EditorView::readBytes()
```

SDK 实现显示了查表、传参和返回值的对应关系：

```cpp
QByteArray IWingPluginCallsOp::readBytes(qsizetype offset,
                                         qsizetype count) const {
    SETUP_CALL_CONTEXT(&IWingPluginCallsOp::readBytes);
    QByteArray ret;
    m.invoke(callReceiver(), Qt::DirectConnection, qReturnArg(ret), getSender(),
             offset, count);
    return ret;
}
```

宿主首先核对 `sender`，随后把已定位的文档、偏移和长度交给浏览页。浏览页检查读取上限，在读锁内读取文档。以活动 ELF 文件为例，前四字节为 `7f 45 4c 46`，由 Qt 元调用写回 `ret`，最后由 TestPlugin 格式化显示。字节数组从文档到插件的返回路径与请求方向相反，期间无需把浏览页和缓冲区对象暴露给按钮回调。

[按钮回调]({{ site.data.project.repository }}/blob/{{ site.data.project.source_ref }}/TestPlugin/readertestform.cpp) · [浏览页读取实现]({{ site.data.project.repository }}/blob/{{ site.data.project.source_ref }}/src/control/editorview.cpp) · [调试断点和可复现实验]({{ '/docs/zh/plugins/debugging/' | relative_url }})
