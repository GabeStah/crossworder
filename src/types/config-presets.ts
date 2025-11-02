/**
 * Configuration presets and defaults
 * No Zod imports - safe for all contexts
 */

import type { Config, PresetType } from './config-types';

// Default configuration values
export const DEFAULT_CONFIG: Config = {
  preset: 'default',
  darkMode: false,
  gridSize: 100,
  fontSize: 100,
  colors: {
    pageBackground: '#ffffff',
    gridBackground: '#ffffff',
    gridCellBackground: '#ffffff',
    gridCellText: '#000000',
    gridLineColor: '#000000',
    cluesBackground: '#ffffff',
    cluesText: '#000000',
    activeClueBackground: '#e6f3ff',
    activeClueText: '#000000'
  }
};

// Preset configurations
export const PRESET_CONFIGS: Record<PresetType, Omit<Config, 'preset'>> = {
  default: {
    darkMode: false,
    gridSize: 100,
    fontSize: 100,
    colors: {
      pageBackground: '#ffffff',
      gridBackground: '#ffffff',
      gridCellBackground: '#ffffff',
      gridCellText: '#000000',
      gridLineColor: '#000000',
      cluesBackground: '#ffffff',
      cluesText: '#000000',
      activeClueBackground: '#e6f3ff',
      activeClueText: '#000000'
    }
  },
  'high-contrast': {
    darkMode: false,
    gridSize: 100,
    fontSize: 120,
    colors: {
      pageBackground: '#ffffff',
      gridBackground: '#ffffff',
      gridCellBackground: '#ffff00',
      gridCellText: '#000000',
      gridLineColor: '#000000',
      cluesBackground: '#000000',
      cluesText: '#ffffff',
      activeClueBackground: '#ffff00',
      activeClueText: '#000000'
    }
  },
  'large-text': {
    darkMode: false,
    gridSize: 150,
    fontSize: 150,
    colors: {
      pageBackground: '#ffffff',
      gridBackground: '#ffffff',
      gridCellBackground: '#ffffff',
      gridCellText: '#000000',
      gridLineColor: '#000000',
      cluesBackground: '#f5f5f5',
      cluesText: '#000000',
      activeClueBackground: '#d6e9ff',
      activeClueText: '#000000'
    }
  },
  'dark-mode': {
    darkMode: true,
    gridSize: 100,
    fontSize: 100,
    colors: {
      pageBackground: '#1a1a1a',
      gridBackground: '#2d2d2d',
      gridCellBackground: '#3d3d3d',
      gridCellText: '#ffffff',
      gridLineColor: '#666666',
      cluesBackground: '#2d2d2d',
      cluesText: '#ffffff',
      activeClueBackground: '#4a5f7a',
      activeClueText: '#ffffff'
    }
  },
  custom: {
    darkMode: false,
    gridSize: 100,
    fontSize: 100,
    colors: {
      pageBackground: '#ffffff',
      gridBackground: '#ffffff',
      gridCellBackground: '#ffffff',
      gridCellText: '#000000',
      gridLineColor: '#000000',
      cluesBackground: '#ffffff',
      cluesText: '#000000',
      activeClueBackground: '#e6f3ff',
      activeClueText: '#000000'
    }
  }
};

// Storage key constant
export const CONFIG_STORAGE_KEY = 'crossworder:config';

