import { useMemo } from 'react';
import { yamanoteStations } from '../data/stations';
import { coffeeShops, CoffeeShop } from '../data/coffeeShops';
import { MapPin, Clock, Wifi, Zap, ExternalLink, Coffee } from 'lucide-react';
import { Badge } from './ui/badge';
import { FilterOptions } from './FilterPanel';

interface StationInfoProps {
  stations: string[];
  filters: FilterOptions;
}

export function StationInfo({ stations, filters }: StationInfoProps) {
  const renderStarRating = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    
    return (
      <div className="flex items-center gap-1">
        <span className="text-yellow-500">
          {'★'.repeat(fullStars)}
          {hasHalfStar && '☆'}
          {'☆'.repeat(emptyStars)}
        </span>
        <span className="text-sm text-gray-700">{rating.toFixed(1)}</span>
      </div>
    );
  };

  const filteredAndSortedShops = useMemo(() => {
    if (stations.length === 0) return [];

    let shops = coffeeShops.filter(shop => stations.includes(shop.stationId));

    if (filters.hasWifi) {
      shops = shops.filter(shop => shop.hasWifi);
    }
    if (filters.hasPower) {
      shops = shops.filter(shop => shop.hasPower);
    }
    if (filters.maxPrice !== null) {
      shops = shops.filter(shop => shop.minPrice <= filters.maxPrice!);
    }

    shops.sort((a, b) => {
      switch (filters.sortBy) {
        case 'distance':
          return a.walkTime - b.walkTime;
        case 'price':
          return a.minPrice - b.minPrice;
        case 'hours':
          return a.openTimeSort - b.openTimeSort;
        case 'rating':
          return b.rating - a.rating;
        default:
          return 0;
      }
    });

    return shops;
  }, [stations, filters]);

  const groupedShops = useMemo(() => {
    if (stations.length <= 1) return null;

    const groups: { [key: string]: CoffeeShop[] } = {};
    
    filteredAndSortedShops.forEach(shop => {
      if (!groups[shop.stationId]) {
        groups[shop.stationId] = [];
      }
      groups[shop.stationId].push(shop);
    });

    return groups;
  }, [filteredAndSortedShops, stations.length]);

  if (stations.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center py-12">
        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
          <MapPin className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="text-gray-500 mb-2">駅を選択してください</h3>
        <p className="text-gray-400 text-sm">複数の駅を選択できます</p>
      </div>
    );
  }

  const selectedStationsData = yamanoteStations.filter(s => stations.includes(s.id));

  const renderShopCard = (shop: CoffeeShop, isGrouped = false) => (
    <div 
      key={shop.id}
      className={`border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-shadow ${isGrouped ? 'ml-4' : ''}`}
    >
      {/* 店舗名 - B列 */}
      <h3 className="text-green-700 font-medium mb-2">{shop.name}</h3>

      {/* 評価 - H列 */}
      <div className="mb-3">{renderStarRating(shop.rating)}</div>

      <div className="space-y-2 text-sm">
        {/* 徒歩時間 - C列 */}
        <div className="flex items-center gap-2 text-gray-700">
          <MapPin className="w-4 h-4 text-green-600 flex-shrink-0" />
          <span>徒歩時間 {shop.walkTime}分</span>
        </div>

        {/* 営業時間 - I列 */}
        <div className="flex items-center gap-2 text-gray-700">
          <Clock className="w-4 h-4 text-blue-600 flex-shrink-0" />
          <span className="break-all">{shop.hours}</span>
        </div>

        {/* Wi-Fi有無 - E列, コンセント有無 - D列 */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <Wifi className={`w-4 h-4 ${shop.hasWifi ? 'text-green-600' : 'text-gray-300'}`} />
            <span className={shop.hasWifi ? 'text-gray-700' : 'text-gray-400'}>
              Wi-Fi {shop.hasWifi ? 'あり' : 'なし'}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Zap className={`w-4 h-4 ${shop.hasPower ? 'text-yellow-600' : 'text-gray-300'}`} />
            <span className={shop.hasPower ? 'text-gray-700' : 'text-gray-400'}>
              電源 {shop.hasPower ? 'あり' : 'なし'}
            </span>
          </div>
        </div>

        {/* 最低料金 - F列 */}
        <div className="pt-2 border-t border-gray-100">
          <p className="text-gray-700">
            最低消費: <span className="text-green-700">¥{shop.minPrice}〜</span>
          </p>
        </div>

        {/* 住所 - G列 */}
        <div className="pt-2">
          <p className="text-xs text-gray-500 mb-1">住所</p>
          <p className="text-gray-700 text-sm break-all">{shop.address}</p>
        </div>

        {/* ホームページ - J列 */}
        {shop.website && shop.website !== 'nan' && (
          <div className="pt-2">
            <a
              href={shop.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-green-600 hover:text-green-700 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              <span className="text-sm">店舗ホームページ</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );


  return (
    <div>
      {/* 選択中の駅 */}
      <div className="mb-4 pb-4 border-b border-gray-200">
        <h2 className="text-gray-600 text-sm mb-2">選択中の駅</h2>
        <div className="flex flex-wrap gap-2 mb-3">
          {selectedStationsData.map(station => (
            <Badge key={station.id} variant="default" className="bg-green-600">
              {station.nameJa}
            </Badge>
          ))}
        </div>
        {/* カフェ情報件数 */}
        <p className="text-green-600 text-lg">
          カフェ情報: {filteredAndSortedShops.length}件
        </p>
      </div>

      {/* カフェリスト */}
      <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
        {filteredAndSortedShops.length === 0 ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
              <Coffee className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-gray-500">条件に合うカフェが見つかりません</p>
            <p className="text-gray-400 text-sm mt-2">フィルター条件を変更してみてください</p>
          </div>
        ) : groupedShops ? (
          // 複数駅選択時：駅ごとにグループ表示
          stations.map(stationId => {
            const stationShops = groupedShops[stationId];
            if (!stationShops || stationShops.length === 0) return null;
            
            const stationData = yamanoteStations.find(s => s.id === stationId);
            
            return (
              <div key={stationId} className="space-y-3">
                {/* 駅名ヘッダー */}
                <div className="sticky top-0 bg-green-50 rounded-lg p-3 border-l-4 border-green-600 z-10">
                  <h3 className="text-green-800 flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    {stationData?.nameJa} <span className="text-sm text-gray-600">({stationShops.length}件)</span>
                  </h3>
                </div>
                {stationShops.map(shop => renderShopCard(shop, true))}
              </div>
            );
          })
        ) : (
          // 単一駅選択時
          filteredAndSortedShops.map(shop => renderShopCard(shop))
        )}
      </div>
    </div>
  );
}
