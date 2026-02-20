import { useState } from "react";
import { YamanoteLineMap } from "./components/YamanoteLineMap";
import { StationInfo } from "./components/StationInfo";
import {
  FilterPanel,
  FilterOptions,
} from "./components/FilterPanel";
import { Coffee } from "lucide-react";

export default function App() {
  const [selectedStations, setSelectedStations] = useState<
    string[]
  >([]);
  const [filters, setFilters] = useState<FilterOptions>({
    hasWifi: false,
    hasPower: false,
    maxPrice: null,
    sortBy: "distance",
  });

  const toggleStation = (stationId: string) => {
    setSelectedStations((prev) => {
      if (prev.includes(stationId)) {
        return prev.filter((id) => id !== stationId);
      } else {
        return [...prev, stationId];
      }
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50">
      {/* Header */}
      <header className="bg-green-600 text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <Coffee className="w-8 h-8" />
            <div>
              <h1>山手線カフェガイド</h1>
              <p className="text-green-100 text-sm">
                Yamanote Line Coffee Shop Guide
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Filter Panel */}
        <FilterPanel
          filters={filters}
          onFilterChange={setFilters}
        />

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Panel - Line Map */}
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <h2 className="mb-6 text-green-800">路線図</h2>
            <YamanoteLineMap
              selectedStations={selectedStations}
              onStationToggle={toggleStation}
            />
          </div>

          {/* Right Panel - Station Info */}
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <StationInfo
              stations={selectedStations}
              filters={filters}
            />
          </div>
        </div>
      </main>
    </div>
  );
}