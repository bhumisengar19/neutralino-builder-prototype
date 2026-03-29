const fs = require('fs');
const path = require('path');
const { log, error } = require('./utils/logger');

if (!fs.existsSync('neutralino.config.json')) {
    error('neutralino.config.json not found in current directory.');
    process.exit(1);
}

if (!fs.existsSync('dist')) {
    error('dist/ folder not found. Run your application build first.');
    process.exit(1);
}

let config;
try {
    config = JSON.parse(fs.readFileSync('neutralino.config.json'));
} catch (e) {
    error('Failed to parse neutralino.config.json. Ensure it follows official JSON format.');
    process.exit(1);
}

if (!fs.existsSync('build')) {
    fs.mkdirSync('build');
}

const targetArg = process.argv[2];
const args = process.argv.slice(3);

let arch = 'x64';
if (args.includes('--arm64')) arch = 'arm64';
if (args.includes('--x64')) arch = 'x64';

args.forEach(arg => {
    if (arg.startsWith('--arch=')) arch = arg.split('=')[1];
});

let dryRun = args.includes('--dry-run');

let targetsToRun = [];

if (targetArg && !targetArg.startsWith('--')) {
    targetsToRun.push({ target: targetArg, arch: [arch] });
} else {
    const builderConfig = config.cli?.builder;
    if (builderConfig) {
        Object.keys(builderConfig).forEach(platform => {
            if (builderConfig[platform].targets) {
                builderConfig[platform].targets.forEach(t => {
                    targetsToRun.push(t);
                });
            }
        });
    }
}

async function run() {
    if (targetsToRun.length === 0) {
        log('No build targets configured or specified.');
        log('Usage: node builder.js <target> [--arch=<arch> | --x64 | --arm64] [--dry-run]');
        return;
    }

    log(`Initializing builder [arch_default: ${arch}, dryRun: ${dryRun}]...`);

    for (const entry of targetsToRun) {
        const target = entry.target;
        const archs = entry.arch || [arch];

        for (const targetArch of archs) {
            try {
                const pluginPath = `./plugins/${target}.js`;
                if (!fs.existsSync(path.join(__dirname, 'plugins', `${target}.js`))) {
                    error(`Plugin for target '${target}' not found at ${pluginPath}`);
                    continue;
                }

                log(`Running plugin: ${target} [arch: ${targetArch}]`);
                const buildPlugin = require(pluginPath);
                await buildPlugin({ arch: targetArch, dryRun });
            } catch (e) {
                error(`Execution failed for ${target}: ${e.message}`);
            }
        }
    }
    
    log("Build sequence completed.");
}

run();
