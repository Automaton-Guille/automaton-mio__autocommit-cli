export interface AutoCommitConfig {
    autoPush: boolean;
    commitInterval: number;
    defaultMessage: string;
    gitRemote: string;
    gitBranch: string;
}
export declare const DEFAULT_CONFIG: AutoCommitConfig;
export interface GitChange {
    file: string;
    status: 'added' | 'modified' | 'deleted' | 'renamed';
}
export type WatchState = 'idle' | 'checking' | 'committing' | 'pushing' | 'error';
//# sourceMappingURL=types.d.ts.map