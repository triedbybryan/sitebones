import { defineWorkspace } from 'vitest/config'

/**
 * Vitest workspace: every workspace under packages/ and apps/ that contains a
 * vitest/vite config (or a test script) is picked up automatically via glob,
 * so this file stays valid as new workspaces are added — and tolerates
 * workspaces that do not exist yet (the globs simply match nothing).
 */
export default defineWorkspace([
  'packages/*',
  'apps/*',
])
