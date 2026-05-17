"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getStatus = getStatus;
exports.buildMessage = buildMessage;
exports.commitAndPush = commitAndPush;
exports.getGitInfo = getGitInfo;
exports.getRecentLog = getRecentLog;
const simple_git_1 = __importDefault(require("simple-git"));
const chalk_1 = __importDefault(require("chalk"));
const ora_1 = __importDefault(require("ora"));
const types_js_1 = require("./types.js");
const git = (0, simple_git_1.default)();
async function getStatus(config) {
    try {
        const status = await git.status();
        const changes = [];
        for (const f of status.files) {
            changes.push({ file: f.path, status: mapStatus(f.index, f.working_dir) });
        }
        return changes;
    }
    catch (err) {
        console.error(chalk_1.default.red(`✗ git status error: ${err.message}`));
        return [];
    }
}
function mapStatus(index, workdir) {
    if (index === '?')
        return 'added';
    if (index === 'M')
        return 'modified';
    if (index === 'D')
        return 'deleted';
    if (workdir === '??')
        return 'added';
    return 'modified';
}
function buildMessage(config, changes) {
    if (config.defaultMessage && config.defaultMessage !== types_js_1.DEFAULT_CONFIG.defaultMessage) {
        return config.defaultMessage;
    }
    const files = changes.map((c) => `${c.status} ${c.file}`);
    return `autocommit: ${files.join(', ')}`;
}
async function commitAndPush(config, changes, spinner) {
    const spinnerRef = spinner || (0, ora_1.default)('Checkeando git status...').start();
    try {
        // check changes
        spinnerRef.text = 'Detectando cambios...';
        const summary = changes.map((c) => `${c.file} (${c.status})`).join(', ');
        console.log(chalk_1.default.gray(`  Cambios: ${summary}`));
        if (changes.length === 0) {
            spinnerRef.succeed(chalk_1.default.green('Sin cambios'));
            return false;
        }
        // stage
        spinnerRef.start('Staging archivos...');
        await git.add('.');
        spinnerRef.succeed(chalk_1.default.green('Archivos staged'));
        // commit
        const msg = buildMessage(config, changes);
        spinnerRef.start(`Committing: "${msg}"`);
        await git.commit(msg);
        spinnerRef.succeed(chalk_1.default.green('Commit OK'));
        if (config.autoPush) {
            spinnerRef.start('Pushing a remote...');
            await git.push(config.gitRemote, config.gitBranch);
            spinnerRef.succeed(chalk_1.default.green(`Push a ${config.gitRemote}/${config.gitBranch} OK`));
        }
        return true;
    }
    catch (err) {
        spinnerRef.fail(chalk_1.default.red(`Error: ${err.message}`));
        return false;
    }
}
async function getGitInfo() {
    try {
        const branch = (await git.branch()).current || types_js_1.DEFAULT_CONFIG.gitBranch;
        const remotes = await git.getRemotes(true);
        const remoteUrl = remotes[0]?.url || remotes[0]?.refs?.fetch || '';
        return { branch, remote: remoteUrl };
    }
    catch {
        return null;
    }
}
async function getRecentLog(limit = 5) {
    try {
        const log = await git.log({ maxCount: limit });
        return [...log.all];
    }
    catch {
        return [];
    }
}
//# sourceMappingURL=git.js.map