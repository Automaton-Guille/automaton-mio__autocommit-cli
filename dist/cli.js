"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const commander_1 = require("commander");
const chalk_1 = __importDefault(require("chalk"));
const path_1 = __importDefault(require("path"));
const commands_js_1 = require("./commands.js");
const config_js_1 = require("./config.js");
const program = new commander_1.Command();
program
    .name('autocommit')
    .description('CLI de productividad para devs: auto-commit + push en segundo plano')
    .version('1.0.0')
    .option('--path <dir>', 'Directorio del repo (default: cwd)', process.cwd());
program
    .command('watch')
    .description('Vigila cambios y hace commit automático en loop')
    .option('--interval <ms>', 'Intervalo en ms', '5000')
    .option('--no-push', 'Desactiva el push automático')
    .action(async (opts) => {
    const cwd = path_1.default.resolve(program.opts().path);
    const config = (0, config_js_1.loadConfig)(cwd);
    if (opts.interval)
        config.commitInterval = Number(opts.interval);
    if (opts.push !== undefined)
        config.autoPush = opts.push;
    await (0, commands_js_1.runWatchMode)(cwd, config);
});
program
    .command('once')
    .description('Hace un solo ciclo: detecta cambios → commit → (opcional push)')
    .option('-m, --message <text>', 'Mensaje de commit personalizado')
    .option('--no-push', 'NO pushear después de commit')
    .action(async (opts) => {
    const cwd = path_1.default.resolve(program.opts().path);
    const config = (0, config_js_1.loadConfig)(cwd);
    if (opts.push !== undefined)
        config.autoPush = opts.push;
    await (0, commands_js_1.runOnce)(cwd, config, opts.message);
});
program
    .command('status')
    .description('Muestra cambios pendientes y último commit')
    .action(async () => {
    const cwd = path_1.default.resolve(program.opts().path);
    await (0, commands_js_1.runStatus)(cwd);
});
program
    .command('config')
    .description('Ver o modificar configuración')
    .option('--set <key:value>', 'Setear una clave de config')
    .option('--show', 'Mostrar config actual')
    .action(async (opts) => {
    const cwd = path_1.default.resolve(program.opts().path);
    const config = (0, config_js_1.loadConfig)(cwd);
    if (opts.show) {
        console.log(JSON.stringify(config, null, 2));
        return;
    }
    if (opts.set) {
        const [key, val] = opts.set.split(':');
        if (!key || val === undefined) {
            console.error(chalk_1.default.red('Formato: --set <key:value>'));
            process.exit(1);
        }
        const numVal = Number(val);
        config[key.trim()] = isNaN(numVal) ? val.trim() : numVal;
        (0, config_js_1.saveConfig)(cwd, config);
    }
    else {
        console.log(JSON.stringify(config, null, 2));
    }
});
program.parse();
//# sourceMappingURL=cli.js.map