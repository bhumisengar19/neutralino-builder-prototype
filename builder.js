const fs = require('fs');
const path = require('path');
const { log, error } = require('./utils/logger');

const command = process.argv[2];

if (command !== 'build') {
    log("Usage: node builder.js build --target=zip --arch=x64 [--dry-run]");
    process.exit(0);
}

if (!fs.existsSync('dist')) {
    error('dist/ folder not found. Build your app first.');
    process.exit(1);
}

let config;
try {
    config = JSON.parse(fs.readFileSync('neutralino.config.json'));
} catch (e) {
    error('Failed to read config file: neutralino.config.json');
    process.exit(1);
}

if (!fs.existsSync('build')) {
    fs.mkdirSync('build');
}

const args = process.argv.slice(3);
let targetArg = null;
let arch = 'x64';
let dryRun = args.includes('--dry-run');

args.forEach(arg => {
    if (arg.startsWith('--target=')) {
        targetArg = arg.split('=')[1];
    } else if (arg.startsWith('--arch=')) {
        arch = arg.split('=')[1];
    }
});

let targets = [];
if (targetArg) {
    targets.push(targetArg);
} else {
    targets = config.cli?.builder?.targets || [];
}

async function run() {
    if (targets.length === 0) {
        error('No build targets specified in config/CLI.');
        return;
    }

    log(`Initializing build cycle [arch: ${arch}, dryRun: ${dryRun}]...`);

    for (const target of targets) {
        try {
            log(`Loading plugin for target: ${target}`);
            const pluginPath = `./plugins/${target}.js`;
            
            if (fs.existsSync(path.join(__dirname, 'plugins', `${target}.js`))) {
                const buildPlugin = require(pluginPath);
                await buildPlugin({ arch, dryRun });
            } else {
                error(`Unknown target: ${target}. No plugin found.`);
            }
        } catch (e) {
            error(`Build failed for target: ${target}. Reason: ${e.message}`);
        }
    }
    
    log("Build cycle complete.");
}

run();
