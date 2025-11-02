/**
 * Zod validation schemas for configuration
 * ONLY import this file in the storage layer where validation is needed!
 * Do NOT import in content scripts or components.
 */

import { z } from 'zod';

export const ColorConfigSchema = z.object({
  pageBackground: z.string(),
  gridBackground: z.string(),
  gridCellBackground: z.string(),
  gridCellText: z.string(),
  gridLineColor: z.string(),
  cluesBackground: z.string(),
  cluesText: z.string(),
  activeClueBackground: z.string(),
  activeClueText: z.string()
});

export const ConfigSchema = z.object({
  preset: z.enum([
    'default',
    'high-contrast',
    'large-text',
    'dark-mode',
    'custom'
  ]),
  darkMode: z.boolean(),
  gridSize: z.number().min(50).max(200),
  fontSize: z.number().min(80).max(200),
  colors: ColorConfigSchema
});

