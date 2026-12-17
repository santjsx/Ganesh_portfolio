import { log } from 'node:console';
import { randomBytes } from 'node:crypto';
import { existsSync, writeFileSync } from 'node:fs';
if (!existsSync('.dev.vars')) {
  writeFileSync('.dev.vars', 'ADMIN_PASSWORD=' + randomBytes(24).toString('base64url') + '\n', {
    flag: 'wx',
    mode: 0o600,
  });
  log('Generated a private local password in .dev.vars. Open that file to sign in at /admin.');
}
