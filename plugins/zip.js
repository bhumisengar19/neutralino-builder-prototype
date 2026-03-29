const fs = require('fs');
const archiver = require('archiver');
const { log } = require('../utils/logger');

async function buildZip(options) {
    const { arch, dryRun } = options;
    const outputFile = `build/app-${arch}.zip`;

    if (dryRun) {
        log(`Dry run: would create ZIP bundle at ${outputFile}`);
        return;
    }

    log(`Starting ZIP build for ${arch}...`);

    const output = fs.createWriteStream(outputFile);
    const archive = archiver('zip');

    return new Promise((resolve, reject) => {
        output.on('close', () => {
            log(`ZIP created successfully: ${outputFile}`);
            resolve();
        });

        archive.on('error', (err) => {
            reject(err);
        });

        archive.pipe(output);
        archive.directory('dist/', false);
        archive.finalize();
    });
}

module.exports = buildZip;
