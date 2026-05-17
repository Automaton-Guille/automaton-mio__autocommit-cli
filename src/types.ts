export interface AutoCommitConfig {
  autoPush: boolean;
  commitInterval: number;
  defaultMessage: string;
  gitRemote: string;
  gitBranch: string;
}

export const DEFAULT_CONFIG: AutoCommitConfig = {
  autoPush: true,
  commitInterval: 5000,
  defaultMessage: 'autocommit: cambios detectados',
  gitRemote: 'origin',
  gitBranch: 'master',
};

export interface GitChange {
  file: string;
  status: 'added' | 'modified' | 'deleted' | 'renamed';
}

export type WatchState = 'idle' | 'checking' | 'committing' | 'pushing' | 'error';
