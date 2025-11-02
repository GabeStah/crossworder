/**
 * Configuration type definitions
 * This file contains ONLY TypeScript types/interfaces - no Zod imports!
 * This allows it to be safely imported in content scripts and popups.
 */

export interface ColorConfig {
  pageBackground: string;
  gridBackground: string;
  gridCellBackground: string;
  gridCellText: string;
  gridLineColor: string;
  cluesBackground: string;
  cluesText: string;
  activeClueBackground: string;
  activeClueText: string;
}

export interface Config {
  preset: 'default' | 'high-contrast' | 'large-text' | 'dark-mode' | 'custom';
  darkMode: boolean;
  gridSize: number;
  fontSize: number;
  colors: ColorConfig;
}

export type PresetType = Config['preset'];

