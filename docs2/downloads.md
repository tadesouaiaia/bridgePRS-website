# Download BridgePRS-2

[Download BridgePRS-2 (ZIP)](https://github.com/tadesouaiaia/bridgePRS-2/archive/refs/heads/main.zip){.primary} &nbsp; [Source on GitHub](https://github.com/tadesouaiaia/bridgePRS-2)

Extract the ZIP into a writable folder. Open a terminal in the folder containing `bridgePRS-2`, `data/` and `src/`. The example configurations, genotypes, phenotypes and LD panel are included.

## Linux

The archive includes a 64-bit Linux executable for x86-64. Give it execute permission, check the version and run the [tutorial](tutorial.md).

```sh
chmod +x bridgePRS-2
./bridgePRS-2 --version
./bridgePRS-2 tutorial
```

## macOS and Linux builds

Use GNU Make, a C compiler and a C++17 compiler. On macOS, install the Xcode Command Line Tools. Build from the extracted folder.

```sh
make -C src -j2
./bridgePRS-2 --version
```

The [GUI](gui.md) uses AppKit on macOS. On Linux the desktop command loads GTK 3 (`libgtk-3.so.0`). On Ubuntu 24.04 you can install the runtime with `sudo apt install libgtk-3-0t64`.

## Windows

Use a MinGW-w64 shell with GNU Make, GCC and G++.

```sh
make -C src -j2 CC=gcc CXX=g++ PROGRAM=../bridgePRS-2.exe
./bridgePRS-2.exe --version
```

Then, from the same folder in PowerShell, start the tutorial or open the GUI.

```powershell
.\bridgePRS-2.exe tutorial
.\bridgePRS-2.exe gui
```

## LD reference panels

The tutorial uses the included `data/1000G_sample` panel. [Download LD panels](ld-panels.md) for your own analyses.

## Earlier releases

See the [BridgePRS-1 website](bridgeprs-1/index.html) for the original software, system requirements, tutorial and documentation.
