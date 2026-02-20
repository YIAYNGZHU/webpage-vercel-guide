import { yamanoteStations } from '../data/stations';

interface YamanoteLineMapProps {
  selectedStations: string[];
  onStationToggle: (station: string) => void;
}

export function YamanoteLineMap({ selectedStations, onStationToggle }: YamanoteLineMapProps) {
  const centerX = 300;
  const centerY = 300;
  const radius = 200;
  const totalStations = yamanoteStations.length;

  return (
    <div className="flex flex-col items-center">
      <svg 
        viewBox="0 0 600 600" 
        className="w-full max-w-2xl"
      >
        {/* Circle Track */}
        <circle
          cx={centerX}
          cy={centerY}
          r={radius}
          fill="none"
          stroke="#15803d"
          strokeWidth="8"
        />

        {/* Stations */}
        {yamanoteStations.map((station, index) => {
          const angle = (index / totalStations) * 2 * Math.PI - Math.PI / 2;
          const x = centerX + radius * Math.cos(angle);
          const y = centerY + radius * Math.sin(angle);
          
          const isSelected = selectedStations.includes(station.id);
          
          // Text position (slightly outside the circle)
          const textRadius = radius + 35;
          const textX = centerX + textRadius * Math.cos(angle);
          const textY = centerY + textRadius * Math.sin(angle);
          
          return (
            <g key={station.id}>
              {/* Selection highlight ring */}
              {isSelected && (
                <circle
                  cx={x}
                  cy={y}
                  r={12}
                  fill="none"
                  stroke="#15803d"
                  strokeWidth="2"
                  opacity="0.3"
                />
              )}
              
              {/* Station Point */}
              <circle
                cx={x}
                cy={y}
                r={isSelected ? 10 : 6}
                fill={isSelected ? '#15803d' : 'white'}
                stroke="#15803d"
                strokeWidth="3"
                className="cursor-pointer transition-all hover:r-[10]"
                onClick={() => onStationToggle(station.id)}
              />
              
              {/* Station Name */}
              <text
                x={textX}
                y={textY}
                textAnchor="middle"
                dominantBaseline="middle"
                className="text-xs cursor-pointer select-none"
                fill={isSelected ? '#15803d' : '#374151'}
                fontWeight={isSelected ? 'bold' : 'normal'}
                onClick={() => onStationToggle(station.id)}
              >
                {station.nameJa}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Station List */}
      <div className="mt-6 w-full">
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm text-gray-600">
            {selectedStations.length > 0 ? `${selectedStations.length}駅選択中` : '駅を選択してください（複数選択可）'}
          </p>
          {selectedStations.length > 0 && (
            <button
              onClick={() => selectedStations.forEach(id => onStationToggle(id))}
              className="text-sm text-green-600 hover:text-green-700"
            >
              すべて解除
            </button>
          )}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-48 overflow-y-auto">
          {yamanoteStations.map((station) => {
            const isSelected = selectedStations.includes(station.id);
            return (
              <button
                key={station.id}
                onClick={() => onStationToggle(station.id)}
                className={`px-3 py-2 rounded-lg text-sm transition-colors relative ${
                  isSelected
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-green-100'
                }`}
              >
                {station.nameJa}
                {isSelected && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-white rounded-full"></span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}