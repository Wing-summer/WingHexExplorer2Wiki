---
title: "Headless Scripts"
permalink: /docs/en/scripting/headless/
locale: en-US
translation_url: /docs/zh/scripting/headless/
toc: true
sidebar:
  nav: guide-en
---

## Run a one-shot task

Download [hello.luau]({{ '/assets/examples/hello.luau' | relative_url }}) and run this from its directory:

```sh
WingHexExplorer2 --headless hello.luau
```

Expect `Hello from WingHexExplorer2` and exit status `0`. Batch callers should check the process exit code. Use standard output for results and standard error for warnings, diagnostics, and failures. Headless execution has no editor window, active GUI document, or interactive `input()`. Provide inputs through script configuration or explicit paths.

{% include screenshot.html id="script-headless-run-en" alt="Terminal showing the greeting and exit status 0 after a headless run" caption="Script output and process exit status from the same headless run" %}

## Read signatures in a batch

Follow [Edit and Save]({{ '/docs/en/user/edit-and-save/' | relative_url }}) to export a four-byte signature. Keep `elf-signature.bin`, overwrite the first byte with `FF` in a copy, and save it as `elf-signature-edited.bin`. Put [batch-signatures.luau]({{ '/assets/examples/batch-signatures.luau' | relative_url }}) in the same directory and run:

```sh
WingHexExplorer2 --headless batch-signatures.luau
```

The script opens each path read-only, reads four bytes, and closes the file. Expect `elf-signature.bin  7f454c46` and `elf-signature-edited.bin  ff454c46`. Change one path to a nonexistent file and rerun to check the error and nonzero exit status. For very large inputs, keep reads bounded by the current field and close each file before going on to the next one.

## Distinguish one-shot tasks from the persistent service

One-shot mode takes one positional argument. To schedule multiple tasks in one host process, use `--headless --live`. Live mode accepts no positional script. Management commands use the service connection. First verify submission, status, stop, and shutdown on a loopback listener. For deployment, follow the protocol guide's TLS and authentication instructions.

## Diagnose terminal failures

Check the path, application version, and scripting setting, then inspect standard error. Confirm that the script's APIs are available in headless mode. To run a project or bundle, use the project descriptor or a supported package output. [Headless protocol and client examples]({{ site.data.project.repository }}/blob/{{ site.data.project.source_ref }}/docs/headless.md) · [Packages and repositories]({{ '/docs/en/scripting/projects/' | relative_url }})

## Check output and exit status

Run once from a known working directory with a test copy as input. Record standard output, standard error and the exit status. Repeat with an incorrect path so the caller can distinguish success from failure. For ongoing interaction, define the task's input and shutdown behavior and test a normal exit from a separate terminal.

<figure>
  <a href="{{ '/assets/figures/scripting-headless-en.svg' | relative_url }}">
    <img src="{{ '/assets/figures/scripting-headless-en.svg' | relative_url }}" width="1260" height="348" loading="lazy" decoding="async" alt="Single run, --headless, stdout / stderr / exit status. Live script, --headless --live, service connection / explicit exit">
  </a>
  <figcaption>One-shot tasks report via stdout, stderr, and exit status. Live scripts also manage a service connection</figcaption>
</figure>

## Distinguish success and failure in the caller

Use a POSIX shell with WingHexExplorer2 on the path and `hello.luau` in the working directory. The command sends script messages to `result.txt` and diagnostics to `run.log`. Rerun with a nonexistent file name and verify that it takes the failure branch. Pass the output to the next stage only after the process reports success.

```sh
if WingHexExplorer2 --headless hello.luau >result.txt 2>run.log; then
    cat result.txt
else
    cat run.log >&2
fi
```
