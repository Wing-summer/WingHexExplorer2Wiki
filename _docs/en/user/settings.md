---
title: "Application Settings"
permalink: /docs/en/user/settings/
locale: en-US
translation_url: /docs/zh/user/settings/
toc: true
sidebar:
  nav: guide-en
---

## Choose the scope of the setting

Open **Settings → Application**. The current document view also has display commands. Before adjusting a setting, distinguish the application preference from the current view's configuration.

| Page | Preference | How to check it |
| --- | --- | --- |
| General | Language, theme, interface font, and startup window state | Check labels, colors, and fonts after applying. Restart if prompted. |
| Editor | Font, bytes per line, visible columns, and copy and decoding limits | Open a new file to check its layout and use a selection of known length to check the limits. |
| Editor | Memory budget for added edit data per document | Create or reopen a document after changing it. Added data beyond the budget uses temporary files. |
| Other | Application data folder and related commands | Use the application's open-folder command to locate its configuration and user data. |

Script file access is governed by the [scripting settings]({{ '/docs/en/scripting/settings-and-format/' | relative_url }}). See [plugin management]({{ '/docs/en/user/plugins/' | relative_url }}) for enabling plugins, signing, and troubleshooting.

## Diagnose an unapplied setting

Record the original value, change one setting at a time, and save your changes. If an existing view retains its column widths, verify the default in a newly opened document. Reopen the file when testing a new large-file memory budget. Include the setting, application version, and observed behavior when reporting a problem.

## Test the setting in two documents

Open the sample and record the bytes per row. Change the width in the current view, then open another copy and check whether it uses the application default. Change that default in the application settings and test in a newly opened document. For the memory budget, close and reopen the test file. Record which views existed before you saved the setting.

<figure>
  <a href="{{ '/assets/figures/user-settings-en.svg' | relative_url }}">
    <img src="{{ '/assets/figures/user-settings-en.svg' | relative_url }}" width="1260" height="348" loading="lazy" decoding="async" alt="Current view, View settings, check the active document. Application defaults, Application Settings, check a newly opened document">
  </a>
  <figcaption>View settings apply to the current document. Open a new document to check the defaults from Application Settings</figcaption>
</figure>

{% include screenshot.html id="user-settings-en" alt="The General settings page with theme, language and font controls" %}

## Switch between dark and light themes

1. Open **Settings → Application → General**. Under **Theme**, choose **Dark** or **Light** and apply the change. Choose **System** to use the operating system's color scheme.
2. Return to the hex view and check the contrast of selections and annotation colors. If an annotation is difficult to read in the other theme, adjust its colors in the annotation editor and save the workspace.
