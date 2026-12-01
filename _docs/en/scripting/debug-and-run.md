---
title: "Run and Debug"
permalink: /docs/en/scripting/debug-and-run/
locale: en-US
translation_url: /docs/zh/scripting/debug-and-run/
toc: true
sidebar:
  nav: guide-en
---

## Debug a Luau project

1. Keep the directory structure of `examples/luau-project/script/`. In the script editor, choose **File → Open project**, select `luau-project.wluaproj`, and expand `lib/` and `assets/` in the project tree. [Project source]({{ site.data.project.repository }}/tree/{{ site.data.project.source_ref }}/examples/luau-project/script)
2. Set a breakpoint on the line that prints `luau-project: ok` in `main.luau`, then choose **Debugger → Debug**. When execution pauses, expand `result` in **Variables** and check `length = 14` and `zero_bytes = 2`. Use **Stack trace** to confirm the active file and line.
3. Choose **Continue** and check the output for `luau-project: ok (14 bytes, 2 NUL bytes)` and `bundle API: ok`.

{% include screenshot.html id="script-project-debug-en" alt="Debugger paused in main.luau with result expanded in Variables and the current line in Stack trace" %}

## Step through the statistics module

After pausing in `main.luau`, use the call stack to confirm that the entry frame is selected. To inspect the statistics function, stop and set a breakpoint on the line that calls it. Restart the session and use **Step Into** to follow the call into its module. Watch the same input produce the length and zero-byte count. Use **Step Out** to return to the entry and inspect `result`, then continue and look for `luau-project: ok` in the output.

If the breakpoint does not bind, check that it is on executable code in the copy opened from the project tree. Restart the debugger after editing the entry point or a module so it loads the updated source.

## Browse the symbol table

In **Symbol**, expand **Standard library → bundle** to see the declarations for `@s/bundle`. The project uses this module to inspect package metadata and read `assets/note.md`. Use **Variables** to inspect live values at a breakpoint.

{% include screenshot.html id="script-project-symbols-en" alt="The symbol table expands bundle to show the info, list, and read declarations" %}

## Run in the background from the full editor

1. Follow the [repository tutorial]({{ '/docs/en/scripting/projects/' | relative_url }}) to create a category and place `hello.luau` in it. Check that the category appears under **Script** in the main window.
2. Choose `hello` from the category and open **Background script output**. Select the task and look for `Hello from WingHexExplorer2` and a completed status.
3. To end a long-running task, select it in the panel and choose **Terminate script**. Other tasks have their own output pages. If all background environments are in use, end a running task before starting another.

{% include screenshot.html id="script-background-en" alt="Background script output panel showing hello.luau completed successfully" caption="The background output panel groups messages by task so you can verify the result after completion" %}

## Choose an execution mode

- To work on the active GUI document, open the script editor from the full editor and make the target document active.
- Use `WingHexExplorer2 --script hello.luau` for a standalone script editor. It opens the file. Choose **Run** when ready.
- Use `WingHexExplorer2 --headless hello.luau` for a one-shot terminal task. Try the [hello example]({{ '/assets/examples/hello.luau' | relative_url }}). Headless mode has no active GUI document.
- For persistent tasks, see the headless service guide and startup examples. [Startup modes]({{ site.data.project.repository }}/blob/{{ site.data.project.source_ref }}/docs/startup-modes.md) · [Headless execution]({{ site.data.project.repository }}/blob/{{ site.data.project.source_ref }}/docs/headless.md)
