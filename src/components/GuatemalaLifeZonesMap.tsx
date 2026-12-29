import React, { useMemo, useState } from 'react';
import { CloudRain, Compass, Mountain, Sprout, Thermometer } from 'lucide-react';

export interface LifeZoneRegion {
  id: string;
  name: string;
  holdridge: string;
  departments: string;
  altitudeMin: number;
  altitudeMax: number;
  rainfallMm: string;
  tempC: string;
  soils: string;
  crops: string[];
  practices: string[];
  riskAlert: string;
  color: string;
  pinX: number;
  pinY: number;
  polygon: string;
}

const GUATEMALA_ZONES: LifeZoneRegion[] = [
  {
    id: 'peten',
    name: 'Petén y Tierras Bajas del Norte',
    holdridge: 'Bosque Húmedo Tropical (bh-T)',
    departments: 'Petén',
    altitudeMin: 50,
    altitudeMax: 400,
    rainfallMm: '1,600 – 2,200 mm/año',
    tempC: '25 – 28 °C',
    soils: 'Calizos (Rendzinas y Vertisoles), pH 6.5–7.8',
    crops: ['Maíz de bajío', 'Frijol negro', 'Palma de aceite', 'Pimienta gorda', 'Sistemas silvopastoriles'],
    practices: [
      'Rotación con leguminosas de cobertura (Mucuna pruriens) para proteger el suelo.',
      'Drenaje superficial en bajos inundables durante época lluviosa.',
      'Manejo sin quema agrícola para conservar materia orgánica y humedad.'
    ],
    riskAlert: 'Exceso hídrico en bajos y compactación en ganadería extensiva.',
    color: '#2e7d52',
    pinX: 165,
    pinY: 74,
    polygon: '115,22 222,22 228,118 110,126 104,68'
  },
  {
    id: 'verapaces',
    name: 'Verapaces y Franja Transversal',
    holdridge: 'Bosque Muy Húmedo Subtropical (bmh-S(c))',
    departments: 'Alta Verapaz, Baja Verapaz, Izabal',
    altitudeMin: 300,
    altitudeMax: 1400,
    rainfallMm: '2,200 – 3,800 mm/año',
    tempC: '19 – 24 °C',
    soils: 'Franco-arcillosos ácidos (Ultisoles e Inceptisoles), pH 4.8–5.8',
    crops: ['Cardamomo', 'Café de altura media', 'Cacao fino', 'Pimienta', 'Hule natural'],
    practices: [
      'Sombra regulada con Inga spp. (cuje/chalum) entre 30% y 45% de cobertura.',
      'Encalado agrícola (CaCO₃ / dolomita) según saturación de aluminio.',
      'Zanjas de infiltración y barreras vivas en laderas de alta pendiente.'
    ],
    riskAlert: 'Alta humedad relativa favorece enfermedades fungosas (Phytophthora, roya).',
    color: '#1b5e43',
    pinX: 192,
    pinY: 165,
    polygon: '122,126 228,118 272,158 232,192 128,186'
  },
  {
    id: 'altiplano',
    name: 'Altiplano Occidental',
    holdridge: 'Bosque Húmedo Montano Bajo (bh-MB)',
    departments: 'Quetzaltenango, Huehuetenango, Totonicapán, San Marcos, Chimaltenango, Sololá',
    altitudeMin: 1500,
    altitudeMax: 2800,
    rainfallMm: '1,000 – 1,800 mm/año',
    tempC: '11 – 17 °C',
    soils: 'Volcánicos de altura (Andisoles), ricos en M.O., fijación de fósforo',
    crops: ['Papa', 'Brócoli', 'Arveja china', 'Ejote francés', 'Maíz criollo', 'Aguacate Hass'],
    practices: [
      'Trazo de curvas a nivel y terrazas de banco para frenar erosión hídrica.',
      'Riego por goteo y fertirrigación en época seca (noviembre–abril).',
      'Manejo preventivo de heladas (riego nocturno, cortinas rompevientos).'
    ],
    riskAlert: 'Riesgo de heladas entre noviembre y febrero arriba de 2,100 m s. n. m.',
    color: '#3a6b7c',
    pinX: 88,
    pinY: 185,
    polygon: '54,132 122,126 128,186 118,236 48,224'
  },
  {
    id: 'bocacosta',
    name: 'Boca Costa y Cadena Volcánica',
    holdridge: 'Bosque Muy Húmedo Subtropical Cálido (bmh-S(c))',
    departments: 'Sacatepéquez, Escuintla norte, Suchitepéquez norte, Santa Rosa norte',
    altitudeMin: 600,
    altitudeMax: 1600,
    rainfallMm: '2,000 – 3,500 mm/año',
    tempC: '18 – 23 °C',
    soils: 'Ceniza volcánica profunda (Andisoles), excelente drenaje interno',
    crops: ['Café de especialidad', 'Aguacate', 'Macadamia', 'Flores y follajes ornamentales'],
    practices: [
      'Análisis foliar anual y fraccionamiento de N-K antes de floración y llenado.',
      'Control integrado de broca (Hypothenemus hampei) con trampas y Beauveria bassiana.',
      'Cobertura vegetal noble entre calles para proteger el suelo volcánico.'
    ],
    riskAlert: 'Lluvias intensas en septiembre–octubre exigen manejo de deslaves y drenajes.',
    color: '#5b7a3d',
    pinX: 112,
    pinY: 252,
    polygon: '48,224 118,236 168,256 155,274 52,258'
  },
  {
    id: 'oriente',
    name: 'Corredor Seco y Oriente',
    holdridge: 'Monte Espinoso / Bosque Seco Subtropical (me-S / bs-S)',
    departments: 'Zacapa, Chiquimula, El Progreso, Jalapa, Jutiapa',
    altitudeMin: 200,
    altitudeMax: 900,
    rainfallMm: '450 – 900 mm/año',
    tempC: '24 – 31 °C',
    soils: 'Franco-arenosos a arcillosos pedregosos, baja M.O., riesgo de salinidad',
    crops: ['Melón', 'Sandía', 'Tomate industrial', 'Chile jalapeño', 'Sorgo', 'Frijol tolerante a sequía'],
    practices: [
      'Riego por goteo obligatorio con acolchado plástico (mulching) para reducir evaporación.',
      'Reservorios de cosecha de agua de lluvia y monitoreo de CE en agua de pozo.',
      'Variedades precoces y barreras vivas para mitigar canícula prolongada.'
    ],
    riskAlert: 'Déficit hídrico severo y alta incidencia de mosca blanca (Bemisia tabaci).',
    color: '#b86828',
    pinX: 215,
    pinY: 222,
    polygon: '168,192 248,192 242,272 172,268 158,232'
  },
  {
    id: 'costasur',
    name: 'Planicie Costera del Pacífico (Costa Sur)',
    holdridge: 'Bosque Seco / Húmedo Tropical (bs-T / bh-T)',
    departments: 'Escuintla, Retalhuleu, Suchitepéquez sur, San Marcos costa',
    altitudeMin: 0,
    altitudeMax: 350,
    rainfallMm: '1,400 – 2,400 mm/año',
    tempC: '26 – 30 °C',
    soils: 'Aluviales profundos (Mollisoles e Inceptisoles), alta fertilidad natural',
    crops: ['Caña de azúcar', 'Banano de exportación', 'Palma de aceite', 'Mango', 'Maíz tecnificado'],
    practices: [
      'Red de drenaje profundo (>1.2 m) en plantaciones de banano y palma.',
      'Riego suplementario por gravedad o pivote durante la zafra seca.',
      'Muestreo semanal de Sigatoka negra y control biológico de salivazo en caña.'
    ],
    riskAlert: 'Altas temperaturas y vientos en transición seca–lluviosa.',
    color: '#8e7724',
    pinX: 105,
    pinY: 294,
    polygon: '38,258 155,274 185,310 62,306'
  }
];

