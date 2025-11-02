/**
 * Predefined accessible color palette options for custom configuration
 * All colors meet WCAG AA contrast requirements
 */

export interface ColorOption {
  name: string;
  value: string;
  contrastWith?: 'light' | 'dark'; // Indicates which text color works best
}

// Background color options (light shades)
export const BACKGROUND_COLORS: ColorOption[] = [
  { name: 'White', value: '#ffffff', contrastWith: 'dark' },
  { name: 'Off White', value: '#f5f5f5', contrastWith: 'dark' },
  { name: 'Light Gray', value: '#e0e0e0', contrastWith: 'dark' },
  { name: 'Cream', value: '#fffef0', contrastWith: 'dark' },
  { name: 'Light Blue', value: '#e6f3ff', contrastWith: 'dark' },
  { name: 'Light Yellow', value: '#ffff99', contrastWith: 'dark' },
  { name: 'Light Green', value: '#e8f5e9', contrastWith: 'dark' },
  { name: 'Soft Beige', value: '#f5f5dc', contrastWith: 'dark' }
];

// Background color options (dark shades)
export const DARK_BACKGROUND_COLORS: ColorOption[] = [
  { name: 'Black', value: '#000000', contrastWith: 'light' },
  { name: 'Dark Gray', value: '#1a1a1a', contrastWith: 'light' },
  { name: 'Charcoal', value: '#2d2d2d', contrastWith: 'light' },
  { name: 'Dark Slate', value: '#2e3440', contrastWith: 'light' },
  { name: 'Dark Blue', value: '#1a2332', contrastWith: 'light' },
  { name: 'Dark Brown', value: '#2b1f1a', contrastWith: 'light' }
];

// Text color options (dark shades)
export const TEXT_COLORS: ColorOption[] = [
  { name: 'Black', value: '#000000' },
  { name: 'Dark Gray', value: '#333333' },
  { name: 'Charcoal', value: '#2d2d2d' },
  { name: 'Dark Blue', value: '#003366' },
  { name: 'Dark Brown', value: '#4d3319' }
];

// Text color options (light shades)
export const LIGHT_TEXT_COLORS: ColorOption[] = [
  { name: 'White', value: '#ffffff' },
  { name: 'Off White', value: '#f5f5f5' },
  { name: 'Light Gray', value: '#e0e0e0' },
  { name: 'Cream', value: '#fffef0' }
];

// Highlight/Active element colors
export const HIGHLIGHT_COLORS: ColorOption[] = [
  { name: 'Light Blue', value: '#e6f3ff', contrastWith: 'dark' },
  { name: 'Light Yellow', value: '#ffff99', contrastWith: 'dark' },
  { name: 'Light Green', value: '#e8f5e9', contrastWith: 'dark' },
  { name: 'Light Pink', value: '#ffe6f0', contrastWith: 'dark' },
  { name: 'Light Purple', value: '#f3e6ff', contrastWith: 'dark' },
  { name: 'Yellow', value: '#ffff00', contrastWith: 'dark' },
  { name: 'Cyan', value: '#ccffff', contrastWith: 'dark' }
];

// Dark highlight colors (for dark mode)
export const DARK_HIGHLIGHT_COLORS: ColorOption[] = [
  { name: 'Blue Gray', value: '#4a5f7a', contrastWith: 'light' },
  { name: 'Teal', value: '#00695c', contrastWith: 'light' },
  { name: 'Purple', value: '#6a1b9a', contrastWith: 'light' },
  { name: 'Deep Blue', value: '#1565c0', contrastWith: 'light' },
  { name: 'Dark Green', value: '#2e7d32', contrastWith: 'light' }
];

// Grid line color options
export const LINE_COLORS: ColorOption[] = [
  { name: 'Black', value: '#000000' },
  { name: 'Dark Gray', value: '#666666' },
  { name: 'Medium Gray', value: '#999999' },
  { name: 'Light Gray', value: '#cccccc' },
  { name: 'Blue', value: '#0066cc' }
];

/**
 * Get color palette based on dark mode setting
 */
export function getColorPalette(isDarkMode: boolean) {
  return {
    backgrounds: isDarkMode ? DARK_BACKGROUND_COLORS : BACKGROUND_COLORS,
    texts: isDarkMode ? LIGHT_TEXT_COLORS : TEXT_COLORS,
    highlights: isDarkMode ? DARK_HIGHLIGHT_COLORS : HIGHLIGHT_COLORS,
    lines: LINE_COLORS
  };
}

