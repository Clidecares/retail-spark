// Check a translation file: node check-lang.js fr
// Reports missing keys, extra keys and {placeholder} mismatches.
const fs = require("fs"), path = require("path"), vm = require("vm");
const lang = process.argv[2];
const dir = __dirname;
const keys = JSON.parse(fs.readFileSync(path.join(dir, "i18n-keys.json"), "utf8"));
const sandbox = {window: {SS_I18N: {DICT: {}}}};
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(dir, `lang-${lang}.js`), "utf8"), sandbox);
const dict = sandbox.window.SS_I18N.DICT[lang] || {};
const ph = s => (s.match(/\{\w+\}/g) || []).sort().join(",");
const missing = keys.filter(k => !(k in dict) || typeof dict[k] !== "string" || !dict[k].trim());
const extra = Object.keys(dict).filter(k => !keys.includes(k));
const bad = keys.filter(k => k in dict && ph(k) !== ph(dict[k] || ""));
console.log(`${lang}: ${keys.length - missing.length}/${keys.length} translated`);
if (missing.length) console.log("MISSING:", JSON.stringify(missing, null, 1));
if (extra.length) console.log("EXTRA (not used):", JSON.stringify(extra, null, 1));
if (bad.length) console.log("PLACEHOLDER MISMATCH:", JSON.stringify(bad.map(k => [k, dict[k]]), null, 1));
if (!missing.length && !bad.length) console.log("OK");
process.exit(missing.length || bad.length ? 1 : 0);