export const GuatemalaLifeZonesMap: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('altiplano');
  const [altitudeFilter, setAltitudeFilter] = useState<number | null>(null);
  const [cropSearch, setCropSearch] = useState('');

  const matchingIds = useMemo(() => {
    const q = cropSearch.trim().toLowerCase();
    return new Set(
      GUATEMALA_ZONES.filter((z) => {
        const altOk = altitudeFilter === null || (altitudeFilter >= z.altitudeMin && altitudeFilter <= z.altitudeMax);
        const cropOk = !q || z.crops.some((c) => c.toLowerCase().includes(q)) || z.name.toLowerCase().includes(q);
        return altOk && cropOk;
      }).map((z) => z.id)
    );
  }, [altitudeFilter, cropSearch]);

  const activeZone = GUATEMALA_ZONES.find((z) => z.id === selectedId) || GUATEMALA_ZONES[0];

  return (
    <div className="gt-zones-wrap">
      <div className="surface-card gt-zones-filter-bar">
        <div className="gt-filter-item">
          <label htmlFor="gt-crop-search">Buscar cultivo o región (ej. Café, Papa, Melón, Caña)</label>
          <input
            id="gt-crop-search"
            type="text"
            className="field-input"
            placeholder="Escribe un cultivo..."
            value={cropSearch}
            onChange={(e) => setCropSearch(e.target.value)}
          />
        </div>
        <div className="gt-filter-item">
          <label htmlFor="gt-alt-slider">
            Filtrar por altitud de tu finca:{' '}
            <strong>{altitudeFilter === null ? 'Todas las altitudes' : `${altitudeFilter} m s. n. m.`}</strong>
          </label>
          <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
            <input
              id="gt-alt-slider"
              type="range"
              min="0"
              max="2800"
              step="100"
              value={altitudeFilter ?? 1500}
              onChange={(e) => setAltitudeFilter(Number(e.target.value))}
              style={{ flex: 1, accentColor: '#1f6b45' }}
            />
            {altitudeFilter !== null && (
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setAltitudeFilter(null)}>
                Ver todas
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="gt-zones-grid">
        <div className="surface-card gt-map-card">
          <h3>
            <Compass size={17} style={{ verticalAlign: '-3px', marginRight: 6 }} />
            Mapa Agronómico de Guatemala (Haz clic en una región)
          </h3>
          <svg viewBox="0 0 300 330" className="gt-map-svg" role="img" aria-label="Mapa interactivo de zonas de vida de Guatemala">
            <rect x="0" y="0" width="300" height="330" rx="14" fill="#eef4ef" />
            {GUATEMALA_ZONES.map((z) => {
              const isSelected = z.id === activeZone.id;
              const isMatched = matchingIds.has(z.id);
              return (
                <g
                  key={z.id}
                  onClick={() => setSelectedId(z.id)}
                  style={{ cursor: 'pointer', opacity: isMatched ? 1 : 0.32 }}
                  role="button"
                  tabIndex={0}
                  aria-label={z.name}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedId(z.id);
                    }
                  }}
                >
                  <polygon
                    points={z.polygon}
                    fill={z.color}
                    fillOpacity={isSelected ? 0.92 : 0.65}
                    stroke={isSelected ? '#f3df9e' : '#ffffff'}
                    strokeWidth={isSelected ? 3 : 1.5}
                  />
                  <circle cx={z.pinX} cy={z.pinY} r={isSelected ? 7 : 5} fill="#ffffff" stroke="#173526" strokeWidth="2" />
                </g>
              );
            })}
          </svg>
          <div className="gt-zone-pills">
            {GUATEMALA_ZONES.map((z) => (
              <button
                key={z.id}
                type="button"
                className={`sim-pill ${z.id === activeZone.id ? 'is-active' : ''}`}
                style={{ opacity: matchingIds.has(z.id) ? 1 : 0.45 }}
                onClick={() => setSelectedId(z.id)}
              >
                {z.name.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        <div className="surface-card gt-detail-card">
          <span className="gt-zone-kicker">{activeZone.holdridge}</span>
          <h3>{activeZone.name}</h3>
          <p className="gt-zone-depts">Departamentos: {activeZone.departments}</p>

          <div className="sim-kpi-box" style={{ marginTop: '0.75rem' }}>
            <div>
              <small><Mountain size={12} /> Altitud</small>
              <strong>{activeZone.altitudeMin} – {activeZone.altitudeMax} m s. n. m.</strong>
            </div>
            <div>
              <small><CloudRain size={12} /> Precipitación</small>
              <strong>{activeZone.rainfallMm}</strong>
            </div>
            <div>
              <small><Thermometer size={12} /> Temperatura media</small>
              <strong>{activeZone.tempC}</strong>
            </div>
          </div>

          <div className="gt-zone-section">
            <strong>Suelos predominantes</strong>
            <p>{activeZone.soils}</p>
          </div>

          <div className="gt-zone-section">
            <strong><Sprout size={14} style={{ verticalAlign: '-2px', marginRight: 4 }} />Cultivos principales</strong>
            <div className="gt-crop-tags">
              {activeZone.crops.map((c) => (
                <span key={c} className="gt-crop-tag">{c}</span>
              ))}
            </div>
          </div>

          <div className="gt-zone-section">
            <strong>Prácticas agronómicas recomendadas</strong>
            <ul>
              {activeZone.practices.map((pr, idx) => (
                <li key={idx}>{pr}</li>
              ))}
            </ul>
          </div>

          <div className="sim-decision-banner is-alert">
            <strong>Alerta climática / fitosanitaria:</strong> {activeZone.riskAlert}
          </div>
        </div>
      </div>
    </div>
  );
};
