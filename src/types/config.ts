/**
 * Main config module - re-exports from split modules
 * Components should import types/presets from here (no Zod)
 * Only storage layer should import schemas
 */

// Re-export types (safe - no Zod)
export * from './config-types';

// Re-export presets and constants (safe - no Zod)
export * from './config-presets';

// DO NOT re-export schemas here to avoid bundling Zod everywhere
// Import schemas directly from './config-schemas' only in storage layer

