import * as migration_20261214_070622_initial from './20261214_070622_initial';

export const migrations = [
  {
    up: migration_20261214_070622_initial.up,
    down: migration_20261214_070622_initial.down,
    name: '20261214_070622_initial'
  },
];
