#!/usr/bin/env node
/**
 * Installs VoiceDock's Traybay manifest (contract 3) for this user, so Traybay
 * finds the hub:
 *
 *   node traybay-manifest.js install     write <modules>/voicedock.json
 *   node traybay-manifest.js uninstall   remove it
 *   node traybay-manifest.js print       print it (CI checks it with traybay-contract)
 *
 * The modules folder is %LOCALAPPDATA%\Traybay\modules on Windows,
 * ~/Library/Application Support/Traybay/modules on macOS and
 * ~/.local/share/traybay/modules on Linux; TRAYBAY_MODULES_DIR overrides it.
 * `npm run setup` runs install.
 */
const { PORT } = require("./config");
const { buildManifest, installManifest, uninstallManifest, modulesDir } = require("./hub/traybay");

const command = process.argv[2] || "print";
if (command === "install") {
  console.log(`Traybay manifest written: ${installManifest({ port: PORT })}`);
} else if (command === "uninstall") {
  const file = uninstallManifest();
  console.log(file ? `Traybay manifest removed: ${file}` : `No manifest in ${modulesDir()}`);
} else if (command === "print") {
  process.stdout.write(JSON.stringify(buildManifest({ port: PORT }), null, 2) + "\n");
} else {
  console.error("Usage: node traybay-manifest.js install | uninstall | print");
  process.exit(2);
}
