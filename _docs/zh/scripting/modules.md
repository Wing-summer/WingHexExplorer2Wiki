---
title: "Luau 模块"
permalink: /docs/zh/scripting/modules/
locale: zh-CN
translation_url: /docs/en/scripting/modules/
toc: true
sidebar:
  nav: guide-zh
---

## 选择导入入口

| 形式 | 用途与示例 |
| --- | --- |
| `require("./parser")` | 从当前源码所在目录载入项目模块。包内路径应保持一致。 |
| `require("@s/binary")` | 使用随宿主分发的 Luau 标准模块，如 `binary`、`analysis`、`bundle`。 |
| `require("@b/qt")` | 指定宿主内置绑定，如 Qt 类、显式 `@b/` 模块。 |
| `reader`、`ctl`、`hex` | 文档读取、控制和类型等宿主提供的全局入口。 |

静态 `require` 会影响项目打包收集的文件。需要使用项目别名或动态导入时，在项目中验证配置并声明所需的动态模块。分析时与运行时均应能解析该依赖。

## 保留文本、二进制和整数的含义

`string` 可保存包含零字节的二进制数据。遇到要求 `ustring` 的 Qt 文本接口，请按绑定签名进行文本转换，保留读取的原始字节用于比较。Qt 缓冲区可能使用 `bytearray`。在大偏移或文件长度接口中，`int64`、`uint64` 可保留普通 Luau `number` 无法精确表示的整数。

## 查找接口与重载

查看编辑器内的符号目录，核对版本附带的 `luaudef` 定义，并用编辑器提示确认参数和返回值。Qt 类的构造方式和常规 Luau 表不同，构造方式以安装版本中显示的签名为准，实例方法以冒号调用。 [公开宿主模块]({{ site.data.project.repository }}/blob/{{ site.data.project.source_ref }}/docs/luau-modules.md) · [Luau 官方语法](https://luau.org/syntax/) · [Luau 标准库](https://luau.org/library/)

{% include screenshot.html id="script-project-symbols-zh" alt="脚本编辑器中的符号表显示模块和成员" caption="从符号表展开模块，并查看目标成员的声明" %}

## 在不同环境中定位导入错误

缩短测试脚本，使它只加载一个模块并打印可检查的结果。记录从普通脚本、插件、还是无头任务启动。当模块加载但后续方法报错时，查看参数与返回值的类型，并特别检查字节串的长度。如果数据中包含 NUL 或超过 Luau 数字精度的整数，用保留其表示的接口检查。

<figure>
  <a href="{{ '/assets/figures/scripting-modules-zh.svg' | relative_url }}">
    <img src="{{ '/assets/figures/scripting-modules-zh.svg' | relative_url }}" width="1260" height="462" loading="lazy" decoding="async" alt="项目内模块, require(&quot;./lib/example&quot;), resolve relative to the caller. 标准模块, require(&quot;@s/analysis&quot;), deployed with the application. 宿主绑定, require(&quot;@b/winghex&quot;), check the execution context">
  </a>
  <figcaption>项目相对路径以调用方为基准，标准模块和宿主绑定通过各自的前缀加载</figcaption>
</figure>

## 逐个排查项目导入

在项目入口旁创建 `parser.luau`，写入 `return { signature = "7f454c46" }`。入口使用下面这段代码。运行入口后预期输出 `7f454c46`。如果源码能运行，包里却找不到模块，先比对这个静态相对路径和包里的模块清单。把同一行复制到另一个目录会改变相对路径所指的位置。

```lua
local parser = require("./parser")
assert(parser.signature == "7f454c46", "Unexpected parser module")
print(parser.signature)
```
