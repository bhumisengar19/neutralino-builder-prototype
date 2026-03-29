const fs = require('fs');
const { log } = require('../utils/logger');

async function buildDeb(options) {
    const { arch, dryRun } = options;
    const outputFile = `build/app-${arch}.deb`;

    if (dryRun) {
        log(`Dry run: would create DEB package at ${outputFile}`);
        return;
    }

    log(`Simulating Debian package build for ${arch}...`);

    fs.writeFileSync(outputFile, `fake deb content for ${arch}`);

    log(`DEB package created at: ${outputFile} (mock)`);
}

module.exports = buildDeb;
