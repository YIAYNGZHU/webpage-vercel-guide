import { Wifi, Zap, DollarSign, SlidersHorizontal } from 'lucide-react';
import { Checkbox } from './ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Button } from './ui/button';

export interface FilterOptions {
  hasWifi: boolean;
  hasPower: boolean;
  maxPrice: number | null;
  sortBy: 'distance' | 'price' | 'hours' | 'rating';
}

interface FilterPanelProps {
  filters: FilterOptions;
  onFilterChange: (filters: FilterOptions) => void;
}

export function FilterPanel({ filters, onFilterChange }: FilterPanelProps) {
  const updateFilter = (key: keyof FilterOptions, value: any) => {
    onFilterChange({
      ...filters,
      [key]: value,
    });
  };

  const resetFilters = () => {
    onFilterChange({
      hasWifi: false,
      hasPower: false,
      maxPrice: null,
      sortBy: 'distance',
    });
  };

  const hasActiveFilters = filters.hasWifi || filters.hasPower || filters.maxPrice !== null;

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-5 h-5 text-green-600" />
          <h2 className="text-green-800">検索条件</h2>
        </div>
        {hasActiveFilters && (
          <Button 
            variant="outline" 
            size="sm"
            onClick={resetFilters}
          >
            リセット
          </Button>
        )}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* WiFi Filter */}
        <div className="flex items-center gap-2 p-3 rounded-lg border border-gray-200 hover:border-green-300 transition-colors">
          <Checkbox 
            id="main-wifi-filter" 
            checked={filters.hasWifi} 
            onCheckedChange={(checked) => updateFilter('hasWifi', checked as boolean)}
          />
          <label htmlFor="main-wifi-filter" className="text-sm text-gray-700 cursor-pointer flex items-center gap-2">
            <Wifi className="w-4 h-4 text-blue-600" />
            Wi-Fiあり
          </label>
        </div>

        {/* Power Filter */}
        <div className="flex items-center gap-2 p-3 rounded-lg border border-gray-200 hover:border-green-300 transition-colors">
          <Checkbox 
            id="main-power-filter" 
            checked={filters.hasPower} 
            onCheckedChange={(checked) => updateFilter('hasPower', checked as boolean)}
          />
          <label htmlFor="main-power-filter" className="text-sm text-gray-700 cursor-pointer flex items-center gap-2">
            <Zap className="w-4 h-4 text-yellow-600" />
            電源あり
          </label>
        </div>

        {/* Price Filter */}
        <div className="p-3 rounded-lg border border-gray-200">
          <label className="text-sm text-gray-700 mb-2 flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-green-600" />
            最高価格
          </label>
          <Select 
            value={filters.maxPrice?.toString() || 'all'} 
            onValueChange={(value) => updateFilter('maxPrice', value === 'all' ? null : parseInt(value))}
          >
            <SelectTrigger className="w-full mt-1">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">制限なし</SelectItem>
              <SelectItem value="500">¥500以下</SelectItem>
              <SelectItem value="700">¥700以下</SelectItem>
              <SelectItem value="1000">¥1,000以下</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Sort Options */}
        <div className="p-3 rounded-lg border border-gray-200">
          <label className="text-sm text-gray-700 mb-2 block">
            並べ替え
          </label>
          <Select 
            value={filters.sortBy} 
            onValueChange={(value) => updateFilter('sortBy', value)}
          >
            <SelectTrigger className="w-full mt-1">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="distance">距離が近い順</SelectItem>
              <SelectItem value="price">最低消費が安い順</SelectItem>
              <SelectItem value="hours">開店時間が早い順</SelectItem>
              <SelectItem value="rating">評価が高い順</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {hasActiveFilters && (
        <div className="mt-4 p-3 bg-green-50 rounded-lg">
          <p className="text-sm text-green-800">
            フィルター設定中: 駅を選択すると条件に合うカフェのみ表示されます
          </p>
        </div>
      )}
    </div>
  );
}