var store = [{
        "title": "C++ Plugins",
        "excerpt":"Prepare the toolchain and example Use the Qt version, compiler, and target architecture required by the host release. Check out that release’s source and initialize its SDK submodule. The example uses the host’s CMake helper and SDK. Check its headers and the host settings for the exact SDK number. SDK...","categories": [],
        "tags": [],
        "url": "/docs/en/plugins/cpp/",
        "teaser": null
      },{
        "title": "Plugin Debugging",
        "excerpt":"Debug a native plugin Build with a host-compatible toolchain and retain debug symbols. Use a separate development installation and test data. Deploy the plugin to the relevant folder and enable its ID in plugin settings. Launch or attach to the host from an IDE. Set breakpoints in init and in...","categories": [],
        "tags": [],
        "url": "/docs/en/plugins/debugging/",
        "teaser": null
      },{
        "title": "Device Plugins",
        "excerpt":"Open shared memory with native plugins Enable TestPlugin and ShareMemoryDrv in a local development build with the matching SDK. Build them using the CMake options WINGHEX_BUILD_TEST_PLUGIN and WINGHEX_BUILD_SHARED_MEM_EXT, respectively. TestPlugin source · ShareMemoryDrv source In the main window’s script console, run assert(TestPlugin.createTestShareMem(\"WingHexDemo\")). Choose File → Open device → Shared memory...","categories": [],
        "tags": [],
        "url": "/docs/en/plugins/devices/",
        "teaser": null
      },{
        "title": "Distribute Plugins",
        "excerpt":"Build the distribution artifact Compile C++ plugins as native modules for the target platform with a compatible Qt and SDK. Include dependencies the plugin needs and you can redistribute. Package Luau plugins from .wluaproj into ordinary .wingplg or device .wingdrv bundles. Verify the entry, imported modules, and declared resources. A...","categories": [],
        "tags": [],
        "url": "/docs/en/plugins/distribution/",
        "teaser": null
      },{
        "title": "Plugin Development Setup",
        "excerpt":"Choose a plugin type Project Output Interface and data boundary Native ordinary plugin .wingplg library Implements IWingPlugin to register menus, panels, or events. Luau ordinary plugin .wingplg bundle The .wluaproj kind is plugin, and the entry returns a plugin object. Native device plugin .wingdrv library Implements IWingDevice to provide a...","categories": [],
        "tags": [],
        "url": "/docs/en/plugins/environment/",
        "teaser": null
      },{
        "title": "Plugin Lifecycle",
        "excerpt":"Register capabilities at the appropriate stage Stage Plugin responsibility Initialization Read plugin settings, verify required resources, and prepare runtime state. Report failure if initialization cannot complete. Host registration Declare UI contributions, events, or services through the interface for the plugin kind. Native ordinary plugins subscribe through registeredEvents(). Callbacks and services...","categories": [],
        "tags": [],
        "url": "/docs/en/plugins/lifecycle-and-api/",
        "teaser": null
      },{
        "title": "Luau Plugins",
        "excerpt":"Run an ordinary plugin Copy the entire examples/plugins/hello/ directory from the release source. Open the script editor from the full host and open hello.wluaproj. Check the project kind and the main.luau entry. Luau plugin example Choose Debugger → Run. In the main window, open the Byte inspector tab and click...","categories": [],
        "tags": [],
        "url": "/docs/en/plugins/luau/",
        "teaser": null
      },{
        "title": "Write and Undo",
        "excerpt":"Prepare a writable copy Follow Edit and Save to export the four-byte elf-signature.bin. Open a writable copy, make it active, and unlock editing. The script uses @s/analysis to access the active document and checks the original signature before writing to offset 0x00. Overwrite the byte and verify the result local...","categories": [],
        "tags": [],
        "url": "/docs/en/scripting/ctl/",
        "teaser": null
      },{
        "title": "Run and Debug",
        "excerpt":"Debug a Luau project Keep the directory structure of examples/luau-project/script/. In the script editor, choose File → Open project, select luau-project.wluaproj, and expand lib/ and assets/ in the project tree. Project source Set a breakpoint on the line that prints luau-project: ok in main.luau, then choose Debugger → Debug. When...","categories": [],
        "tags": [],
        "url": "/docs/en/scripting/debug-and-run/",
        "teaser": null
      },{
        "title": "Analyze Binary Files",
        "excerpt":"Annotate the WingHexExplorer2 file header Open the WingHexExplorer2 Linux executable in the full editor. Download elf-header.luau. Choose Script → Script editor, open the script, and select Debugger → Run. It reads the ELF signature, class, and byte order from the active document, then maps the fields using the ELF32 or...","categories": [],
        "tags": [],
        "url": "/docs/en/scripting/documents/",
        "teaser": null
      },{
        "title": "Script Editor",
        "excerpt":"Choose an editing and execution environment Open Script → Script editor from the main window to work within the full host. Use this route for scripts that access the current hex document, and activate that document first. If you only need to edit scripts, start WingHexExplorer2 --script file.luau. The standalone...","categories": [],
        "tags": [],
        "url": "/docs/en/scripting/editor/",
        "teaser": null
      },{
        "title": "Headless Scripts",
        "excerpt":"Run a one-shot task Download hello.luau and run this from its directory: WingHexExplorer2 --headless hello.luau Expect Hello from WingHexExplorer2 and exit status 0. Batch callers should check the process exit code. Use standard output for results and standard error for warnings, diagnostics, and failures. Headless execution has no editor window,...","categories": [],
        "tags": [],
        "url": "/docs/en/scripting/headless/",
        "teaser": null
      },{
        "title": "Luau Modules",
        "excerpt":"Choose an import form Form Purpose and examples require(\"./parser\") Load a project module relative to the script. Keep the paths consistent when packaging. require(\"@s/binary\") Use Luau modules shipped with the host, such as binary, analysis, and bundle. require(\"@b/qt\") Select a host builtin explicitly, such as the Qt bindings. reader, ctl,...","categories": [],
        "tags": [],
        "url": "/docs/en/scripting/modules/",
        "teaser": null
      },{
        "title": "Script Projects and Packages",
        "excerpt":"Package a multi-file project Get the entire examples/luau-project/script/ directory from the release source. Choose File → Open project, select luau-project.wluaproj, and check that the project tree shows main.luau and its dependencies. Project source In project properties, confirm that the kind is script and the entry is main.luau. Static require calls...","categories": [],
        "tags": [],
        "url": "/docs/en/scripting/projects/",
        "teaser": null
      },{
        "title": "First Luau Script",
        "excerpt":"Run a script in the editor Open the full editor and choose Script → Script editor. If the Script tab is missing, enable scripting in application settings and restart if prompted. Create an editor tab, enter the following line, and save it as hello.luau. You can also open the sample...","categories": [],
        "tags": [],
        "url": "/docs/en/scripting/quick-start/",
        "teaser": null
      },{
        "title": "Read Documents",
        "excerpt":"Read the ELF header field by field On Linux, open WingHexExplorer2 itself and make the executable the active document. Run this example in the full-mode script editor. Offsets are zero-based and the second argument counts bytes. Check the signature before reading the adjacent class field. local analysis = require(\"@s/analysis\") local...","categories": [],
        "tags": [],
        "url": "/docs/en/scripting/reader/",
        "teaser": null
      },{
        "title": "Script Settings and Formatting",
        "excerpt":"Configure the scripting environment Scripting settings in the main window govern whether scripting is enabled, repository categories, and file operation policies. Reading files, creating files, overwriting existing files, and removing or moving files have different rules. If an operation is denied, check whether it modifies an existing file and whether...","categories": [],
        "tags": [],
        "url": "/docs/en/scripting/settings-and-format/",
        "teaser": null
      },{
        "title": "Script UI and Utilities",
        "excerpt":"Use Qt UI from a graphical script @b/qt provides the Qt bindings. Run this example in the full-mode script console and check the message title, text, and confirmation button. local qt = require(\"@b/qt\") qt.QMessageBox.information(nil, \"Header check\", \"ELF signature: 7F 45 4C 46\") The graphical script displays the file signature through...","categories": [],
        "tags": [],
        "url": "/docs/en/scripting/ui-and-utilities/",
        "teaser": null
      },{
        "title": "Binary Comparison",
        "excerpt":"Open two versions Prepare the Windows distribution files for 7-Zip 21.07 and 22.01 as two TAR archives. Choose Edit → Compare from the main window, or launch the standalone comparison from a terminal. WingHexExplorer2 --diff 7-Zip_21.07.win.tar 7-Zip_22.01.win.tar Put 21.07 on the left and 22.01 on the right, then select Compare...","categories": [],
        "tags": [],
        "url": "/docs/en/user/binary-comparison/",
        "teaser": null
      },{
        "title": "Edit and Save",
        "excerpt":"Inspect the data Open a writable copy. The address column shows each row’s starting offset. A two-digit hex value represents one byte, and the decoded text column interprets bytes with the selected encoding. Use the numeric panel to inspect values under the cursor. Check byte order when interpreting multiple bytes...","categories": [],
        "tags": [],
        "url": "/docs/en/user/edit-and-save/",
        "teaser": null
      },{
        "title": "File Operations",
        "excerpt":"Open the right source Under File, New creates an unsaved buffer. Open loads a regular file, Open workspace reads a .wingpro source reference and its marks, and Open device uses an enabled device extension. With several open files, verify the active tab before saving or deleting bytes. Use Recent files...","categories": [],
        "tags": [],
        "url": "/docs/en/user/file-operations/",
        "teaser": null
      },{
        "title": "Installation",
        "excerpt":"Choose a release package Check the release version, operating system, and architecture before selecting an asset. Installer and portable package availability varies by release. Follow its installation or extraction instructions and keep the accompanying runtime libraries and resources together. Before installing plugins, note the application, Qt, and plugin SDK versions...","categories": [],
        "tags": [],
        "url": "/docs/en/user/installation/",
        "teaser": null
      },{
        "title": "Editor Interface",
        "excerpt":"Window regions Region Purpose Ribbon Use File to open and save, Edit to modify, search, and annotate, and View to configure the layout and current file display. Script and plugin tabs depend on application settings. Editor area Tabs contain files or devices. Ribbon commands target the active editor view, so...","categories": [],
        "tags": [],
        "url": "/docs/en/user/interface/",
        "teaser": null
      },{
        "title": "Very Large Files",
        "excerpt":"Open a terabyte-scale file Terabyte-scale files require the 64-bit build. Check the source size in Edit → File information, then use Edit → Go to to enter an offset near the end. For a file of N bytes, the final byte is at the zero-based offset N − 1. Enter...","categories": [],
        "tags": [],
        "url": "/docs/en/user/large-files/",
        "teaser": null
      },{
        "title": "Manage Plugins",
        "excerpt":"Install and enable Get a plugin from a trusted publisher and check its host version, SDK, operating system, and architecture requirements. Ordinary plugins use .wingplg; device plugins use .wingdrv. In Settings → Application → Other, open the application data folder. Follow the publisher’s instructions to place the plugin in a...","categories": [],
        "tags": [],
        "url": "/docs/en/user/plugins/",
        "teaser": null
      },{
        "title": "Quick Start",
        "excerpt":"Open WingHexExplorer2 itself Launch the main window. Choose File → Open and select the program’s own executable. On Windows, select WingHexExplorer2.exe in the installation directory. On Linux, select the installed or built ELF executable. Check that the address column starts at 0x00. The hex view displays raw bytes and the...","categories": [],
        "tags": [],
        "url": "/docs/en/user/quick-start/",
        "teaser": null
      },{
        "title": "Find and Jump",
        "excerpt":"Find the ELF signature Open WingHexExplorer2’s executable and choose Edit → Find. Select Hexadecimal, enter 7F 45 4C 46, and leave the scope at None to search the full document. The first match in the Linux executable should be at 0x00. Switch to ASCII and search for ELF. This omits...","categories": [],
        "tags": [],
        "url": "/docs/en/user/search-and-compare/",
        "teaser": null
      },{
        "title": "Cursor and Selections",
        "excerpt":"Confirm the affected range Click a byte to position the cursor. Drag to select a range. Each hex digit is a nibble, while file offsets count bytes. Before filling, deleting, copying, or saving a selection, verify the highlighted range and status bar. With multiple selections, use a fixture to verify...","categories": [],
        "tags": [],
        "url": "/docs/en/user/selections/",
        "teaser": null
      },{
        "title": "Application Settings",
        "excerpt":"Choose the scope of the setting Open Settings → Application. The current document view also has display commands. Before adjusting a setting, distinguish the application preference from the current view’s configuration. Page Preference How to check it General Language, theme, interface font, and startup window state Check labels, colors, and...","categories": [],
        "tags": [],
        "url": "/docs/en/user/settings/",
        "teaser": null
      },{
        "title": "Views and Layouts",
        "excerpt":"Switch between documents With several files open, use their tabs to choose the active editor. Check the active tab before searching, copying, saving, or closing. To display two documents at once, drag a dock tab to the target area and check the docking preview before releasing it. Use the standalone...","categories": [],
        "tags": [],
        "url": "/docs/en/user/windows/",
        "teaser": null
      },{
        "title": "Bookmarks and Workspaces",
        "excerpt":"Mark the executable header Open the WingHexExplorer2 Linux executable. Jump to 0x04, choose Edit → Bookmark, and enter EI_CLASS. Select the four bytes at 0x00–0x03. Choose Edit → Add annotation, pick a background color, and enter EI_MAG. Check that the annotation covers 7F 45 4C 46. Verify the offsets and...","categories": [],
        "tags": [],
        "url": "/docs/en/user/workspaces/",
        "teaser": null
      },{
        "title": "C++ 插件",
        "excerpt":"准备工具链和示例 准备与宿主发行版匹配的 Qt、编译器和目标架构。检出发行版源码并初始化 SDK 子模块。本示例使用宿主提供的 CMake 辅助函数及 SDK。SDK 号以该版头文件和宿主设置中显示的值为准。 SDK 头文件 将以下三个文件保存到同一目录： CMakeLists.txt包含宿主的 add_wing_plugin，并选择普通插件输出。 HelloWingPlugin.cpp继承 IWingPlugin，提供初始化、卸载、名称和说明。 HelloWingPlugin.json声明稳定 ID、SDK 号和版本。Qt 元对象从这里取得元数据。 构建并检查 在这三个文件所在目录运行，替换源码路径： cmake -S . -B build -DWINGHEX_SOURCE=/path/to/WingHexExplorer2 -DCMAKE_BUILD_TYPE=Release cmake --build build --config Release 确认生成 HelloWingPlugin.wingplg。多配置生成器通常将其放到 build/Release/。按插件安装指引放入受信任的位置，再在插件管理中启用 ID HelloWingPlugin。确认显示名称为 Hello Wing Plugin，且重新加载后状态正常。这个最小示例只实现生命周期；扩展 Ribbon、菜单和文档接口时，可逐项参考宿主自带的 TestPlugin。 原生插件示例 原生插件 TestPlugin 通过宿主注册操作，并在独立面板中提供测试功能 原生插件 TestPlugin...","categories": [],
        "tags": [],
        "url": "/docs/zh/plugins/cpp/",
        "teaser": null
      },{
        "title": "插件调试",
        "excerpt":"调试原生插件 使用与宿主兼容的工具链构建插件并保留调试符号。准备独立的开发安装和测试数据。 将插件部署到该安装的对应目录，在插件设置中启用 ID。用 IDE 启动或附加到宿主进程，给 init 和一个由用户操作触发的回调设置断点。 启动宿主并观察 init。检查设置对象、资源路径、返回值。触发插件命令并核对回调中的文档、偏移和参数。正常退出时检查清理流程。 跟踪 TestPlugin 读取 ELF 签名 按 C++ 插件教程准备带调试符号的宿主和 TestPlugin，确认调试器已加载所运行二进制的符号。打开 Linux 可执行文件，在 TestPlugin → 测试 → 读取器 中填写偏移 0、长度 4，点击 ByteArray。 断点 到达后检查 ReaderTestForm::readByteArray() 两个控件分别传入 0 和 4。 IWingPluginCallsOp::readBytes() 单步越过 SETUP_CALL_CONTEXT，确认 m.isValid()，签名带有宿主的首个发送者参数。 PluginSystem::readBytes() sender 是 TestPlugin。单步进入 pluginCurrentEditor()，确认所选页与打开的 ELF 文件一致。 EditorView::readBytes() 检查偏移、长度和返回数据。回到插件，窗口应显示...","categories": [],
        "tags": [],
        "url": "/docs/zh/plugins/debugging/",
        "teaser": null
      },{
        "title": "设备插件",
        "excerpt":"用原生插件打开共享内存 在匹配 SDK 的本地开发构建中启用源码仓库的 TestPlugin 和 ShareMemoryDrv。分别用 CMake 选项 WINGHEX_BUILD_TEST_PLUGIN 和 WINGHEX_BUILD_SHARED_MEM_EXT 构建这两个示例。 TestPlugin 源码 · ShareMemoryDrv 源码 在主窗口脚本控制台执行 assert(TestPlugin.createTestShareMem(\"WingHexDemo\"))。 选择 文件 → 打开设备 → 共享内存，输入 WingHexDemo。设备应显示 20 字节，解码列以 WingSummer 开头。右键十六进制区域，可查看 TestPlugin 注册的子菜单。 先关闭设备文档，再退出测试实例。 运行只读文件尾部示例 复制发行源码的 examples/plugins/device/ 目录，从完整编辑器打开 device.wluaproj，选择 调试器 → 运行。 设备示例源码 回到主窗口，选择 文件 → 打开设备 → File tail...","categories": [],
        "tags": [],
        "url": "/docs/zh/plugins/devices/",
        "teaser": null
      },{
        "title": "插件发布",
        "excerpt":"生成交付产物   C++ 插件构建为目标系统上的原生模块，随包提供允许再分发且运行所需的依赖。用与目标宿主兼容的 Qt 和 SDK 构建。Luau 插件从 .wluaproj 打包，生成普通插件 .wingplg 或设备插件 .wingdrv。核对入口、依赖模块和声明的资源。   Luau 包可以保留源码，或把可执行模块编译为字节码。资源路径相对于项目根目录。打包后在独立测试环境加载实际产物，验证源目录已移走时仍能找到包内资源。 项目与包格式   配置签名并验证安装   按宿主的证书规则准备签名证书和受信任的注册环境。Luau 项目填对应指纹，构建时选择匹配的签名私钥；原生插件按其元数据和宿主签名工具的规则构建。私钥仅用于签名，应和可分发产物分别保存。      在测试安装部署实际附件，检查插件管理中的 ID、版本和状态。安装说明注明目标宿主版本及 SDK。   验证普通插件的一个入口及退出后的清理，或设备插件的读取、定位、关闭和重复打开。可写设备还要验证错误时的返回值及已写入范围。   如果包能构建但宿主不能加载，先比对签名、证书、SDK 与依赖，再检查入口和运行期日志。 宿主证书要求                 在目标安装中检查插件记录和证书设置                 在目标安装中检查插件记录和证书设置   用发布文件复测签名和依赖      构建前记录插件 ID 和版本。Luau 源码包、字节码包都可以测试，但发布时应清楚标明实际交付的文件。   把普通插件放到测试宿主识别的 plugin/，设备插件放到 devdrv/。退出开发会话，移开旧版本，重启测试宿主后再核对插件 ID 和加载状态。   在与源码无关的目录下复测。普通插件至少运行一次动作或服务，设备插件至少完成打开、跳转、末尾读取和正常关闭。签名或信任状态变化后，应重新执行同一组步骤。                 用待发布的产物核对 SDK 和依赖、签名信任状态，以及实际加载和运行结果  ","categories": [],
        "tags": [],
        "url": "/docs/zh/plugins/distribution/",
        "teaser": null
      },{
        "title": "插件开发环境",
        "excerpt":"选择插件类型 项目 输出 界面与数据边界 C++ 普通插件 .wingplg 原生库 实现 IWingPlugin，可以注册菜单、面板和事件。 Luau 普通插件 .wingplg 项目包 .wluaproj 的类型为 plugin，入口返回插件对象。 C++ 设备插件 .wingdrv 原生库 实现 IWingDevice，向浏览器提供数据设备。 Luau 设备插件 .wingdrv 项目包 .wluaproj 的类型为 device，实现设备回调。 设备插件适合提供独立数据源。为某个已打开的普通文件增加分析视图时，使用普通插件。普通脚本可在脚本编辑器独立运行，无需注册插件。 核对宿主与 SDK 版本 在宿主 设置 → 应用设置 → 常规 记录软件、Qt 和插件 SDK 版本。将这些值与目标发行包和源码标签对照。 C++ 插件使用与宿主兼容的 Qt、编译器、运行库和目标架构。检出发行版源码并初始化 WingPlugin 子模块。使用示例的 CMake...","categories": [],
        "tags": [],
        "url": "/docs/zh/plugins/environment/",
        "teaser": null
      },{
        "title": "插件生命周期",
        "excerpt":"在正确的阶段注册能力 阶段 插件职责 初始化 读取插件设置、检查必需资源、准备本次运行状态。初始化失败时返回失败结果，便于宿主报告。 宿主注册 根据普通或设备插件的接口声明界面、事件或服务。原生普通插件可用 registeredEvents() 订阅事件。 回调与服务 验证所需文档仍有效，按约定返回值。同步 Luau 回调应在本次调用中完成。 卸载 停止插件发起的活动、解绑插件管理的资源，并在适用时保存设置。卸载设备插件前先处理打开的设备文档。 普通插件可提供功能区按钮、十六进制右键菜单、停靠面板和设置页。注册文档专属界面时，为每个编辑视图创建自己的实例。插件应分别测试完整编辑器和它声明支持的独立模式。独立或无头模式中可用的界面入口取决于宿主。 TestPlugin 将原生操作注册给宿主，并通过可停靠的窗口提供交互 TestPlugin 将原生操作注册给宿主，并通过可停靠的窗口提供交互 公开原生接口给 Luau 在原生插件的 onRegisterScriptObj 中用同一个 ScopeBuilder 注册运行时对象和 .d.luau 定义。声明中的全局名称应与实际插件 ID 一致。运行一个调用验证返回值，再在脚本编辑器核对签名补全和定义定位。若运行成功但编辑器缺少补全，检查定义是否在注册阶段提交、资源路径可读以及签名与运行时一致。 SDK 定义文件指南 Luau 插件可在入口或初始化阶段导出服务。可以从宿主控制台调用普通插件示例的字节统计服务，核对长度、零字节和可打印字节的统计结果。 服务示例 · 插件调用原理 核对一个 C++ 绑定 TestPlugin 在 onRegisterScriptObj() 中用 scope.addFunction(\"testAdd\", ...) 注册两个整数参数，并通过 scope.addDefinitionFile() 提交资源中的...","categories": [],
        "tags": [],
        "url": "/docs/zh/plugins/lifecycle-and-api/",
        "teaser": null
      },{
        "title": "Luau 插件",
        "excerpt":"运行普通插件 从发行源码复制整个 examples/plugins/hello/ 目录。通过完整编辑器进入脚本编辑器，打开 hello.wluaproj。检查该项目的类型和 main.luau 入口。 Luau 插件示例 选择 调试器 → 运行。切回主窗口，应出现 Byte inspector 标签页。点击 Inspect bytes，按钮文字应变为 3 bytes, 1 NUL。 要检查回调，先停止开发插件，再在 init 或点击处理函数设置断点，执行 调试。处理函数中的局部信息可以用单步和变量视图查看。 关闭项目卸载开发插件。确认相应 UI 随之消失。若项目处理过宿主服务调用，按提示确认卸载。 运行示例并点击工具按钮后，功能区显示统计结果 运行示例并点击工具按钮后，功能区显示统计结果 理解入口和打包 require(\"@b/plugin\") 提供当前插件环境的 API，入口返回插件实例。名称和说明由回调提供；init 返回是否初始化成功，宿主随后收集并注册工具、事件和其他接口。该模块在普通脚本中不可用。 从源码根目录运行： WingHexExplorer2 --package examples/plugins/hello/hello.wluaproj -o hello.wingplg 确认生成 .wingplg 后再进行安装验证。分发时按照宿主规则配置证书，保护私钥，并在匹配发行版中检查签名和加载结果。打包错误与加载错误分别查看构建输出及宿主日志。 Luau 插件接口 把服务测试与按钮测试分开 普通插件可以在没有点击工具栏的情况下收到服务调用。完成加载并保留项目运行状态，在宿主控制台执行下面的示例。返回的表应包含 length...","categories": [],
        "tags": [],
        "url": "/docs/zh/plugins/luau/",
        "teaser": null
      },{
        "title": "写入与撤销",
        "excerpt":"准备可写副本 按编辑与保存导出四字节的 elf-signature.bin，打开并激活一份可写副本。确认“编辑锁定”已解除。脚本通过 @s/analysis 访问当前文档，先核对原始签名，再写入偏移 0x00。 执行覆写并核对结果 local analysis = require(\"@s/analysis\") analysis.current(function(document) assert(document:read_bytes(0, 4) == \"\\x7FELF\", \"Expected the original ELF signature\") analysis.transaction(document, \"ELF signature\", function() assert(document:write_bytes(0, \"\\xFF\"), \"Could not overwrite offset 0\") assert(document:read_bytes(0, 1) == \"\\xFF\", \"Read-back failed\") end) print(\"0x00: 7F -&gt; FF\") end) 脚本在导出的四字节副本中执行覆写，并读回校验结果 脚本在导出的四字节副本中执行覆写，并读回校验结果 验证撤销和保存 核对十六进制区的内容为 FF 45...","categories": [],
        "tags": [],
        "url": "/docs/zh/scripting/ctl/",
        "teaser": null
      },{
        "title": "运行与调试",
        "excerpt":"在 Luau 项目中调试 保留 examples/luau-project/script/ 的目录结构，在脚本编辑器用 文件 → 打开项目 打开 luau-project.wluaproj。展开项目树中的 lib/ 和 assets/。 项目源码 在 main.luau 打印 luau-project: ok 的语句上添加断点，选择 调试器 → 调试。暂停后展开 变量 中的 result，核对 length = 14、zero_bytes = 2。用 栈跟踪 确认当前文件和行号。 选择 继续，确认输出包含 luau-project: ok (14 bytes, 2 NUL bytes) 和 bundle API: ok。 单步检查统计模块 暂停在 main.luau...","categories": [],
        "tags": [],
        "url": "/docs/zh/scripting/debug-and-run/",
        "teaser": null
      },{
        "title": "分析二进制文件",
        "excerpt":"标注 WingHexExplorer2 的文件头 在完整编辑器中打开 WingHexExplorer2 的 Linux 可执行文件。下载 elf-header.luau。 在主窗口选择 脚本 → 脚本编辑器，打开脚本并选择 调试器 → 运行。脚本从当前文档读取 ELF 签名、位数和字节序，再按 ELF32 或 ELF64 的布局建立字段范围。 回到主窗口打开 标注 面板。双击 ELF.EI_CLASS 可定位到偏移 0x04。ELF.e_entry、ELF.e_phoff 和 ELF.e_shoff 的起止偏移随位数而变化。 ELF 文件头的着色范围和字段名称 ELF 文件头的着色范围和字段名称 按字段读取并生成标注 @s/binaryreader 负责检查读取边界并记录字段范围。@s/analysis 在验证完成后把这些范围作为一组标注应用到文档。一次撤销可撤回本次标注，也可将分析保存为工作区。 要继续解析节、段和目录，使用仓库中完整的 elfparser.luau 或 peparser.luau。复制整个示例目录，保留两个入口使用的 lib/。 ELF 与 PE 完整示例 核对脚本标注的字段 字段...","categories": [],
        "tags": [],
        "url": "/docs/zh/scripting/documents/",
        "teaser": null
      },{
        "title": "脚本编辑器",
        "excerpt":"选择编辑和执行环境 需要读取当前十六进制文档时，先在主窗口选中文档，再从 脚本 → 脚本编辑器 打开编辑器。只需编辑脚本时，可启动 WingHexExplorer2 --script file.luau。独立编辑器会打开指定文件，由 运行或 调试启动执行。 区域 用途 源码编辑区 修改独立脚本、项目模块和支持的文本资源。Luau 源码可显示诊断、跳转到定义和补全调用。 项目文件 检查活动项目的入口、模块和资源。项目打开后，运行目标是项目入口。 控制台 交互式执行代码并查看即时结果。适合检查值和验证单个 API 调用。 输出与调试面板 查看脚本输出。调试暂停后，使用变量、调用栈等信息定位错误。 用符号和诊断定位问题 打开读取文件头的脚本，在 document:read_bytes 处查看签名，确认参数是起始偏移和读取长度。 模块无法解析时，核对导入路径相对哪个脚本、项目是否已打开，以及使用的是 @s/ 还是 @b/。可在符号目录中查看宿主模块或插件公开接口。 完成修改后，在活动的示例文档上运行。预期输出为 Header: 7f454c46。若控制台能执行同类调用，而完整脚本失败，核对执行上下文、活动文档及模块路径。 模块解析 · 调试 检查补全与运行目标 在独立源文件中输入示例的 print 调用，先用补全确认符号，再查看诊断行，最后保存并运行。若控制台可执行同一行但文件没有输出，检查运行目标是否变成了项目入口。需要报告问题时记录源码页、项目入口和输出所在面板。 补全提供类型和签名，诊断定位源代码问题，运行输出显示脚本结果 区分脚本输出和应用日志 脚本控制台显示当前命令的执行结果。脚本用 log.info()、log.warn() 和 log.error() 写出的消息可在主窗口的 日志...","categories": [],
        "tags": [],
        "url": "/docs/zh/scripting/editor/",
        "teaser": null
      },{
        "title": "无头脚本",
        "excerpt":"执行单次任务 下载 hello.luau，在它所在目录运行： WingHexExplorer2 --headless hello.luau 预期看到 Hello from WingHexExplorer2 并返回退出状态 0。在编写批处理时检查进程退出码，将结果写入标准输出，把警告、错误和诊断保留在标准错误。无头模式不加载编辑器界面，不能读取 GUI 当前文档或用 input() 交互。用脚本配置或明确路径提供输入。 同一次运行的脚本输出和进程退出状态 同一次运行的脚本输出和进程退出状态 批量读取文件签名 按编辑与保存导出四字节签名。保留 elf-signature.bin，再将首字节覆写为 FF，另存为 elf-signature-edited.bin。把 batch-signatures.luau 放在两份文件所在目录，执行： WingHexExplorer2 --headless batch-signatures.luau 脚本以只读方式逐个打开路径，每个文件读取四字节后立即关闭。成功时结果分别为 elf-signature.bin 7f454c46 与 elf-signature-edited.bin ff454c46。把一个路径改为不存在的文件，再执行一次以检查错误和非零退出状态。批量解析超大文件时，沿用按字段读取的方法，并在读完每个输入后释放文件。 区分一次性任务和常驻服务 一次性模式接收一个位置参数。要在同一宿主进程内调度多个任务，可使用 --headless --live。常驻模式不接收位置脚本，管理命令走服务连接。调试时先在本机回环地址验证任务的提交、状态、停止和退出。部署前按协议文档配置 TLS 与访问认证。 诊断终端问题 先读取标准错误，核对输入路径、宿主版本和脚本是否已启用。脚本引用界面或当前文档时，改用无头模式支持的接口。运行脚本项目或包时，使用对应的项目文件或受支持的包产物。 无头协议和客户端示例 · 打包和仓库 检查输出和退出状态 从明确的工作目录执行一次任务，把输入文件设为测试副本。记录标准输出、标准错误和退出状态。再用一个错误路径重复，确保调用方可以区分成功与失败。需要持续交互时，应在任务内定义输入和退出方式，并用独立的终端测试正常结束路径。 单次任务通过标准输出、标准错误及退出状态报告结果。常驻脚本还需管理服务连接 在调用端区分成功与失败 下面的命令从安装了...","categories": [],
        "tags": [],
        "url": "/docs/zh/scripting/headless/",
        "teaser": null
      },{
        "title": "Luau 模块",
        "excerpt":"选择导入入口 形式 用途与示例 require(\"./parser\") 从当前源码所在目录载入项目模块。包内路径应保持一致。 require(\"@s/binary\") 使用随宿主分发的 Luau 标准模块，如 binary、analysis、bundle。 require(\"@b/qt\") 指定宿主内置绑定，如 Qt 类、显式 @b/ 模块。 reader、ctl、hex 文档读取、控制和类型等宿主提供的全局入口。 静态 require 会影响项目打包收集的文件。需要使用项目别名或动态导入时，在项目中验证配置并声明所需的动态模块。分析时与运行时均应能解析该依赖。 保留文本、二进制和整数的含义 string 可保存包含零字节的二进制数据。遇到要求 ustring 的 Qt 文本接口，请按绑定签名进行文本转换，保留读取的原始字节用于比较。Qt 缓冲区可能使用 bytearray。在大偏移或文件长度接口中，int64、uint64 可保留普通 Luau number 无法精确表示的整数。 查找接口与重载 查看编辑器内的符号目录，核对版本附带的 luaudef 定义，并用编辑器提示确认参数和返回值。Qt 类的构造方式和常规 Luau 表不同，构造方式以安装版本中显示的签名为准，实例方法以冒号调用。 公开宿主模块 · Luau 官方语法 · Luau 标准库 从符号表展开模块，并查看目标成员的声明 从符号表展开模块，并查看目标成员的声明...","categories": [],
        "tags": [],
        "url": "/docs/zh/scripting/modules/",
        "teaser": null
      },{
        "title": "脚本项目与打包",
        "excerpt":"打包一个多文件项目 从发行源码取得整个 examples/luau-project/script/ 示例目录。在 文件 → 打开项目选择 luau-project.wluaproj，核对项目树显示 main.luau 和依赖模块。 项目源码 通过项目属性确认类型为普通脚本，入口为 main.luau。静态 require 会收集项目内依赖。动态载入的脚本应显式声明。项目资源按相对路径打包。 选择 构建 → 打包并保存 example.wscr，或在项目目录运行下面的命令。新建包之后与现有项目分开验证。在测试文档上运行成功后，核对输出和示例说明。 WingHexExplorer2 --package luau-project.wluaproj -o example.wscr 默认打包 Luau 源码。要包含编译后的字节码，请在构建对话框选择字节码，或使用 --bytecode。宿主从项目文件或 .wscr 启动项目。如果打包失败，检查项目根、入口路径、没有解析成功的 require 和资源声明。 项目与包格式 从脚本仓库运行 从 设置 → 应用设置 → 其他 → 打开配置文件夹 定位用户数据目录；其下的 scripts/ 是用户脚本根目录。在该目录创建一个分类子目录，把 example.wscr 放在该目录的第一层。在完整编辑器的 脚本页打开该分类并运行入口。普通 .luau...","categories": [],
        "tags": [],
        "url": "/docs/zh/scripting/projects/",
        "teaser": null
      },{
        "title": "第一个 Luau 脚本",
        "excerpt":"在脚本编辑器运行 打开完整编辑器，选择 脚本 → 脚本编辑器。如果没有脚本标签页，到应用设置启用脚本支持，再按提示启动应用。 新建编辑页，输入下列代码，保存为 hello.luau。也可以直接打开示例脚本。 print(\"Hello from WingHexExplorer2\") 选择 调试器 → 运行，在脚本输出中找到 Hello from WingHexExplorer2。如果打开了脚本项目，先关闭它，否则运行命令会以项目入口为目标。 读取活动文档 在主窗口打开 WingHexExplorer2 本体并将其设为活动文档。把 read-header.luau 加载到脚本编辑器并运行。 local analysis = require(\"@s/analysis\") local bytes = require(\"@s/bytes\") analysis.current(function(document) local magic = document:read_bytes(0, 4) assert(magic == \"\\x7FELF\", \"Open the Linux WingHexExplorer2 executable\") print(\"Header: \" .. bytes.to_hex(magic)) end)...","categories": [],
        "tags": [],
        "url": "/docs/zh/scripting/quick-start/",
        "teaser": null
      },{
        "title": "读取文档",
        "excerpt":"按字段读取 ELF 文件头 在 Linux 上打开 WingHexExplorer2 本体，将可执行文件设为活动文档。在完整模式的脚本编辑器中运行下例。偏移从零计数，第二个参数是要读取的字节数。先检查签名，再读取与它紧邻的类别字段。 local analysis = require(\"@s/analysis\") local bytes = require(\"@s/bytes\") analysis.current(function(document) local magic = document:read_bytes(0, 4) assert(magic == \"\\x7FELF\", \"Expected an ELF header\") local class = document:read_bytes(4, 1) assert(#class == 1, \"Missing EI_CLASS\") print(\"EI_MAG \" .. bytes.to_hex(magic) .. \"\\n\" .. \"EI_CLASS \" .. bytes.to_hex(class))...","categories": [],
        "tags": [],
        "url": "/docs/zh/scripting/reader/",
        "teaser": null
      },{
        "title": "脚本设置与格式化",
        "excerpt":"设置脚本环境   主窗口的脚本设置管理启用状态、脚本分类及文件操作策略。读文件、创建文件、覆盖已有文件、移除或移动文件属于不同操作。脚本收到拒绝时，先确认它是否在修改已有文件，以及适用的是文件覆盖选项还是文件系统写入设置。读取普通文件不要求打开覆盖权限。   在脚本编辑器的 设置 页，分别打开 编辑器、控制台 和 Luau。编辑区和控制台各有显示或缩进设置；Luau 页负责格式化策略。若无法运行脚本，先确认主程序脚本支持已启用，再排查单次运行环境。                 脚本编辑器的显示与输入选项集中在脚本环境设置                 脚本编辑器的显示与输入选项集中在脚本环境设置   格式化源码      打开 .luau 源码，随意调整一段代码的缩进和字符串引号。   在 设置 → Luau 选择缩进宽度、制表符、空行及引号规则。使用 编辑 → 代码格式化 应用。   查看变更范围并运行脚本复核输出。开启自动格式化后，保存源码时也可能应用当前规则。若格式化失败，先处理语法诊断，再确认打开的是 Luau 源码页。   要把脚本放进独立工作目录并管理依赖，参阅脚本项目。 文件系统权限说明   单独验证格式规则和访问权限   先复制一份只有几行的脚本，修改缩进和引号，格式化后对照源码并重跑。测试权限时改用可丢弃的目标文件，分别验证读取和覆盖。某次写入被拒绝时记录操作类型和路径，再检查对应设置，这比一次调整多项权限更容易定位问题。                 用脚本副本核对格式化效果，用临时文件验证读写权限  ","categories": [],
        "tags": [],
        "url": "/docs/zh/scripting/settings-and-format/",
        "teaser": null
      },{
        "title": "脚本界面与工具",
        "excerpt":"在图形脚本中使用 Qt 界面   @b/qt 提供 Qt 绑定。在完整模式的脚本控制台运行下例，检查消息标题、正文和确认按钮。   local qt = require(\"@b/qt\") qt.QMessageBox.information(nil, \"文件头检查\", \"ELF 文件签名：7F 45 4C 46\")                 图形脚本通过 QMessageBox 显示文件签名                 图形脚本通过 QMessageBox 显示文件签名   这个独立示例没有父窗口。插件已有界面时，将插件窗口传给对话框，使窗口归属和生命周期明确。可从符号表核对 QInputDialog 和 QFileDialog 各重载的参数及返回值。   选择输出和转换接口      用脚本输出或日志记录操作详情。运行在 GUI 中时可使用 toast 显示简短提示；无头任务应使用标准输出和错误输出。   剪贴板由 qt.QClipboard 提供。需要把选择的字节转换成 C/C++ 数组时，可复用官方示例。 复制选区示例   宿主提供 JSON、CBOR、XML、散列与文件系统模块。根据对象的类型签名选择文本或二进制表示。跨批处理和交互环境时，把界面交互单独封装。 模块索引   把文件选择变成交互测试   用一个可确定结果的样本测试对话框。选择文件时先确认返回的路径，再由分析函数读取。重新触发并取消，所有依赖路径的处理此时都应停止。让处理函数返回独立的数据结果，即可用同一份样本在脚本输出中验证它。                 选择文件时先验证返回的路径。取消选择后直接返回调用方  ","categories": [],
        "tags": [],
        "url": "/docs/zh/scripting/ui-and-utilities/",
        "teaser": null
      },{
        "title": "二进制比较",
        "excerpt":"打开两个版本   将 7-Zip 21.07 和 22.01 的 Windows 发行文件各整理为一份 TAR 归档，保留两份归档作为比较输入。在主窗口选择 编辑 → 比较，或从终端启动独立比较窗口。   WingHexExplorer2 --diff 7-Zip_21.07.win.tar 7-Zip_22.01.win.tar      将 21.07 放在左侧、22.01 放在右侧，点击 比较／刷新。   在差异表中选中一行。两侧视图会定位到该区间，在对应位置标出变化。   核对两侧偏移和长度。替换在两侧各有范围，插入或删除在其中一侧只对应边界。大型变化可能以粗略范围呈现，精度列会区分两种结果。                 结果按两侧偏移和长度列出 7-Zip 两版归档的变化                 结果按两侧偏移和长度列出 7-Zip 两版归档的变化   同步浏览与刷新   可在 视图 中分别启用同步滚动和同步光标。光标根据已比较区间映射位置，插入或删除后两侧偏移可能不同。更换来源或外部内容变更后，重新载入并比较。   读懂差异的边界                  精度       如何核对                       精确（Exact）       从该行两侧的偏移和长度判断变更范围。单侧长度为零时，其偏移是变更边界。                 粗略（Coarse）       该行有变更，但行内仍可能包含相同字节。把它用作重新定位的范围。           偏移是 TAR 归档中的字节位置。判断具体归档成员时，先核对该位置附近的归档头，再进入成员内容。切换输入文件后刷新比较，确认结果对应新的左右文件。  ","categories": [],
        "tags": [],
        "url": "/docs/zh/user/binary-comparison/",
        "teaser": null
      },{
        "title": "编辑与保存",
        "excerpt":"检查数据   打开一份可写副本。地址列显示每行起始偏移，十六进制列中的每组两位数对应一个字节，解码列按当前编码解释字节。使用数值面板检查光标处的数据，解读多字节整数时先确认大小端。更改显示编码不会更改源文件中的字节。   选择编辑方式      要保留文件长度，使用覆盖模式。修改固定长度字段时检查全长和后续字段偏移。   要在任意位置增加或移除字节，先确认格式允许长度变化，再用插入或删除。后续字段的偏移会移动。   用 编辑 → 复制（十六进制）复制可读的十六进制文本。将一段明确的字节序列写入其他位置时使用 粘贴（十六进制），再检查目标范围是否符合预期。   用 编辑 → 克隆打开同一文档的另一个视图。分别跳到头部和数据区，确认两处的显示跟随同一份文档内容。                 在导出的四字节副本中覆写首字节，随后可按偏移及文件长度核对                 在导出的四字节副本中覆写首字节，随后可按偏移及文件长度核对   保存并确认      保存写回当前文档。另存为用于保留原始样本；保存后重新打开输出文件检查内容。   保存选区只导出已选字节，可用于制作最小复现样本。检查输出长度等于选区字节数。   多文件编辑时，使用 全部保存并查看结果。保存失败或取消的文件继续保留在编辑器中，可检查详情后重试。   用导出字节练习覆盖和插入   在 WingHexExplorer2 的 ELF 文件头选择前四字节，用 保存选区导出 elf-signature.bin。从导出文件复制两个练习样本，分别测试这两种操作。      将偏移 0x00 覆盖为 FF，得到 FF 45 4C 46，长度仍为四字节。   在偏移 0x00 插入 FF，得到 FF 7F 45 4C 46，长度变为五字节。   分别撤销，核对首字节和文件长度。也可用 另存为 保存练习结果，重新打开输出文件复核。  ","categories": [],
        "tags": [],
        "url": "/docs/zh/user/edit-and-save/",
        "teaser": null
      },{
        "title": "文件操作",
        "excerpt":"打开正确的数据源   文件中的 新建 创建待保存的缓冲区。打开载入普通文件，打开工作区读取 .wingpro 的源引用和标记，打开设备使用已启用的设备扩展。打开多个文件时先确认活动标签，再进行保存或删除操作。需要重新访问早先的文档时，从 最近文件 选择记录。                 在文本相同或文件同名的情况下，以文件信息中的完整路径确认来源                 在文本相同或文件同名的情况下，以文件信息中的完整路径确认来源   选择保存操作                  操作       结果                       保存       写入当前文档。新建缓冲区先选择目标路径。                 另存为       写入指定路径，用于保留原始样本。写完后以实际路径和字节核对结果。                 保存选区       将当前选区中的字节保存到单独文件。验证导出长度和首尾字节。                 全部保存       处理多个修改项并汇报结果。逐项查看失败或取消原因，修正目标路径后重试。           要恢复磁盘内容时，先保存需要保留的修改，再从 文件 → 重新加载 重新读取。关闭有未保存修改的文档时，按提示选择保存、放弃或取消。取消关闭后可继续检查未保存内容。   从可执行文件导出签名      在 Linux 上打开 WingHexExplorer2 本体，通过 文件信息 核对输入路径。   选中偏移 0x00–0x03，确认选区长为四字节。选择 文件 → 保存选区，保存为 elf-signature.bin。   重新打开输出文件，确认内容为 7F 45 4C 46，长度为四字节。如果输出与完整可执行文件等长，检查当时使用的是哪个保存命令。   可用导出文件完成编辑与保存中的覆写和插入练习。需要核对整份文件的版本差异时，使用二进制比较。  ","categories": [],
        "tags": [],
        "url": "/docs/zh/user/file-operations/",
        "teaser": null
      },{
        "title": "安装与启动",
        "excerpt":"选择发行包   在发布页先确认版本、系统和架构，再选择对应附件。安装包及便携包的提供情况随版本变化；按该版本说明完成安装或解压，并保留随包提供的运行库与资源。使用插件前，在 设置 → 应用设置 → 基本 的信息区记录软件版本、Qt 版本和插件 SDK 版本。 GitHub 发行版                 安装后从关于窗口核对实际启动的版本                 安装后从关于窗口核对实际启动的版本   启动方式                  入口       适用场景                       WingHexExplorer2 [files...]       完整界面。打开普通文件后可编辑、标注、使用脚本及插件。                 WingHexExplorer2 --diff [left.bin [right.bin]]       独立比较窗口。载入的文件以只读方式打开。                 WingHexExplorer2 --script [files...]       独立脚本编辑器。参数中的源码会打开，运行由用户触发。                 WingHexExplorer2 --headless task.luau       从终端运行单次任务，无十六进制编辑窗口。           这些模式选项互斥。相对路径以终端当前目录为准；以 - 开头的文件名放在 -- 之后。Windows 命令行使用安装目录中的可执行文件，可用引号包住含空格的路径。   排查启动失败   先用同一可执行文件运行 --version，确认终端和桌面快捷方式指向同一版本。若提示缺少运行库，按发行说明安装对应依赖。若程序启动正常但脚本编辑器无法进入，检查是否启用脚本支持。记录系统、版本、启动参数及完整错误，再提交反馈。 启动模式   确认启动的是同一版本   如果机器上同时有便携版和安装版，先记录你启动的完整路径。在终端用这个路径执行 --version，再和图形界面基本设置中的版本比较。比较窗口能打开而脚本编辑器进不去时，先检查脚本支持开关，再检查安装包内容。把路径、版本和启动参数放在同一份反馈里。                 从桌面和终端启动的实例可分别核对版本，便于定位实际使用的程序  ","categories": [],
        "tags": [],
        "url": "/docs/zh/user/installation/",
        "teaser": null
      },{
        "title": "编辑器界面",
        "excerpt":"界面分区 区域 用途 功能区 文件用于打开和保存，编辑用于修改、查找和标注，视图控制布局和当前文件的显示。脚本与插件入口取决于应用设置。 编辑区 标签页显示文件或设备。同一时刻功能区命令作用于当前编辑视图，应先确认活动标签页。 停靠面板 数值、书签、标注、查找结果和日志分别展示对应数据。关闭面板只隐藏该面板，可从 视图 重新显示。 状态栏 核对光标位置、编辑方式以及文件的访问和锁定状态。命令执行或报错时也可查看状态提示。 读懂十六进制行 地址列给出每行第一个字节的位置，之后按列排列每个字节。显示地址可能设置了基地址。计算文件内偏移时使用相对于文件首字节的位置。例如首行基地址为 0x1000 时，第五个字节的文件偏移仍为 0x04。解码列根据当前编码解释字节，改变编码只改变显示。 缩放、切换列和实时解码 点击十六进制区域，按住 Ctrl 滚动鼠标滚轮。向上放大，向下缩小。用 视图 → 重置缩放 回到正常比例。缩放只影响当前十六进制视图。 在 视图 → 编辑器布局 分别切换 显示表头、显示地址列和解码字符串。适合在窄窗口里把空间留给十六进制列。重新打开各列后，核对光标仍指向原偏移。 打开 数值 面板。将光标移到 ELF 文件的首字节，在面板右键选择 小端，再启用 无符号十六进制。查看 ushort 行，应为 0x457F。切为大端应得到 0x7F45。移动光标后，面板会按新位置实时解码。 同一组字节可以按有符号整数、无符号整数或浮点数解释。根据文件格式选择类型和字节序。右侧解码列则使用当前文本编码。 从地址算出文件偏移 如果每行显示 16 字节，显示地址为 1010 的第二行中，列...","categories": [],
        "tags": [],
        "url": "/docs/zh/user/interface/",
        "teaser": null
      },{
        "title": "超大文件编辑",
        "excerpt":"打开 TB 级文件 TB 级文件需要 64 位版本。先在 编辑 → 文件信息 确认实际文件大小，再用 编辑 → 跳转 输入文件末尾附近的偏移。若文件大小显示为 N 字节，最后一个字节的零基偏移为 N − 1。十进制偏移直接输入，十六进制偏移加 0x 前缀，再确认地址列显示该区域。 打开文件后的按需读取只涉及当前范围。全文件校验、查找和保存可能遍历大量数据。排查文件尾部时先跳转到目标区间，再选中范围进行查找。需要保存时，同时确认目标和临时目录的可用空间。 打开和编辑 打开一份用于编辑的副本，确认给目标磁盘和系统临时目录留有空间。用 跳转定位，缩小查找范围，避免对测试无关的区域执行搜索。 如果只修改固定字段，使用覆盖模式。大范围删除或插入前，记录原文件长度和需要复核的几个偏移。 保存后用文件信息检查长度，再跳转到修改位置核对。要保留旧版本，使用另存为并保留输入文件。 调整编辑数据内存 在 设置 → 应用设置 → 编辑器 找到 每个文档的编辑数据内存。默认 16 MiB，可在 1–1024 MiB 范围调整，新建或重新打开文档后生效。克隆视图与原视图共享预算。 这里限制的是新增编辑载荷。原始文件页缓存、索引节点和撤销元数据有各自的内存开销。超过预算的新数据会写入临时文件，原地保存或另存为时，为保留可撤销的旧字节也可能使用额外的磁盘空间。 编辑数据驻留内存预算的默认值为 16 MiB 编辑数据驻留内存预算的默认值为 16 MiB 如果保存报空间不足，检查输出目录及临时目录所在磁盘。设备插件可能显示实时数据，写回失败时需要根据该设备的行为确认已写入范围。...","categories": [],
        "tags": [],
        "url": "/docs/zh/user/large-files/",
        "teaser": null
      },{
        "title": "插件管理",
        "excerpt":"安装和启用      从可信发布渠道取得与宿主版本、SDK、操作系统及架构匹配的插件。普通插件使用 .wingplg，设备插件使用 .wingdrv。   从 设置 → 应用设置 → 其他选择 打开配置文件夹。把插件按其安装说明放入宿主的 plugin/ 或 devdrv/ 目录。若分发说明要求可信签名，使用开发者发布的已签名包。   在完整编辑器打开 插件 → 插件，查看插件列表、ID 和状态。若新文件没有出现，重启应用后重新检查。启用目标插件，保存设置，再按应用提示重新加载。   普通插件可能增加 Ribbon、右键菜单或停靠窗口。设备插件通过 文件 → 打开设备使用。先用测试数据验证插件能按预期工作。                                     排查加载问题   找不到插件页时，先确认应用设置启用了插件系统。若插件被阻止，检查日志中同一 ID 的诊断，以及 SDK、依赖、签名和平台要求。要停用设备插件，先关闭由它打开的文档，再在插件设置中停用。   按观察结果排查   查看列表时记下插件 ID。列表无该 ID 时，从目录、后缀和重启后的发现状态排查。有 ID 且显示错误时，从同一 ID 的第一条日志往下看。状态正常但找不到入口时，先确认它是普通插件还是设备插件，再到对应功能区或打开设备菜单查询。                 插件列表可区分发现失败、加载错误和正常加载三种情况  ","categories": [],
        "tags": [],
        "url": "/docs/zh/user/plugins/",
        "teaser": null
      },{
        "title": "快速入门",
        "excerpt":"打开程序自身 启动 WingHexExplorer2 主窗口。用 文件 → 打开 选择程序自身的可执行文件。Windows 选择安装目录中的 WingHexExplorer2.exe，Linux 选择安装或构建目录中的 ELF 程序文件。 在地址列确认当前位置为 0x00。十六进制列显示原始字节，右侧的解码列显示可读文本。打开程序自身只会读取文件内容。 Linux 的 ELF 签名是 7F 45 4C 46。Windows 可执行文件以 4D 5A（MZ）开始。将光标放在文件头上，在 数值 面板查看当前位置的解释结果。 WingHexExplorer2 的 ELF 文件头从偏移 0x00 开始 WingHexExplorer2 的 ELF 文件头从偏移 0x00 开始 核对类别和字节序 偏移 字段 可能取值 0x04 EI_CLASS 01 为 ELF32，02 为...","categories": [],
        "tags": [],
        "url": "/docs/zh/user/quick-start/",
        "teaser": null
      },{
        "title": "查找与跳转",
        "excerpt":"查找 ELF 签名 打开 WingHexExplorer2 自身的可执行文件，选择 编辑 → 查找。 在 十六进制 模式输入 7F 45 4C 46，用 全局搜索 查找。Linux 可执行文件的首个匹配应在 0x00。 切换到 ASCII，查找 ELF。这次省略了首字节 7F，文件头的命中位置变为 0x01。双击结果可定位到相应偏移。 第一个 ASCII 命中对应 ELF 文件签名中的三个字母 第一个 ASCII 命中对应 ELF 文件签名中的三个字母 跳转到类型字段 选择 编辑 → 跳转，选择偏移并输入 0x04。该字节为 EI_CLASS，ELF32 为 01，ELF64 为 02。 Windows 可执行文件可查找 4D 5A，再跳到...","categories": [],
        "tags": [],
        "url": "/docs/zh/user/search-and-compare/",
        "teaser": null
      },{
        "title": "光标与选区",
        "excerpt":"确认操作范围 单击字节将光标移到该位置，拖动可选择范围。十六进制视图的两个数字各占半字节，文件偏移仍以字节计算。在执行填充、删除、复制或保存选区前，通过高亮和状态栏核对范围。使用多选区时，应先在样本上核对各区段与输出顺序。 十六进制区与解码区会同步标出当前选区 十六进制区与解码区会同步标出当前选区 增减多段选区 拖动时按键 行为 Shift 将当前范围加入已有选区。 Alt 从已有选区中扣除当前范围。 Ctrl 或 Shift+Alt 清除既有选区，以本次拖动范围替换。 无修饰键 已有多段选区时，本次范围仅在拖动期间预览，松开鼠标后消失，原选区保留。 打开 WingHexExplorer2 的 Linux 可执行文件，在第一行按以下顺序练习： 直接拖出第一段，按住 Shift 再拖出一段不相邻的范围。 按住 Alt 拖过第二段的中间。拖过的字节被扣除，第二段分成两段。 松开修饰键，另拖一段。观察预览在松开鼠标后消失，已有的选区仍然保留。 分别按住 Ctrl 和 Shift+Alt 拖动，确认每次都只保留新范围。 若桌面环境把 Alt 拖动用于移动窗口，可先检查系统的窗口移动快捷键。 覆盖与插入 在可写文件的十六进制视图按 Insert 切换编辑模式。覆盖用于固定长度字段；插入会把后续字节向后移动。视图中的编辑锁定和文件大小限制会影响操作能否执行。若键入没有效果，先确认当前标签是可编辑文件、焦点在十六进制视图，并检查锁定状态。 对选区操作 写入前先用 复制（十六进制） 核对选中的字节，再在可写副本中操作。 在 WingHexExplorer2 可执行文件的副本中选中偏移 0x04 到...","categories": [],
        "tags": [],
        "url": "/docs/zh/user/selections/",
        "teaser": null
      },{
        "title": "应用设置",
        "excerpt":"按设置的作用范围调整   从 设置 → 应用设置 打开设置窗口。文档当前视图也有自己的显示命令，因此更改前应先区分应用设置和当前视图。                  页面       可调整项目       检查方法                       基本       语言、主题、界面字体和窗口启动状态       应用后核对界面文案、配色和字体。需要重启时按提示执行。                 编辑器       字体、每行字节数、列显隐、复制和解码上限       新开一个文档检查布局，使用已知长度选区检查限制。                 编辑器       每文档新增编辑数据的内存预算       设置后新建或重新打开文档；超额部分写入临时文件。                 其他       应用数据目录等入口       通过应用的打开目录命令定位配置及用户数据。           脚本设置中的读写策略影响脚本从宿主访问文件的行为，详见脚本设置。插件启用、签名和诊断见插件管理。                                     排查设置未生效   记录更改前的数值，每次调整一项并保存设置。某个已有视图仍保留原来的列宽时，在新打开的文档中验证默认值。更改超大文件内存预算后，通过关闭再打开文档确认新配置生效。报告问题时附上设置项、应用版本及观察到的行为。   用两个文档验证作用范围   先打开示例文件，记录每行字节数。修改当前视图的显示宽度，再打开另一份副本，看它是否仍沿用应用默认值。随后在应用设置中更改对应默认值并新开文档复测。如果测试的是内存预算，用关闭再打开的文件核对。记录哪些视图在设置保存前已经打开。                 视图设置作用于当前文档。应用设置中的默认值可用新打开的文档核对   切换深色和浅色主题      打开 设置 → 应用设置 → 基本，在 主题 中选择 暗黑 或 浅色 并应用。选择 系统默认 时，软件使用系统的配色方案。   回到十六进制视图，检查选区、前景色和背景色标注是否易读。若标注在另一主题下不够清晰，在标注编辑器中调整颜色，再保存工作区。  ","categories": [],
        "tags": [],
        "url": "/docs/zh/user/settings/",
        "teaser": null
      },{
        "title": "视图与布局",
        "excerpt":"在多个文档间切换 打开多个文件后，通过标签页切换当前文档。查找、复制、保存与关闭之前应先确认活动标签。需要同时显示两个文件时，将停靠标签拖到目标区域，观察放置预览后再释放。需要报告差异时，可改用独立双栏比较窗口。 克隆视图 打开 WingHexExplorer2 的 Linux 可执行文件，让原视图停在文件头。选择 编辑 → 克隆。同一文件会出现第二个标签。 在克隆视图中选择 编辑 → 跳转，输入 0x200。切回原标签，确认它仍停在文件头。需要同时看两个区域时，再将克隆标签拖到停靠区域的侧边，出现并排预览后释放。 如需检查编辑是否共享，使用可写副本，在克隆视图改动一个字节，再到原视图查看同一偏移。撤销一次后，两个视图都应恢复原值。 克隆视图在同一文档上提供独立的定位与选区 克隆视图在同一文档上提供独立的定位与选区 克隆视图共享原始数据和撤销记录。独立打开的两份文件分别编辑 在安装之间导出布局 从 视图 的工具菜单显示数值和标注，安排为一个结构分析布局。选择 视图 → 保存布局，例如命名为 structure。 再安排一个查找布局，保留搜索结果面板，保存为 search。在 视图 → 恢复布局 中交替选择 structure 和 search，核对面板位置和可见性。 到 设置 → 应用设置 → 其他 → 打开配置文件夹，进入 layouts/，复制 structure.wing-layout 即可导出。将该文件放入另一安装的同名目录，重启后从 恢复布局 选择它。使用了插件面板的布局需要相应插件才能完整恢复。...","categories": [],
        "tags": [],
        "url": "/docs/zh/user/windows/",
        "teaser": null
      },{
        "title": "书签与工作区",
        "excerpt":"标记可执行文件头 打开 WingHexExplorer2 的 Linux 可执行文件。跳到偏移 0x04，选择 编辑 → 书签，备注填写 EI_CLASS。 选中偏移 0x00–0x03 的四字节。选择 编辑 → 添加标注，设置背景色，备注填写 EI_MAG，确认标注覆盖完整的 7F 45 4C 46。 在 书签 和 标注 面板检查偏移与备注。若已运行文件头解析脚本，可直接使用脚本生成的 ELF.EI_MAG 标注。 保存并重开工作区 选择 文件 → 转为工作区，保存为 WingHexExplorer2.wingpro。 关闭文档，再用 文件 → 打开工作区 打开刚保存的文件。 核对底层文件名称、偏移 4 的书签和文件开头的四字节标注。移动工作区时同时保留对应的可执行文件，再检查关联路径是否有效。 分别核对标记和源文件 重新打开工作区后跳到 0x04，检查书签仍指向类别字段。再打开原始可执行文件，确认其开头仍为 7F 45 4C 46。排查源文件路径错误时，用“文件信息”记录工作区当前关联的完整路径。若源文件已被替换，先按文件格式复核旧标记的偏移，再沿用标注。...","categories": [],
        "tags": [],
        "url": "/docs/zh/user/workspaces/",
        "teaser": null
      },{
        "title": "Piece Tree 与超大文件",
        "excerpt":"从片段表到片段树 《Piece Chains》从片段引用讲起，再用节点操作推导插入、删除和撤销。它介绍的链表实现有一个直接的取舍：已知节点时，改动相邻节点很简单；只有文件偏移时，需要从链首累加各段长度。WingHexExplorer2 保留片段表的存储模型，用记录了子树字节数的平衡树定位字节。参考文章 Piece Chains 文件字节与文档偏移 十六进制浏览器面向的是可随机访问的字节序列。滚动要求连续读取，跳转要求按偏移定位，插入和删除则会改变后续逻辑地址。对于 TB 级文件，存储结构既要允许原始数据按需读取，也要使一次局部编辑的成本主要取决于受影响的片段和新增数据。保存还要面对额外的约束：搜索会话可能持有旧版本，撤销记录也可能继续引用被替换的字节。 WingHexExplorer2 把文档建模为按顺序连接的片段。每段由数据源、源内偏移、长度组成。源可以是原始文件、内存里的新增数据或临时存储。逻辑偏移由片段的顺序决定，源内偏移保持局部含义。打开普通文件时，一个原始片段即可覆盖整个文件；此后树的规模主要受片段数量和编辑局部性影响。 一个片段记录的是半开区间 [offset, offset + length)。它可以指向原始文件的任意一段，也可以引用此前写入的载荷。树中片段的先后顺序决定文档里的顺序。删除只会移除对应的映射；原数据源中的其他区间仍按原位置读取。文档长度等于所有片段的长度之和，不含源内未被引用的空隙。 对象 保存的数据 在编辑中的变化 数据源 可按源内偏移读取的字节 原文件保留，新增字节进入内存或临时文件 叶节点 数据源引用、源内起点和长度 在编辑边界处分裂，可与连续的邻段合并 内部节点 子树总长度、树高及子节点引用 按受影响的路径更新 文档版本 当前树根及内容版本号 提交编辑后发布，旧会话可继续持有原根 按字节长度索引片段 线性片段表可以表达任意编辑结果。随机查询时，它需要累加前序片段的长度。若为每个片段记录绝对逻辑偏移，插入又会使后续键整体移位。Piece Tree 在内部节点记录两个量：子树覆盖的字节长度和用于平衡的高度。查询偏移时，比较目标与左子树的字节长度；进入右子树前扣掉左侧长度。到达叶节点后，将余下的偏移加到源内起点。 这里使用 AVL 平衡。以 p 表示片段数，单点定位经过约 O(log p) 个节点。范围读取还要遍历重叠的片段，并自行承担数据源的 I/O。顺序读出整个文档的成本仍由总字节数、存储吞吐和片段分布共同决定。连续修改可能被合并；分散的小修改通常会形成更多片段，因此文档大小和索引大小是两个不同的量。 局部读取采用同一个地址换算。对请求 [offset, offset + count)，先定位包含起点的叶节点，再分段填充输出缓冲区。一段在叶末结束时，后续字节从下一段的源内起点读取。一个读请求即使横跨多个源，调用方也只会看到连贯的文档偏移。请求长度、涉及的片段数和每个源的读取策略分别影响成本。...","categories": [],
        "tags": [],
        "url": "/posts/piece-tree/",
        "teaser": null
      },{
        "title": "WingHexExplorer2 插件调用机制",
        "excerpt":"接口契约与调用方向 原生插件和宿主分别编译。SDK 为插件提供带有确定参数与返回类型的 C++ 函数，宿主负责实现这些函数所代表的能力，例如读取字节、定位光标、登记界面组件和调用服务。插件调用宿主接口时，通过 Qt 元对象描述找到实现入口。宿主窗口、停靠布局和文件缓冲区仍由宿主维护。 一次插件侧调用包含四步： 层 输入 职责 SDK 函数 插件提供的业务参数 定义公开签名、返回值及调用方式 SETUP_CALL_CONTEXT 函数名、成员函数指针及当前调用表 生成签名键，取得宿主的 QMetaMethod Qt 元调用 接收对象、调用者、业务参数和返回值存储 按元方法描述执行目标槽 PluginSystem 发送对象和业务参数 校验调用方，定位文档或服务，执行具体操作 插件装载时建立的是这条调用路径的上下文；按钮点击、脚本绑定或其他插件逻辑可以在其后触发多次调用。宿主主动调用插件实现的生命周期方法、已登记的操作或事件回调，是另一条调用方向。以菜单动作为例，宿主先分派动作，动作回调内部才可能通过上表所示的路径读写文档。 宿主如何建立调用表 PluginSystem 构造时从自己的 Qt 元对象遍历方法，并按两项条件收录方法：公开槽，首个参数的元类型为 const QObject *。对于每个符合约定的入口，宿主用方法名和首参之后的参数类型 ID 生成 FunctionSig，把完整的 QMetaMethod 作为值存入调用表。 这种映射同时保留了两种签名。按 SDK 签名查表时，键只有插件交付的业务参数。执行时使用 Qt 保留的完整签名，宿主因此可以得到调用者。不同重载按业务参数类型区分，返回类型由实际调用时的返回参数与元方法对应。 装载产生插件实例，调用表在初始化前交付 普通插件装载时，applyFunctionTables() 通过 CallTableEvent 将调用表及接收对象交给插件。SDK...","categories": [],
        "tags": [],
        "url": "/posts/plugin-calls/",
        "teaser": null
      }]
