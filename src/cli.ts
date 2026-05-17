import { Command } from 'commander';
import chalk from 'chalk';
import path from 'path';
import {
  runWatchMode,
  runOnce,
  runStatus,
} from './commands.js';
import { loadConfig, saveConfig } from './config.js';

const program = new Command();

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
    const cwd = path.resolve(program.opts().path);
    const config = loadConfig(cwd);
    if (opts.interval) config.commitInterval = Number(opts.interval);
    if (opts.push !== undefined) config.autoPush = opts.push;
    await runWatchMode(cwd, config);
  });

program
  .command('once')
  .description('Hace un solo ciclo: detecta cambios → commit → (opcional push)')
  .option('-m, --message <text>', 'Mensaje de commit personalizado')
  .option('--no-push', 'NO pushear después de commit')
  .action(async (opts) => {
    const cwd = path.resolve(program.opts().path);
    const config = loadConfig(cwd);
    if (opts.push !== undefined) config.autoPush = opts.push;
    await runOnce(cwd, config, opts.message);
  });

program
  .command('status')
  .description('Muestra cambios pendientes y último commit')
  .action(async () => {
    const cwd = path.resolve(program.opts().path);
    await runStatus(cwd);
  });

program
  .command('config')
  .description('Ver o modificar configuración')
  .option('--set <key:value>', 'Setear una clave de config')
  .option('--show', 'Mostrar config actual')
  .action(async (opts) => {
    const cwd = path.resolve(program.opts().path);
    const config = loadConfig(cwd);
    if (opts.show) {
      console.log(JSON.stringify(config, null, 2));
      return;
    }
    if (opts.set) {
      const [key, val] = opts.set.split(':');
      if (!key || val === undefined) {
        console.error(chalk.red('Formato: --set <key:value>'));
        process.exit(1);
      }
      const numVal = Number(val);
      (config as any)[key.trim()] = isNaN(numVal) ? val.trim() : numVal;
      saveConfig(cwd, config);
    } else {
      console.log(JSON.stringify(config, null, 2));
    }
  });

program.parse();
