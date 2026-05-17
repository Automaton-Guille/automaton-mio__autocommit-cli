import simpleGit, { SimpleGit, DefaultLogFields } from 'simple-git';
import chalk from 'chalk';
import ora, { Ora } from 'ora';
import { AutoCommitConfig, DEFAULT_CONFIG, GitChange, WatchState } from './types.js';

const git: SimpleGit = simpleGit();

export async function getStatus(config: AutoCommitConfig): Promise<GitChange[]> {
  try {
    const status = await git.status();
    const changes: GitChange[] = [];
    for (const f of status.files) {
      changes.push({ file: f.path, status: mapStatus(f.index, f.working_dir) });
    }
    return changes;
  } catch (err: any) {
    console.error(chalk.red(`✗ git status error: ${err.message}`));
    return [];
  }
}

function mapStatus(index: string, workdir: string): GitChange['status'] {
  if (index === '?') return 'added';
  if (index === 'M') return 'modified';
  if (index === 'D') return 'deleted';
  if (workdir === '??') return 'added';
  return 'modified';
}

export function buildMessage(config: AutoCommitConfig, changes: GitChange[]): string {
  if (config.defaultMessage && config.defaultMessage !== DEFAULT_CONFIG.defaultMessage) {
    return config.defaultMessage;
  }
  const files = changes.map((c) => `${c.status} ${c.file}`);
  return `autocommit: ${files.join(', ')}`;
}

export async function commitAndPush(
  config: AutoCommitConfig,
  changes: GitChange[],
  spinner?: Ora,
): Promise<boolean> {
  const spinnerRef = spinner || ora('Checkeando git status...').start();
  try {
    // check changes
    spinnerRef.text = 'Detectando cambios...';
    const summary = changes.map((c) => `${c.file} (${c.status})`).join(', ');
    console.log(chalk.gray(`  Cambios: ${summary}`));

    if (changes.length === 0) {
      spinnerRef.succeed(chalk.green('Sin cambios'));
      return false;
    }

    // stage
    spinnerRef.start('Staging archivos...');
    await git.add('.');
    spinnerRef.succeed(chalk.green('Archivos staged'));

    // commit
    const msg = buildMessage(config, changes);
    spinnerRef.start(`Committing: "${msg}"`);
    await git.commit(msg);
    spinnerRef.succeed(chalk.green('Commit OK'));

    if (config.autoPush) {
      spinnerRef.start('Pushing a remote...');
      await git.push(config.gitRemote, config.gitBranch);
      spinnerRef.succeed(chalk.green(`Push a ${config.gitRemote}/${config.gitBranch} OK`));
    }

    return true;
  } catch (err: any) {
    spinnerRef.fail(chalk.red(`Error: ${err.message}`));
    return false;
  }
}

export async function getGitInfo(): Promise<{ branch: string; remote: string } | null> {
  try {
    const branch = (await git.branch()).current || DEFAULT_CONFIG.gitBranch;
    const remotes = await git.getRemotes(true);
    const remoteUrl = (remotes[0] as any)?.url || remotes[0]?.refs?.fetch || '';
    return { branch, remote: remoteUrl };
  } catch {
    return null;
  }
}

export async function getRecentLog(limit: number = 5): Promise<DefaultLogFields[]> {
  try {
    const log = await git.log({ maxCount: limit });
    return [...log.all] as DefaultLogFields[];
  } catch {
    return [];
  }
}
