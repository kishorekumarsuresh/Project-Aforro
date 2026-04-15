import {
  ComposableMap,
  Geographies,
  Geography,
} from 'react-simple-maps';
import './SalesMapping.css';

const GEO_URL = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';

const countryColors = {
  'United States of America': '#f59e0b',
  'Brazil': '#ef4444',
  'India': '#8b5cf6',
  'China': '#8b5cf6',
  'Australia': '#14b8a6',
  'Nigeria': '#14b8a6',
  'Argentina': '#ef4444',
};

export default function SalesMapping() {
  return (
    <div className="sales-mapping">
      <h2>Sales Mapping by Country</h2>
      <div className="map-container">
        <ComposableMap
          projection="geoMercator"
          projectionConfig={{ scale: 80, center: [0, 20] }}
          width={400}
          height={200}
          style={{ width: '100%', height: 'auto' }}
        >
          <Geographies geography={GEO_URL}>
            {({ geographies }) =>
              geographies.map((geo) => {
                const countryName = geo.properties.name;
                const color = countryColors[countryName];
                return (
                  <Geography
                    key={geo.rpiId}
                    geography={geo}
                    fill={color || '#e5e7eb'}
                    stroke="#fff"
                    strokeWidth={0.5}
                    style={{
                      default: { outline: 'none' },
                      hover: { fill: color ? color + 'cc' : '#d1d5db', outline: 'none' },
                      pressed: { outline: 'none' },
                    }}
                  />
                );
              })
            }
          </Geographies>
        </ComposableMap>
      </div>
    </div>
  );
}
