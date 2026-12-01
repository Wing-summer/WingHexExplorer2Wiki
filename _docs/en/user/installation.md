---
title: "Installation"
permalink: /docs/en/user/installation/
locale: en-US
translation_url: /docs/zh/user/installation/
toc: true
sidebar:
  nav: guide-en
---

## Choose a release package

Check the release version, operating system, and architecture before selecting an asset. Installer and portable package availability varies by release. Follow its installation or extraction instructions and keep the accompanying runtime libraries and resources together. Before installing plugins, note the application, Qt, and plugin SDK versions under **Settings → Application → General**. [GitHub releases]({{ site.data.project.releases }})

{% include screenshot.html id="user-about-en" alt="About dialog showing WingHexExplorer 3.0.0" caption="Check the version in About after launching the installed application" %}

## Choose a launch mode

| Entry point | Use |
| --- | --- |
| `WingHexExplorer2 [files...]` | Full editor, with editing, annotations, scripting, and plugins. |
| `WingHexExplorer2 --diff [left.bin [right.bin]]` | Standalone comparison. Files opened here are read-only. |
| `WingHexExplorer2 --script [files...]` | Standalone script editor. The files open for editing and run on command. |
| `WingHexExplorer2 --headless task.luau` | One terminal task without a hex editor window. |

Mode flags are mutually exclusive. Relative paths resolve from the shell's current directory. Put filenames beginning with `-` after `--`. On Windows, use the executable in the installation directory and quote paths containing spaces.

## Diagnose launch failures

Run `--version` with the same executable to verify that the shell and the desktop shortcut point to the same version. If the loader names a missing runtime, install the dependency listed in the release notes. If the main application opens but the script editor is unavailable, check whether scripting is enabled. Include the platform, version, launch arguments, and complete error when reporting a problem. [Startup modes]({{ site.data.project.repository }}/blob/{{ site.data.project.source_ref }}/docs/startup-modes.md)

## Check which copy is running

If a portable copy and an installed copy are both present, note the full path you launched. Run that executable with `--version` and compare it with the version shown in the General settings. If the compare window opens but the script editor does not, check the scripting setting before inspecting the installation files. Include the path, version and arguments together in a bug report.

<figure>
  <a href="{{ '/assets/figures/user-installation-en.svg' | relative_url }}">
    <img src="{{ '/assets/figures/user-installation-en.svg' | relative_url }}" width="1260" height="348" loading="lazy" decoding="async" alt="Desktop shortcut, Application settings &gt; General, host / Qt / SDK version. Command-line entry, WingHexExplorer2 --version, executable path / host version">
  </a>
  <figcaption>Check the version from both the desktop and the terminal to identify the executable in use</figcaption>
</figure>
