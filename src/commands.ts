import chalk from 'chalk';
import ora from 'ora';
import { AutoCommitConfig, DEFAULT_CONFIG } from './types.js';
import { getStatus, commitAndPush, getGitInfo, getRecentLog } from './git.js';

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function runWatchMode(cwd: string, config: AutoCommitConfig): Promise<void> {
  console.log(chalk.cyan('╔══════════════════════════════════════╗'));
  console.log(chalk.cyan('║     🔄 autocommit — modo vigila     ║'));
  console.log(chalk.cyan('╚══════════════════════════════════════╝'));
  console.log();

  const info = await getGitInfo();
  if (info) {
    console.log(`${chalk.gray('Repo:')} ${info.remote}`);
    console.log(`${chalk.gray('Rama:')} ${info.branch}`);
    console.log();
  }

  const interval = config.commitInterval;
  console.log(`Intervalo: ${chalk.yellow(interval + 'ms')}`);
  console.log(`Auto-push: ${config.autoPush ? chalk.green('ON') : chalk.red('OFF')}`);
  console.log(`Ctrl+C para salir\n`);

  let tick = 0;
  await tickLoop(cwd, config, interval, tick);
}

async function tickLoop(cwd: string, config: AutoCommitConfig, interval: number, tick: number): Promise<void> {
  const spinner = ora(`Tick #${tick} — revisando cambios...`).start();
  const changes = await getStatus(config);
  await commitAndPush(config, changes, spinner);
  console.log();
  await sleep(interval);
  await tickLoop(cwd, config, interval, tick + 1);
}

export async function runOnce(cwd: string, config: AutoCommitConfig, message?: string): Promise<void> {
  console.log(chalk.cyan('⚡ autocommit — modo una vez\n'));

  if (message) {
    config = { ...config, defaultMessage: message };
  }

  const spinner = ora('Procesando...').start();
  const changes = await getStatus(config);
  const committed = await commitAndPush(config, changes, spinner);

  if (committed && getRecentLog) {
    const log = await getRecentLog(1);
    if (log[0]) {
      console.log();
      console.log(`${chalk.gray('Último commit:')} ${log[0].message}`);
      console.log(`${chalk.gray('Hash:')}      ${log[0].hash}`);
    }
  }
  console.log();
}

export async function runStatus(cwd: string): Promise<void> {
  console.log(chalk.cyan('📊 autocommit status\n'));
  const changes = await getStatus(DEFAULT_CONFIG);
  if (changes.length === 0) {
    console.log(chalk.green('✓ Sin cambios pendientes'));
  } else {
    changes.forEach((c) => {
      const icon = c.status === 'added' ? chalk.green('+') : c.status === 'deleted' ? chalk.red('✕') : chalk.yellow('◆');
      console.log(`  ${icon} ${c.file}`);
    });
  }
  console.log();

  const info = await getGitInfo();
  if (info) {
    const log = await getRecentLog(3);
    console.log(`${chalk.gray('Últimos commits:')}`);
    log.forEach((l) => {
      console.log(`  ${l.hash.substring(0, 8)}  ${l.message}`);
    });
  }
}
