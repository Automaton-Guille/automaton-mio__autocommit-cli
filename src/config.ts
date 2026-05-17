import fs from 'fs';
import path from 'path';
import { AutoCommitConfig, DEFAULT_CONFIG } from './types.js';

const CONFIG_FILE = '.autocommitrc';

export function loadConfig(cwd: string): AutoCommitConfig {
  const configPath = path.join(cwd, CONFIG_FILE);
  if (fs.existsSync(configPath)) {
    try {
      const raw = fs.readFileSync(configPath, 'utf-8');
      const user = JSON.parse(raw);
      return { ...DEFAULT_CONFIG, ...user };
    } catch {
      console.warn('⚠  .autocommitrc inválido, usando defaults');
    }
  }
  return { ...DEFAULT_CONFIG };
}

export function saveConfig(cwd: string, config: AutoCommitConfig): void {
  const configPath = path.join(cwd, CONFIG_FILE);
  fs.writeFileSync(configPath, JSON.stringify(config, null, 2), 'utf-8');
  console.log(`✓ Config guardada en ${configPath}`);
}
