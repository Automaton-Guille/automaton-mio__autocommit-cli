import { DefaultLogFields } from 'simple-git';
import { Ora } from 'ora';
import { AutoCommitConfig, GitChange } from './types.js';
export declare function getStatus(config: AutoCommitConfig): Promise<GitChange[]>;
export declare function buildMessage(config: AutoCommitConfig, changes: GitChange[]): string;
export declare function commitAndPush(config: AutoCommitConfig, changes: GitChange[], spinner?: Ora): Promise<boolean>;
export declare function getGitInfo(): Promise<{
    branch: string;
    remote: string;
} | null>;
export declare function getRecentLog(limit?: number): Promise<DefaultLogFields[]>;
//# sourceMappingURL=git.d.ts.map