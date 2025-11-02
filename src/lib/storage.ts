import { Storage } from '@plasmohq/storage';
import type { Config } from '@/types/config';
import { DEFAULT_CONFIG, CONFIG_STORAGE_KEY } from '@/types/config';
import { ConfigSchema } from '@/types/config-schemas';

// Re-export storage key for convenience
export { CONFIG_STORAGE_KEY };

// Create a singleton storage instance
export const storage = new Storage();

/**
 * Get the current configuration from storage
 * Returns default config if none exists or if stored config is invalid
 */
export async function getConfig(): Promise<Config> {
  try {
    const stored = await storage.get(CONFIG_STORAGE_KEY);
    
    if (!stored) {
      // Initialize with default config
      await setConfig(DEFAULT_CONFIG);
      return DEFAULT_CONFIG;
    }

    // Validate stored config
    const parsed = ConfigSchema.safeParse(stored);
    if (parsed.success) {
      return parsed.data;
    } else {
      console.warn('Invalid config in storage, resetting to default', parsed.error);
      await setConfig(DEFAULT_CONFIG);
      return DEFAULT_CONFIG;
    }
  } catch (error) {
    console.error('Error reading config from storage:', error);
    return DEFAULT_CONFIG;
  }
}

/**
 * Save configuration to storage
 */
export async function setConfig(config: Config): Promise<void> {
  try {
    // Validate before saving
    const validated = ConfigSchema.parse(config);
    await storage.set(CONFIG_STORAGE_KEY, validated);
  } catch (error) {
    console.error('Error saving config to storage:', error);
    throw error;
  }
}

/**
 * Update partial configuration (merges with existing config)
 */
export async function updateConfig(
  updates: Partial<Config>
): Promise<Config> {
  const current = await getConfig();
  const updated = { ...current, ...updates };
  await setConfig(updated);
  return updated;
}

/**
 * Reset configuration to default
 */
export async function resetConfig(): Promise<void> {
  await setConfig(DEFAULT_CONFIG);
}

/**
 * Watch for configuration changes
 * Returns a cleanup function to stop watching
 */
export function watchConfig(
  callback: (newConfig: Config, oldConfig: Config | null) => void
): () => void {
  const listener = (changes: {
    [key: string]: { newValue: any; oldValue: any };
  }) => {
    if (CONFIG_STORAGE_KEY in changes) {
      const change = changes[CONFIG_STORAGE_KEY];
      callback(change.newValue, change.oldValue);
    }
  };

  storage.watch(listener);

  // Return cleanup function
  return () => {
    storage.unwatch(listener);
  };
}

