"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.runWatchMode = runWatchMode;
exports.runOnce = runOnce;
exports.runStatus = runStatus;
const chalk_1 = __importDefault(require("chalk"));
const ora_1 = __importDefault(require("ora"));
const types_js_1 = require("./types.js");
const git_js_1 = require("./git.js");
function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}
async function runWatchMode(cwd, config) {
    console.log(chalk_1.default.cyan('╔══════════════════════════════════════╗'));
    console.log(chalk_1.default.cyan('║     🔄 autocommit — modo vigila     ║'));
    console.log(chalk_1.default.cyan('╚══════════════════════════════════════╝'));
    console.log();
    const info = await (0, git_js_1.getGitInfo)();
    if (info) {
        console.log(`${chalk_1.default.gray('Repo:')} ${info.remote}`);
        console.log(`${chalk_1.default.gray('Rama:')} ${info.branch}`);
        console.log();
    }
    const interval = config.commitInterval;
    console.log(`Intervalo: ${chalk_1.default.yellow(interval + 'ms')}`);
    console.log(`Auto-push: ${config.autoPush ? chalk_1.default.green('ON') : chalk_1.default.red('OFF')}`);
    console.log(`Ctrl+C para salir\n`);
    let tick = 0;
    await tickLoop(cwd, config, interval, tick);
}
async function tickLoop(cwd, config, interval, tick) {
    const spinner = (0, ora_1.default)(`Tick #${tick} — revisando cambios...`).start();
    const changes = await (0, git_js_1.getStatus)(config);
    await (0, git_js_1.commitAndPush)(config, changes, spinner);
    console.log();
    await sleep(interval);
    await tickLoop(cwd, config, interval, tick + 1);
}
async function runOnce(cwd, config, message) {
    console.log(chalk_1.default.cyan('⚡ autocommit — modo una vez\n'));
    if (message) {
        config = { ...config, defaultMessage: message };
    }
    const spinner = (0, ora_1.default)('Procesando...').start();
    const changes = await (0, git_js_1.getStatus)(config);
    const committed = await (0, git_js_1.commitAndPush)(config, changes, spinner);
    if (committed && git_js_1.getRecentLog) {
        const log = await (0, git_js_1.getRecentLog)(1);
        if (log[0]) {
            console.log();
            console.log(`${chalk_1.default.gray('Último commit:')} ${log[0].message}`);
            console.log(`${chalk_1.default.gray('Hash:')}      ${log[0].hash}`);
        }
    }
    console.log();
}
async function runStatus(cwd) {
    console.log(chalk_1.default.cyan('📊 autocommit status\n'));
    const changes = await (0, git_js_1.getStatus)(types_js_1.DEFAULT_CONFIG);
    if (changes.length === 0) {
        console.log(chalk_1.default.green('✓ Sin cambios pendientes'));
    }
    else {
        changes.forEach((c) => {
            const icon = c.status === 'added' ? chalk_1.default.green('+') : c.status === 'deleted' ? chalk_1.default.red('✕') : chalk_1.default.yellow('◆');
            console.log(`  ${icon} ${c.file}`);
        });
    }
    console.log();
    const info = await (0, git_js_1.getGitInfo)();
    if (info) {
        const log = await (0, git_js_1.getRecentLog)(3);
        console.log(`${chalk_1.default.gray('Últimos commits:')}`);
        log.forEach((l) => {
            console.log(`  ${l.hash.substring(0, 8)}  ${l.message}`);
        });
    }
}
//# sourceMappingURL=commands.js.map