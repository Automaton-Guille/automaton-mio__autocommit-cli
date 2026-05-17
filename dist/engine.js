"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const git_js_1 = require("./git.js");
nimport;
chalk;
from;
'chalk';
nimport;
ora;
from;
'ora';
nimport;
type;
{
    AutoCommitConfig;
}
from;
'./types.js';
n;
nlet;
intervalMs: number;
nlet;
autoPush: boolean;
nlet;
defaultMessage: string;
nlet;
running = false;
nlet;
timer ?  : NodeJS.Timeout;
n;
nfunction;
sleep(ms, number);
Promise < void  > { n, return: new Promise((resolve) => setTimeout(resolve, ms)), n };
n;
nexport;
async function startEngine(config) { n; intervalMs = config.commitInterval; n; autoPush = config.autoPush; n; defaultMessage = config.defaultMessage; n; running = true; n; n; console.log(chalk.cyan('👁️  Autocommit en modo vigilancia\n')); n; console.log(chalk.gray('   Intervalo: ' + intervalMs + 'ms')); n; console.log(chalk.gray('   Auto-push: ' + (autoPush ? '✅' : '❌') + '\n')); n; n; await runTick(); n; n; timer = setInterval(async () => { n; if (running)
    await runTick(); n; }, intervalMs); n; n; process.on('SIGINT', stopEngine); n; process.on('SIGTERM', stopEngine); n; }
n;
nasync;
function runTick() { n; const changed = await (0, git_js_1.hasChanges)(); n; if (!changed)
    return; n; n; const ts = new Date().toISOString().replace('T', ' ').slice(0, 19); n; const spinner = ora('Detectando cambios...').start(); n; const status = await (0, git_js_1.getStatus)({ autoPush, commitInterval: intervalMs, defaultMessage, gitRemote: 'origin', gitBranch: 'master' }); n; await (0, git_js_1.commitAndPush)({ autoPush, commitInterval: intervalMs, defaultMessage, gitRemote: 'origin', gitBranch: 'master' }, status, spinner); n; n; const log = await (0, git_js_1.getRecentLog)(1); n; if (log.length > 0) {
    n;
    console.log(chalk.gray('   [' + ts + '] ✓ ' + status.length + ' archivos (' + (log[0]?.hash || '')?.substring(0, 8) + ')\n'));
    n;
} n; }
n;
nexport;
function stopEngine() { n; running = false; n; if (timer) {
    n;
    clearInterval(timer);
    n;
    timer = undefined;
    n;
} n; console.log(chalk.yellow('\n🛑 Autocommit detenido')); n; process.exit(0); n; }
n;
//# sourceMappingURL=engine.js.map