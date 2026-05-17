import { AutoCommitConfig } from './types.js';
export declare function runWatchMode(cwd: string, config: AutoCommitConfig): Promise<void>;
export declare function runOnce(cwd: string, config: AutoCommitConfig, message?: string): Promise<void>;
export declare function runStatus(cwd: string): Promise<void>;
//# sourceMappingURL=commands.d.ts.map