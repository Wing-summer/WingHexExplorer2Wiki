---
title: "Script Editor"
permalink: /docs/en/scripting/editor/
locale: en-US
translation_url: /docs/zh/scripting/editor/
toc: true
sidebar:
  nav: guide-en
---

## Choose an editing and execution environment

Open **Script → Script editor** from the main window to work within the full host. Use this route for scripts that access the current hex document, and activate that document first. If you only need to edit scripts, start `WingHexExplorer2 --script file.luau`. The standalone editor opens the file. Choose **Run** or **Debug** to execute it.

| Area | Purpose |
| --- | --- |
| Source editor | Edit standalone scripts, project modules, and supported text resources. Luau files have diagnostics, completion, and definition navigation. |
| Project files | Check the active project's entry, modules, and resources. Run targets the project's entry while a project is open. |
| Console | Execute code interactively and inspect immediate results. Use it to check values or verify individual API calls. |
| Output and debugger panels | Read script output. When execution pauses, use variables and the call stack to locate errors. |

{% include screenshot.html id="script-first-run-en" alt="The script editor shows hello.luau and its execution output." %}

## Use symbols and diagnostics

1. Open the [header-reading script]({{ '/assets/examples/read-header.luau' | relative_url }}) and inspect the signature at `document:read_bytes`. Its arguments are a starting offset and a byte count.
2. If an import fails, check the path relative to the importing script, whether the project is open, and whether the module uses `@s/` or `@b/`. Use the symbol catalog to browse host modules and APIs exported by plugins.
3. Run the script against the active sample document. Expect `Header: 7f454c46`. If a similar call works in the console but the script fails, check the execution context, active document, and module path. [Module resolution]({{ '/docs/en/scripting/modules/' | relative_url }}) · [Debugging]({{ '/docs/en/scripting/debug-and-run/' | relative_url }})

## Check completion and the run target

In a standalone source file, enter the example print call, confirm the symbol with completion, inspect diagnostics, then save and run. If the same line works in the console but the file prints nothing, check whether the run target is a project entry point. For a report, record the source tab, project entry and output panel.

<figure>
  <a href="{{ '/assets/figures/scripting-editor-en.svg' | relative_url }}">
    <img src="{{ '/assets/figures/scripting-editor-en.svg' | relative_url }}" width="1260" height="462" loading="lazy" decoding="async" alt="While editing, symbol completion, available types and signatures. Before running, diagnostics, source location and message. After running, script output, entry point and printed values">
  </a>
  <figcaption>Completion shows types and signatures, diagnostics point to source locations, and the output pane shows script results</figcaption>
</figure>

## Read console output and the application log

The script console shows the result of the current command. Messages sent with `log.info()`, `log.warn()`, or `log.error()` appear in the main window’s **Log** pane with a severity prefix.

{% include screenshot.html id="user-log-levels-en" alt="Script console next to the application log with information, warning, and error entries" caption="The console and application log use colors for the active theme" %}
