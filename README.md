# Neutralino Builder Prototype

This prototype explores a unified, plugin-driven approach for generating application installers for Neutralinojs. It follows the official configuration schema for maximum compatibility and ease of integration.

## Architecture Diagram

```mermaid
graph TD
    User["User (CLI)"] --> Core["Builder Core (builder.js)"]
    Core --> Config["Config Reader (neutralino.config.json)"]
    Core --> Extension["Plugin System (plugins/)"]
    Extension --> ZipModule["Zip Plugin (zip.js)"]
    Extension --> DebModule["Deb Plugin (deb.js)"]
    ZipModule --> Output["Build Output (build/app-arch.zip)"]
    DebModule --> Output2["Build Output (build/app-arch.deb)"]
```

## Why a Plugin?

Neutralinojs maintains a core focus on being a lightweight desktop application framework. To avoid adding platform-specific dependency complexity to the core CLI, implementing installer generation as a plugin aligns perfectly with the project's **minimalist design philosophy**. This approach keeps the core binary small while giving developers the power to generate professional installers locally.

## Motivation

Neutralinojs currently focuses on application code. Packaging and installer creation are often handled by external, manual configurations. This prototype demonstrates how a built-in command can streamline this part of the distribution workflow.

## Comparison with Existing Tools

Currently, developers manually use external tools or write custom scripts. This prototype aims to unify these into a single CLI experience:
- **NSIS**: Provides official Windows installers, traditionally configured manually.
- **AppImage / .deb**: Standard formats for Linux distribution.
- **Zip**: The current universal format, which remains a core feature.

## Supported Targets

- **zip** (Local build generation implemented)
- **deb** (Simulated mock for Linux distribution proof-of-concept)

## Integration Plan

This prototype is designed to be easily converted into an official **neu CLI plugin**. It relies on existing `neu` configuration patterns and can be extended using the planned CLI command extension API.

## Design Decisions

- **Modular target-based architecture**: Decouples the core logic from specific platform packaging formats.
- **Dynamic plugin loading**: New formats (like RPM or EXE) can be added simply by dropping a new script into the `plugins/` directory.
- **Official Config Schema**: Matches the `cli.builder` format mentioned in official Neutralinojs specifications.
- **Architecture-aware builds**: Supports building for different CPU architectures (x64, arm64) out of the box.
- **Dry-run mode**: Allows testing configuration without executing expensive build operations.

## Usage

### Run All Targets from Config
```bash
node builder.js
```

### Run Specific Target and Architecture
```bash
node builder.js zip --x64
```

### Dry Run Exploration
```bash
node builder.js deb --arm64 --dry-run
```

## Limitations

- Only ZIP packaging is fully implemented using the `archiver` library.
- DEB packaging is a simulated mock writing a placeholder file.
- Direct system-level packaging integrations (like `dpkg`) are not yet linked.

## Future Work

- **Official official installers**: Real Linux `.deb`, `.rpm`, and Windows NSIS modules.
- **Dependency Automation**: Native detection of installed toolchains to verify build readiness.
- **Advanced Plugin System**: More granular hooks into the standard build lifecycle.
