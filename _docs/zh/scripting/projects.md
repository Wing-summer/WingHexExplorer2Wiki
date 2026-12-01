---
title: "脚本项目与打包"
permalink: /docs/zh/scripting/projects/
locale: zh-CN
translation_url: /docs/en/scripting/projects/
toc: true
sidebar:
  nav: guide-zh
---

## 打包一个多文件项目

1. 从发行源码取得整个 `examples/luau-project/script/` 示例目录。在 **文件 → 打开项目**选择 `luau-project.wluaproj`，核对项目树显示 `main.luau` 和依赖模块。 [项目源码]({{ site.data.project.repository }}/tree/{{ site.data.project.source_ref }}/examples/luau-project/script)
2. 通过项目属性确认类型为普通脚本，入口为 `main.luau`。静态 `require` 会收集项目内依赖。动态载入的脚本应显式声明。项目资源按相对路径打包。
3. 选择 **构建 → 打包**并保存 `example.wscr`，或在项目目录运行下面的命令。新建包之后与现有项目分开验证。在测试文档上运行成功后，核对输出和示例说明。

```sh
WingHexExplorer2 --package luau-project.wluaproj -o example.wscr
```

{% include screenshot.html id="script-project-debug-zh" alt="项目树显示 main.luau、lib 模块、资源目录和 .luaurc" %}

默认打包 Luau 源码。要包含编译后的字节码，请在构建对话框选择字节码，或使用 `--bytecode`。宿主从项目文件或 `.wscr` 启动项目。如果打包失败，检查项目根、入口路径、没有解析成功的 `require` 和资源声明。 [项目与包格式]({{ site.data.project.repository }}/blob/{{ site.data.project.source_ref }}/docs/luau-projects.md)

## 从脚本仓库运行

从 **设置 → 应用设置 → 其他 → 打开配置文件夹** 定位用户数据目录；其下的 `scripts/` 是用户脚本根目录。在该目录创建一个分类子目录，把 `example.wscr` 放在该目录的第一层。在完整编辑器的 **脚本**页打开该分类并运行入口。普通 `.luau` 文件也可以直接放在这一层。需保留项目配置和模块路径的脚本应使用包。可在脚本设置编辑用户分类的名称、图标及右键菜单开关。 [脚本仓库说明]({{ site.data.project.repository }}/blob/{{ site.data.project.source_ref }}/docs/script-repositories.md)

## 在独立目录运行脚本包

用本地 Debug 构建测试自己生成的未签名包。把 `example.wscr` 复制到独立目录，从该目录执行 `WingHexExplorer2 --headless example.wscr`，命令指向 Debug 构建的可执行文件。核对退出状态为 0、输出包含 `luau-project: ok`。入口会在从包运行时读取包内的 `assets/note.md`，因此这次执行也能检查资源是否随产物一起打包。

若源码和包的输出不同，先确认这次运行的是新生成的文件。检查入口的静态模块引用，以及资源路径从项目根目录拼写是否一致。改完后重新打包并从独立目录复验。

在 Release 宿主中从用户可写目录执行时，改用已签名且受信任的包。将匹配宿主证书库的指纹写入项目的 `certificate`，打包时追加 `--sign-key signer.pem`。如果报 `Bundle certificate verification failed`，先核对签名与证书信任，再检查脚本入口。 [签名与证书库]({{ site.data.project.repository }}/blob/{{ site.data.project.source_ref }}/docs/luau-projects.md)

<figure>
  <a href="{{ '/assets/figures/scripting-projects-zh.svg' | relative_url }}">
    <img src="{{ '/assets/figures/scripting-projects-zh.svg' | relative_url }}" width="1260" height="348" loading="lazy" decoding="async" alt="开发项目, luau-project.wluaproj, entry + modules + resources. 交付产物, example.wscr, run from a separate directory">
  </a>
  <figcaption>从独立目录运行 WSCR 包，可确认入口、依赖和资源随包交付</figcaption>
</figure>
