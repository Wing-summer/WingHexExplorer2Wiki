---
title: "Manage Plugins"
permalink: /docs/en/user/plugins/
locale: en-US
translation_url: /docs/zh/user/plugins/
toc: true
sidebar:
  nav: guide-en
---

## Install and enable

1. Get a plugin from a trusted publisher and check its host version, SDK, operating system, and architecture requirements. Ordinary plugins use `.wingplg`; device plugins use `.wingdrv`.
2. In **Settings → Application → Other**, open the application data folder. Follow the publisher's instructions to place the plugin in a host `plugin/` or `devdrv/` directory. Use the publisher's signed file where the distribution requires a trusted signature.
3. In the full editor, choose **Plugin → Plugin** to inspect discovered IDs and statuses. If the new file does not appear, restart and check again. Enable its ID, save the settings, and follow prompts to reload.
4. An ordinary plugin may add Ribbon actions, context menus, or docks. For a device plugin, use **File → Open device**. Verify it with test data first.

{% include screenshot.html id="user-plugin-settings-en" alt="Plugin settings with the external plugin switch and tabs for plugins, devices and certificates" %}

## Diagnose loading problems

If the Plugin tab is missing, check whether plugins are enabled in application settings. For a blocked plugin, look for its ID in the application log and verify its SDK, dependencies, signature, and platform. To disable a device plugin, first close documents opened through it, then disable it in plugin settings.

## Diagnose by the observed state

Take note of the plugin ID in the list. If the ID is absent, check the installation directory and extension, and see whether discovery changes after a restart. If the ID has an error, start with the first log entry for it. If the status is healthy but the action is missing, check the plugin kind, then look in the ribbon or the device-open menu.

<figure>
  <a href="{{ '/assets/figures/user-plugins-en.svg' | relative_url }}">
    <img src="{{ '/assets/figures/user-plugins-en.svg' | relative_url }}" width="1260" height="462" loading="lazy" decoding="async" alt="ID absent, plugin/ or devdrv/, check discovery and extension. ID has an error, plugin manager + logs, check the first diagnostic. ID is loaded, ribbon or Open Device, check the plugin kind">
  </a>
  <figcaption>The plugin list distinguishes a missing entry, a load error, and a successfully loaded plugin</figcaption>
</figure>
