import { useEffect, useState } from 'react';
import { useStorage } from '@plasmohq/storage/hook';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import type { Config, PresetType } from '@/types/config';
import { DEFAULT_CONFIG, PRESET_CONFIGS, CONFIG_STORAGE_KEY } from '@/types/config';
import { getColorPalette } from '@/constants/colors';

export function ConfigForm() {
  // Use Plasmo's storage hook for reactive updates
  const [config, setConfig] = useStorage<Config>(
    CONFIG_STORAGE_KEY,
    DEFAULT_CONFIG
  );

  // Local state for immediate UI updates
  const [localConfig, setLocalConfig] = useState<Config>(
    config || DEFAULT_CONFIG
  );

  // Sync local state with storage
  useEffect(() => {
    if (config) {
      setLocalConfig(config);
    }
  }, [config]);

  // Handle preset change
  const handlePresetChange = (preset: PresetType) => {
    if (preset === 'custom') {
      // Just change the preset, keep current values
      const updated = { ...localConfig, preset };
      setLocalConfig(updated);
      setConfig(updated);
    } else {
      // Apply preset configuration
      const presetConfig = PRESET_CONFIGS[preset];
      const updated = { ...presetConfig, preset };
      setLocalConfig(updated);
      setConfig(updated);
    }
  };

  // Handle individual field changes (switches to custom mode)
  const handleFieldChange = (field: keyof Config, value: any) => {
    const updated = {
      ...localConfig,
      [field]: value,
      preset: 'custom' as PresetType
    };
    setLocalConfig(updated);
    setConfig(updated);
  };

  // Handle color changes
  const handleColorChange = (
    colorField: keyof Config['colors'],
    value: string
  ) => {
    const updated = {
      ...localConfig,
      colors: {
        ...localConfig.colors,
        [colorField]: value
      },
      preset: 'custom' as PresetType
    };
    setLocalConfig(updated);
    setConfig(updated);
  };

  const colorPalette = getColorPalette(localConfig.darkMode);

  return (
    <div className="w-full space-y-4">
      {/* Preset Selector */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Preset</CardTitle>
          <CardDescription>
            Choose a preset or customize your own settings
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Select
            value={localConfig.preset}
            onValueChange={(value) => handlePresetChange(value as PresetType)}>
            <SelectTrigger>
              <SelectValue placeholder="Select a preset" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="default">Default</SelectItem>
              <SelectItem value="high-contrast">High Contrast</SelectItem>
              <SelectItem value="large-text">Large Text</SelectItem>
              <SelectItem value="dark-mode">Dark Mode</SelectItem>
              <SelectItem value="custom">Custom</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Dark Mode Toggle */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="dark-mode" className="text-base">
                Dark Mode
              </Label>
              <div className="text-sm text-muted-foreground">
                Enable dark color scheme
              </div>
            </div>
            <Switch
              id="dark-mode"
              checked={localConfig.darkMode}
              onCheckedChange={(checked) =>
                handleFieldChange('darkMode', checked)
              }
            />
          </div>
        </CardContent>
      </Card>

      {/* Grid Size Slider */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Grid Size</CardTitle>
          <CardDescription>
            {localConfig.gridSize}% of original size
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Slider
            value={[localConfig.gridSize]}
            onValueChange={([value]) => handleFieldChange('gridSize', value)}
            min={50}
            max={200}
            step={10}
            className="w-full"
          />
        </CardContent>
      </Card>

      {/* Font Size Slider */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Font Size</CardTitle>
          <CardDescription>
            {localConfig.fontSize}% of original size
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Slider
            value={[localConfig.fontSize]}
            onValueChange={([value]) => handleFieldChange('fontSize', value)}
            min={80}
            max={200}
            step={10}
            className="w-full"
          />
        </CardContent>
      </Card>

      {/* Color Customization */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Colors</CardTitle>
          <CardDescription>Customize color scheme</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Page Background */}
          <div className="space-y-2">
            <Label htmlFor="page-bg" className="text-sm font-medium">
              Page Background
            </Label>
            <Select
              value={localConfig.colors.pageBackground}
              onValueChange={(value) =>
                handleColorChange('pageBackground', value)
              }>
              <SelectTrigger id="page-bg">
                <div className="flex items-center gap-2">
                  <div
                    className="w-4 h-4 rounded border"
                    style={{
                      backgroundColor: localConfig.colors.pageBackground
                    }}
                  />
                  <SelectValue />
                </div>
              </SelectTrigger>
              <SelectContent>
                {colorPalette.backgrounds.map((color) => (
                  <SelectItem key={color.value} value={color.value}>
                    <div className="flex items-center gap-2">
                      <div
                        className="w-4 h-4 rounded border"
                        style={{ backgroundColor: color.value }}
                      />
                      <span>{color.name}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Grid Cell Background */}
          <div className="space-y-2">
            <Label htmlFor="cell-bg" className="text-sm font-medium">
              Grid Cell Background
            </Label>
            <Select
              value={localConfig.colors.gridCellBackground}
              onValueChange={(value) =>
                handleColorChange('gridCellBackground', value)
              }>
              <SelectTrigger id="cell-bg">
                <div className="flex items-center gap-2">
                  <div
                    className="w-4 h-4 rounded border"
                    style={{
                      backgroundColor: localConfig.colors.gridCellBackground
                    }}
                  />
                  <SelectValue />
                </div>
              </SelectTrigger>
              <SelectContent>
                {colorPalette.backgrounds.map((color) => (
                  <SelectItem key={color.value} value={color.value}>
                    <div className="flex items-center gap-2">
                      <div
                        className="w-4 h-4 rounded border"
                        style={{ backgroundColor: color.value }}
                      />
                      <span>{color.name}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Grid Cell Text */}
          <div className="space-y-2">
            <Label htmlFor="cell-text" className="text-sm font-medium">
              Grid Cell Text
            </Label>
            <Select
              value={localConfig.colors.gridCellText}
              onValueChange={(value) =>
                handleColorChange('gridCellText', value)
              }>
              <SelectTrigger id="cell-text">
                <div className="flex items-center gap-2">
                  <div
                    className="w-4 h-4 rounded border"
                    style={{
                      backgroundColor: localConfig.colors.gridCellText
                    }}
                  />
                  <SelectValue />
                </div>
              </SelectTrigger>
              <SelectContent>
                {colorPalette.texts.map((color) => (
                  <SelectItem key={color.value} value={color.value}>
                    <div className="flex items-center gap-2">
                      <div
                        className="w-4 h-4 rounded border"
                        style={{ backgroundColor: color.value }}
                      />
                      <span>{color.name}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Active Clue Background */}
          <div className="space-y-2">
            <Label htmlFor="active-clue-bg" className="text-sm font-medium">
              Active Clue Background
            </Label>
            <Select
              value={localConfig.colors.activeClueBackground}
              onValueChange={(value) =>
                handleColorChange('activeClueBackground', value)
              }>
              <SelectTrigger id="active-clue-bg">
                <div className="flex items-center gap-2">
                  <div
                    className="w-4 h-4 rounded border"
                    style={{
                      backgroundColor: localConfig.colors.activeClueBackground
                    }}
                  />
                  <SelectValue />
                </div>
              </SelectTrigger>
              <SelectContent>
                {colorPalette.highlights.map((color) => (
                  <SelectItem key={color.value} value={color.value}>
                    <div className="flex items-center gap-2">
                      <div
                        className="w-4 h-4 rounded border"
                        style={{ backgroundColor: color.value }}
                      />
                      <span>{color.name}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

