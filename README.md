# Neutralino Builder Prototype

This is a prototype CLI tool to generate app packages for Neutralinojs.

## Architecture

This prototype follows a modular plugin-based architecture:

- **Core CLI (builder.js)**: Coordination and command handling.
- **Dynamic target loading**: Plugins are loaded on-the-fly from the `plugins/` directory.
- **Separate modules for each platform**: Each build target is an isolated plugin for better maintainability.

## Supported Targets

- **zip** (implemented)
- **deb** (mock)

## Future Scope

- NSIS support (official Windows packaging)
- AppImage support (Linux)
- Official integration as a `neu` CLI plugin

## Usage

### Run All Configured Targets
```bash
node builder.js build
```

### Run Specific Target and Architecture
```bash
node builder.js build --target=zip --arch=arm64
```

### Dry Run (Test Simulation)
```bash
node builder.js build --target=deb --dry-run
```

## Design Decisions

- **Modular target-based architecture**: Decouples the core CLI from specific platform logic.
- **Dynamic loading of build targets**: Allows new formats to be added simply by dropping a file into the `plugins/` folder.
- **Config-driven execution**: Respects `neutralino.config.json` while allowing CLI overrides.
- **CLI-based interface**: Designed to mirror the official `neu` CLI for familiarity.

## Motivation

Neutralinojs currently requires external tools for packaging. This prototype demonstrates how a unified, extensible CLI solution can simplify the application distribution workflow for developers.

## Limitations

- Only ZIP packaging is fully implemented.
- DEB packaging is currently a simulated mock.
- No direct system-level packaging integrations (like `dpkg`) implemented yet.

## Future Work

- Implement real Linux `.deb` and `.rpm` packaging.
- Add support for official Windows installers (NSIS).
- Integrate the entire builder directly into the `neu` CLI as a native plugin.
