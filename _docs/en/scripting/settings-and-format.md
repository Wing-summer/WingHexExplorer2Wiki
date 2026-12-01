---
title: "Script Settings and Formatting"
permalink: /docs/en/scripting/settings-and-format/
locale: en-US
translation_url: /docs/zh/scripting/settings-and-format/
toc: true
sidebar:
  nav: guide-en
---

## Configure the scripting environment

Scripting settings in the main window govern whether scripting is enabled, repository categories, and file operation policies. Reading files, creating files, overwriting existing files, and removing or moving files have different rules. If an operation is denied, check whether it modifies an existing file and whether the overwrite or filesystem write policy applies. Reading a regular file does not require overwrite permission.

In the script editor's **Settings** tab, open **Editor**, **Console**, or **Luau**. The editor and console have separate display or indentation preferences, and the Luau page controls formatting. If execution is unavailable, verify that scripting is enabled in the host before checking the individual run mode.

{% include screenshot.html id="script-environment-en" alt="Script environment settings for font, indentation, and editing options" caption="The script environment settings group the script editor’s display and input options" %}

## Format source code

1. Open a `.luau` file and vary the indentation and quote style of a short block.
2. Under **Settings → Luau**, choose indentation width, tabs, blank-line handling, and quotes. Apply **Edit → Format code**.
3. Review the changes and run the script to verify its output. When auto-format is enabled, saving source may also apply these rules. If formatting fails, resolve syntax diagnostics first and verify that the active page contains Luau source.

See [script projects]({{ '/docs/en/scripting/projects/' | relative_url }}) to organize a script and its dependencies in a project folder. [Filesystem permissions]({{ site.data.project.repository }}/blob/{{ site.data.project.source_ref }}/docs/luau-filesystem.md)

## Test formatting and permissions separately

Make a copy of a short script, change indentation and quotes, format it, compare the source and run it again. Test permissions on disposable files and exercise reading and overwriting separately. When a write is denied, record the operation and path before checking the corresponding setting.

<figure>
  <a href="{{ '/assets/figures/scripting-settings-and-format-en.svg' | relative_url }}">
    <img src="{{ '/assets/figures/scripting-settings-and-format-en.svg' | relative_url }}" width="1260" height="348" loading="lazy" decoding="async" alt="Source formatting, copy a short script, compare indentation and quotes. File operation policy, use a disposable file, test reading and overwriting">
  </a>
  <figcaption>Check formatting with a copy of the script and verify read and write permissions with a disposable file</figcaption>
</figure>
