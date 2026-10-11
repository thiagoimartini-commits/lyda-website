import * as migration_20261008_181636_initial from './20261008_181636_initial';
import * as migration_20261008_185020_site_settings_sc_defaults from './20261008_185020_site_settings_sc_defaults';

export const migrations = [
  {
    up: migration_20261008_181636_initial.up,
    down: migration_20261008_181636_initial.down,
    name: '20261008_181636_initial',
  },
  {
    up: migration_20261008_185020_site_settings_sc_defaults.up,
    down: migration_20261008_185020_site_settings_sc_defaults.down,
    name: '20261008_185020_site_settings_sc_defaults'
  },
];
