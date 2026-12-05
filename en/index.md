---
layout: splash
classes: home-page
title: WingHexExplorer2
seo_title: WingHexExplorer2 — Open-Source Hex Explorer for Binary Analysis
translation_url: /
description: WingHexExplorer2 is an open-source desktop explorer for inspecting, comparing, editing, and automating work on binary data.
excerpt: Inspect and edit raw bytes, compare file revisions, and automate format analysis with Luau.
header:
  overlay_color: "#22272d"
  overlay_image: /assets/images/home-header-en.jpg
  overlay_filter: "linear-gradient(to bottom, rgba(30, 34, 39, 0.96) 0%, rgba(30, 34, 39, 0.88) 50%, rgba(30, 34, 39, 0.52) 100%)"
  title_suffix: Hex and Binary Explorer
  actions:
    - label: Download a release
      project_url: releases
    - label: Documentation
      url: /en/docs/
---

<section class="home-feature">
<h2>Hex inspection and editing</h2>
<div class="home-feature__image">
{% include screenshot.html id="home-overview-en" alt="PE file with an annotated hex view, numeric inspector, search results, and Luau console" %}
</div>
<div class="home-feature__copy">
<p>Open files or devices from the Ribbon and inspect or edit their bytes directly. The 64-bit build supports <strong>terabyte-scale files</strong>.</p>
<ul>
<li><strong>Inspect and decode.</strong> Zoom with Ctrl + mouse wheel, toggle the header, address, or decoded-text column, and inspect common integer and floating-point types live.</li>
<li><strong>Find and verify.</strong> Search for byte patterns or strings and calculate checksums for the document or selected bytes.</li>
<li><strong>Edit and select.</strong> Overwrite, insert, or export bytes. Use Shift to add a range, Alt to subtract, and Ctrl to replace the selection.</li>
</ul>
<p class="home-feature__links"><a href="{{ '/docs/en/user/interface/' | relative_url }}">Browse and decode</a> · <a href="{{ '/docs/en/user/search-and-compare/' | relative_url }}">Find and verify</a> · <a href="{{ '/docs/en/user/selections/' | relative_url }}">Multiple selections</a> · <a href="{{ '/docs/en/user/large-files/' | relative_url }}">Very large files</a></p>
</div>
</section>

<section class="home-feature">
<h2>Annotations, workspaces, and layouts</h2>
<div class="home-feature__image">
{% include screenshot.html id="user-self-workspace-en" alt="Workspace with annotated ELF fields and an EI_CLASS bookmark" %}
</div>
<div class="home-feature__copy">
<ul>
<li><strong>Annotations and bookmarks.</strong> Add colors and comments to byte ranges, then bookmark key offsets. Save the workspace to restore those marks later.</li>
<li><strong>Cloned views.</strong> Dock two views of one document side by side and navigate to different offsets. Both views share edits and undo history.</li>
<li><strong>Custom layouts.</strong> Arrange dock panels, save or export layouts, and switch between them. The desktop app includes dark and light themes.</li>
</ul>
<p class="home-feature__links"><a href="{{ '/docs/en/user/workspaces/' | relative_url }}">Annotations and workspaces</a> · <a href="{{ '/docs/en/user/windows/' | relative_url }}">Clones and layouts</a> · <a href="{{ '/docs/en/user/settings/' | relative_url }}">Theme settings</a></p>
</div>
</section>

<section class="home-feature">
<h2>Binary comparison</h2>
<div class="home-feature__image">
{% include screenshot.html id="diff-7zip-en" alt="The 7-Zip 21.07 and 22.01 TAR archives side by side with the difference list below" %}
</div>
<div class="home-feature__copy">
<p>Compare binary files side by side. Select a difference to jump to the corresponding bytes and inspect replacements, insertions, or deletions.</p>
<p class="home-feature__links"><a href="{{ '/docs/en/user/binary-comparison/' | relative_url }}">Compare files</a></p>
</div>
</section>

<section class="home-feature">
<h2>Luau scripting</h2>
<div class="home-feature__image">
{% include screenshot.html id="script-project-debug-en" alt="The luau-project tree, a breakpoint in main.luau, local variables, and the call stack" %}
</div>
<div class="home-feature__copy">
<p>Use Luau for batch analysis of binary data. The built-in script editor combines a language server, completion, definition navigation, source formatting, and breakpoint debugging. Inspect live variables and call stacks alongside the API symbol table.</p>
<p class="home-feature__links"><a href="{{ '/docs/en/scripting/debug-and-run/' | relative_url }}">Run and debug</a> · <a href="{{ '/docs/en/scripting/projects/' | relative_url }}">Example project</a></p>
<div class="home-feature__detail">
{% include screenshot.html id="script-project-symbols-en" alt="The symbol table expands @s/bundle to show module functions and declarations" %}
</div>
</div>
</section>

<section class="home-feature">
<h2>Plugins and devices</h2>
<div class="home-feature__image">
{% include screenshot.html id="plugin-native-device-en" alt="A shared-memory document shows the bytes for WingSummer with the TestPlugin context submenu open" %}
</div>
<div class="home-feature__copy">
<p>Native and Luau plugins can extend the Ribbon, context menus, and dock panels. The C++ SDK supports component registration and function bindings for Luau. Device plugins expose sources such as shared memory in the hex view.</p>
<p class="home-feature__links"><a href="{{ '/docs/en/plugins/environment/' | relative_url }}">Plugin development</a> · <a href="{{ '/docs/en/plugins/devices/' | relative_url }}">Device interface</a></p>
</div>
</section>

## Downloads and source

The application is licensed under AGPL-3.0. The C++ plugin SDK uses the BSD 3-Clause license.

[Releases]({{ site.data.project.releases }}) · [Gitee mirror]({{ site.data.project.mirror }}) · [Source]({{ site.data.project.repository }}) · [Technical blog in Chinese]({{ '/posts/' | relative_url }})
