---
title: "Script Projects and Packages"
permalink: /docs/en/scripting/projects/
locale: en-US
translation_url: /docs/zh/scripting/projects/
toc: true
sidebar:
  nav: guide-en
---

## Package a multi-file project

1. Get the entire `examples/luau-project/script/` directory from the release source. Choose **File → Open project**, select `luau-project.wluaproj`, and check that the project tree shows `main.luau` and its dependencies. [Project source]({{ site.data.project.repository }}/tree/{{ site.data.project.source_ref }}/examples/luau-project/script)
2. In project properties, confirm that the kind is script and the entry is `main.luau`. Static `require` calls collect dependencies within the project. Declare dynamically loaded scripts explicitly. Package resources retain their relative paths.
3. Choose **Build → Package** and save `example.wscr`, or run the command below from the project directory. Test the new package separately from the open project, with a sample document, and compare its output to the example's documentation.

```sh
WingHexExplorer2 --package luau-project.wluaproj -o example.wscr
```

{% include screenshot.html id="script-project-debug-en" alt="Project tree with main.luau, lib modules, assets, and .luaurc" %}

A source package makes its contents easy to inspect. Choose bytecode in the package dialog or use `--bytecode` when needed. A loose `.luauc` file is compiler output. Use the supported bundle workflow to run a packaged project. If packaging fails, check the project root, entry path, unresolved `require` calls, and resource declarations. [Project and bundle format]({{ site.data.project.repository }}/blob/{{ site.data.project.source_ref }}/docs/luau-projects.md)

## Run from a script repository

Use **Settings → Application → Other → Open application data folder** to locate the user data directory. Its `scripts/` folder is the user script root. Create a category folder directly under that root and place `example.wscr` directly in that folder. Open the category from the full editor's **Script** tab and select the entry. A standalone `.luau` file can also go in that folder. Use a bundle when the script needs project configuration or module aliases. Script settings let you edit a user category's name, icon, and context-menu option. [Script repositories]({{ site.data.project.repository }}/blob/{{ site.data.project.source_ref }}/docs/script-repositories.md)

## Run the package in a separate directory

Test your own unsigned bundle with a local Debug build. Copy `example.wscr` to a separate directory and run `WingHexExplorer2 --headless example.wscr` there, using the executable from the Debug build. Check for exit status 0 and `luau-project: ok` in the output. When launched from a package, the entry reads the packaged `assets/note.md`, so this run also checks that the resource was included.

If the source and package behave differently, confirm that the process used the newly built file. Inspect the entry's static imports and the spelling of resource paths relative to the project root. Rebuild and repeat the test from the separate directory.

For a Release host running from a user-writable directory, use a signed bundle trusted by the host. Set the project’s `certificate` to the fingerprint from the host certificate store and add `--sign-key signer.pem` when packaging. For `Bundle certificate verification failed`, check signing and trust before debugging the script entry point. [Signing and certificate store]({{ site.data.project.repository }}/blob/{{ site.data.project.source_ref }}/docs/luau-projects.md)

<figure>
  <a href="{{ '/assets/figures/scripting-projects-en.svg' | relative_url }}">
    <img src="{{ '/assets/figures/scripting-projects-en.svg' | relative_url }}" width="1260" height="348" loading="lazy" decoding="async" alt="Development project, luau-project.wluaproj, entry + modules + resources. Deliverable, example.wscr, run from a separate directory">
  </a>
  <figcaption>Running the WSCR package from a separate directory verifies that it includes the entry point, dependencies, and resources</figcaption>
</figure>
