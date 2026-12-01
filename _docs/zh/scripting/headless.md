---
title: "无头脚本"
permalink: /docs/zh/scripting/headless/
locale: zh-CN
translation_url: /docs/en/scripting/headless/
toc: true
sidebar:
  nav: guide-zh
---

## 执行单次任务

下载 [hello.luau]({{ '/assets/examples/hello.luau' | relative_url }})，在它所在目录运行：

```sh
WingHexExplorer2 --headless hello.luau
```

预期看到 `Hello from WingHexExplorer2` 并返回退出状态 `0`。在编写批处理时检查进程退出码，将结果写入标准输出，把警告、错误和诊断保留在标准错误。无头模式不加载编辑器界面，不能读取 GUI 当前文档或用 `input()` 交互。用脚本配置或明确路径提供输入。

{% include screenshot.html id="script-headless-run-zh" alt="终端执行无界面脚本，输出问候语和退出状态 0" caption="同一次运行的脚本输出和进程退出状态" %}

## 批量读取文件签名

按[编辑与保存]({{ '/docs/zh/user/edit-and-save/' | relative_url }})导出四字节签名。保留 `elf-signature.bin`，再将首字节覆写为 `FF`，另存为 `elf-signature-edited.bin`。把 [batch-signatures.luau]({{ '/assets/examples/batch-signatures.luau' | relative_url }}) 放在两份文件所在目录，执行：

```sh
WingHexExplorer2 --headless batch-signatures.luau
```

脚本以只读方式逐个打开路径，每个文件读取四字节后立即关闭。成功时结果分别为 `elf-signature.bin  7f454c46` 与 `elf-signature-edited.bin  ff454c46`。把一个路径改为不存在的文件，再执行一次以检查错误和非零退出状态。批量解析超大文件时，沿用按字段读取的方法，并在读完每个输入后释放文件。

## 区分一次性任务和常驻服务

一次性模式接收一个位置参数。要在同一宿主进程内调度多个任务，可使用 `--headless --live`。常驻模式不接收位置脚本，管理命令走服务连接。调试时先在本机回环地址验证任务的提交、状态、停止和退出。部署前按协议文档配置 TLS 与访问认证。

## 诊断终端问题

先读取标准错误，核对输入路径、宿主版本和脚本是否已启用。脚本引用界面或当前文档时，改用无头模式支持的接口。运行脚本项目或包时，使用对应的项目文件或受支持的包产物。 [无头协议和客户端示例]({{ site.data.project.repository }}/blob/{{ site.data.project.source_ref }}/docs/headless.md) · [打包和仓库]({{ '/docs/zh/scripting/projects/' | relative_url }})

## 检查输出和退出状态

从明确的工作目录执行一次任务，把输入文件设为测试副本。记录标准输出、标准错误和退出状态。再用一个错误路径重复，确保调用方可以区分成功与失败。需要持续交互时，应在任务内定义输入和退出方式，并用独立的终端测试正常结束路径。

<figure>
  <a href="{{ '/assets/figures/scripting-headless-zh.svg' | relative_url }}">
    <img src="{{ '/assets/figures/scripting-headless-zh.svg' | relative_url }}" width="1260" height="348" loading="lazy" decoding="async" alt="单次任务, --headless, stdout / stderr / exit status. 常驻脚本, --headless --live, service connection / explicit exit">
  </a>
  <figcaption>单次任务通过标准输出、标准错误及退出状态报告结果。常驻脚本还需管理服务连接</figcaption>
</figure>

## 在调用端区分成功与失败

下面的命令从安装了 WingHexExplorer2 的 POSIX 终端运行。把 `hello.luau` 保存到当前目录。脚本消息进入 `result.txt`，诊断进入 `run.log`。将文件名改成一个不存在的路径后重跑，验证失败时执行的是错误分支。只有在退出状态成功后才把输出交给下一步。

```sh
if WingHexExplorer2 --headless hello.luau >result.txt 2>run.log; then
    cat result.txt
else
    cat run.log >&2
fi
```
