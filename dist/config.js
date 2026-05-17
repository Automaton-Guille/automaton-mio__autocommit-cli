"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadConfig = loadConfig;
exports.saveConfig = saveConfig;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const types_js_1 = require("./types.js");
const CONFIG_FILE = '.autocommitrc';
function loadConfig(cwd) {
    const configPath = path_1.default.join(cwd, CONFIG_FILE);
    if (fs_1.default.existsSync(configPath)) {
        try {
            const raw = fs_1.default.readFileSync(configPath, 'utf-8');
            const user = JSON.parse(raw);
            return { ...types_js_1.DEFAULT_CONFIG, ...user };
        }
        catch {
            console.warn('⚠  .autocommitrc inválido, usando defaults');
        }
    }
    return { ...types_js_1.DEFAULT_CONFIG };
}
function saveConfig(cwd, config) {
    const configPath = path_1.default.join(cwd, CONFIG_FILE);
    fs_1.default.writeFileSync(configPath, JSON.stringify(config, null, 2), 'utf-8');
    console.log(`✓ Config guardada en ${configPath}`);
}
//# sourceMappingURL=config.js.map