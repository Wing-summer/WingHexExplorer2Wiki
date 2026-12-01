---
title: "Distribute Plugins"
permalink: /docs/en/plugins/distribution/
locale: en-US
translation_url: /docs/zh/plugins/distribution/
toc: true
sidebar:
  nav: guide-en
---

## Build the distribution artifact

Compile C++ plugins as native modules for the target platform with a compatible Qt and SDK. Include dependencies the plugin needs and you can redistribute. Package Luau plugins from `.wluaproj` into ordinary `.wingplg` or device `.wingdrv` bundles. Verify the entry, imported modules, and declared resources.

A Luau bundle can contain source or compiled bytecode for executable modules. Resource paths are relative to the project root. Test the actual artifact in a separate installation and confirm that it still finds its packaged resources with the source tree removed. [Project and bundle format]({{ site.data.project.repository }}/blob/{{ site.data.project.source_ref }}/docs/luau-projects.md)

## Configure signing and verify installation

Prepare the signing certificate and trusted registration environment according to the host's certificate rules. A Luau project records the certificate fingerprint. Supply a matching private key at packaging time. For native plugins, follow the host's native metadata and signing-tool requirements. Store the private key separately from distributable files.

1. Deploy the artifact in a test installation and check the ID, version, and load status. State the intended host release and SDK in installation instructions.
2. Verify an ordinary plugin's entry point and cleanup, or a device plugin's reads, seeks, closure, and reopening. For writable devices, also check error results and which ranges were written.
3. If packaging succeeds but loading fails, check the signature, certificate, SDK, and dependencies before inspecting entry execution and runtime logs. [Host certificate requirements]({{ site.data.project.repository }}/blob/{{ site.data.project.source_ref }}/SECURITY.md)

{% include screenshot.html id="user-plugin-settings-en" alt="Plugin manager with plugin and certificate categories" caption="Check the plugin entry and certificate settings in the target installation" %}

## Retest signatures and dependencies with the release file

1. Record the plugin ID and version before building. You can test both Luau source and bytecode packages. Identify the artifact actually shipped in the release.
2. Put an ordinary plugin in the test host's `plugin/` directory or a device plugin in `devdrv/`. End the development session and remove older copies from the test directories. Restart, then check the ID and load status.
3. Run from an installation independent of the source tree. Invoke an action or service for an ordinary plugin. For a device, open it, seek, read near EOF, and close normally. Repeat after any change to signing or trust.

<figure>
  <a href="{{ '/assets/figures/plugins-distribution-en.svg' | relative_url }}">
    <img src="{{ '/assets/figures/plugins-distribution-en.svg' | relative_url }}" width="1260" height="462" loading="lazy" decoding="async" alt="Build output, .wingplg / .wingdrv, check SDK and dependencies. Signature check, test installation, check trust and load status. Functional check, invoke the installed package, verify output or device data">
  </a>
  <figcaption>Use the release artifact to verify SDK and dependencies, signature trust, and actual loading and execution</figcaption>
</figure>
