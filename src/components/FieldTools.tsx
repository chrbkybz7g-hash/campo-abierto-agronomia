import React, { useMemo, useState } from 'react';
import { BookmarkPlus, Compass, Droplets, Scale, Sprout, Trash2 } from 'lucide-react';
import type { User } from 'firebase/auth';
import type { Calculation } from '../types';
import { GuatemalaLifeZonesMap } from './GuatemalaLifeZonesMap';

interface FieldToolsProps {
  user: User | null;
  calculations: Calculation[];
  onSaveCalculation: (payload: {
    toolType: 'fertilization' | 'irrigation';
    label: string;
    summary: string;
    crop: string;
    areaHa: number;
  }) => Promise<void>;
  onDeleteCalculation: (id: string) => Promise<void>;
}

interface CropPreset {
  name: string;
  n: number;
  p: number;
  k: number;
  plantsPerHa: number;
}

const CROP_PRESETS: CropPreset[] = [
  { name: 'Café (producción)', n: 180, p: 45, k: 160, plantsPerHa: 4500 },
  { name: 'Maíz (grano)', n: 120, p: 50, k: 40, plantsPerHa: 62500 },
  { name: 'Tomate (campo abierto)', n: 180, p: 100, k: 220, plantsPerHa: 20000 },
  { name: 'Papa', n: 150, p: 120, k: 180, plantsPerHa: 33000 },
  { name: 'Frijol', n: 45, p: 60, k: 30, plantsPerHa: 160000 },
  { name: 'Cardamomo', n: 110, p: 60, k: 130, plantsPerHa: 1600 },
  { name: 'Personalizado', n: 100, p: 50, k: 80, plantsPerHa: 10000 }
];

const AREA_UNITS = [
  { id: 'mz', label: 'Manzanas (0.70 ha)', toHa: 0.7 },
  { id: 'ha', label: 'Hectáreas (10,000 m²)', toHa: 1 },
  { id: 'cuerda25', label: 'Cuerdas 25×25 varas', toHa: 0.0437 },
  { id: 'cuerda40', label: 'Cuerdas 40×40 varas', toHa: 0.1118 }
];

const SOIL_TEXTURES = [
  { id: 'arenoso', label: 'Arenoso (75 mm/m)', awc: 75, depletion: 0.45 },
  { id: 'franco-arenoso', label: 'Franco-arenoso (115 mm/m)', awc: 115, depletion: 0.45 },
  { id: 'franco', label: 'Franco (150 mm/m)', awc: 150, depletion: 0.5 },
  { id: 'franco-arcilloso', label: 'Franco-arcilloso (175 mm/m)', awc: 175, depletion: 0.5 },
  { id: 'arcilloso', label: 'Arcilloso (190 mm/m)', awc: 190, depletion: 0.45 }
];

const IRRIGATION_SYSTEMS = [
  { id: 'goteo', label: 'Goteo (eficiencia 90%)', eff: 0.9 },
  { id: 'microaspersion', label: 'Microaspersión (85%)', eff: 0.85 },
  { id: 'aspersion', label: 'Aspersión (75%)', eff: 0.75 },
  { id: 'gravedad', label: 'Gravedad / surcos (55%)', eff: 0.55 }
];

const KG_PER_QUINTAL = 45.36;

export const FieldTools: React.FC<FieldToolsProps> = ({
  user,
  calculations,
  onSaveCalculation,
  onDeleteCalculation
}) => {
  const [subTool, setSubTool] = useState<'npk' | 'riego' | 'conversor' | 'zonas'>('npk');
  const [saving, setSaving] = useState(false);

  // NPK state
  const [cropName, setCropName] = useState(CROP_PRESETS[0].name);
  const [parcelLabel, setParcelLabel] = useState('Lote principal');
  const [areaValue, setAreaValue] = useState(1);
  const [areaUnit, setAreaUnit] = useState('mz');
  const [nRate, setNRate] = useState(CROP_PRESETS[0].n);
  const [pRate, setPRate] = useState(CROP_PRESETS[0].p);
  const [kRate, setKRate] = useState(CROP_PRESETS[0].k);
  const [plantsPerHa, setPlantsPerHa] = useState(CROP_PRESETS[0].plantsPerHa);

  // Irrigation state
  const [irrCrop, setIrrCrop] = useState('Tomate / Hortalizas');
  const [irrLabel, setIrrLabel] = useState('Sector riego 1');
  const [irrArea, setIrrArea] = useState(1);
  const [irrUnit, setIrrUnit] = useState('mz');
  const [soilId, setSoilId] = useState('franco');
  const [rootDepthCm, setRootDepthCm] = useState(35);
  const [etcDay, setEtcDay] = useState(4.5);
  const [systemId, setSystemId] = useState('goteo');

  // Converter state
  const [convArea, setConvArea] = useState(1);
  const [convFrom, setConvFrom] = useState('mz');
  const [dosePerHa, setDosePerHa] = useState(500);
  const [waterVolumeHa, setWaterVolumeHa] = useState(200);
  const [knapsackLiters, setKnapsackLiters] = useState(16);

  const handleCropChange = (name: string) => {
    setCropName(name);
    const preset = CROP_PRESETS.find((c) => c.name === name);
    if (preset) {
      setNRate(preset.n);
      setPRate(preset.p);
      setKRate(preset.k);
      setPlantsPerHa(preset.plantsPerHa);
    }
  };

  const npkCalc = useMemo(() => {
    const unit = AREA_UNITS.find((u) => u.id === areaUnit) || AREA_UNITS[0];
    const areaHa = Math.max(0.01, Number(areaValue) || 0) * unit.toHa;

    const totalN = Math.max(0, nRate) * areaHa;
    const totalP = Math.max(0, pRate) * areaHa;
    const totalK = Math.max(0, kRate) * areaHa;

    // DAP (18-46-0) covers P2O5 first, contributing 18% N; Urea (46-0-0) covers remaining N; KCl (0-0-60) covers K2O
    const dapKg = totalP > 0 ? (totalP * 100) / 46 : 0;
    const nFromDap = dapKg * 0.18;
    const remainingN = Math.max(0, totalN - nFromDap);
    const ureaKg = remainingN > 0 ? (remainingN * 100) / 46 : 0;
    const kclKg = totalK > 0 ? (totalK * 100) / 60 : 0;

    const totalProductKg = dapKg + ureaKg + kclKg;
    const totalPlants = Math.max(1, plantsPerHa * areaHa);
    const gramsPerPlant = (totalProductKg * 1000) / totalPlants;

    return {
      areaHa,
      dapKg,
      dapQq: dapKg / KG_PER_QUINTAL,
      ureaKg,
      ureaQq: ureaKg / KG_PER_QUINTAL,
      kclKg,
      kclQq: kclKg / KG_PER_QUINTAL,
      totalProductKg,
      totalQq: totalProductKg / KG_PER_QUINTAL,
      gramsPerPlant
    };
  }, [areaValue, areaUnit, nRate, pRate, kRate, plantsPerHa]);

  const irrCalc = useMemo(() => {
    const unit = AREA_UNITS.find((u) => u.id === irrUnit) || AREA_UNITS[0];
    const areaHa = Math.max(0.01, Number(irrArea) || 0) * unit.toHa;
    const soil = SOIL_TEXTURES.find((s) => s.id === soilId) || SOIL_TEXTURES[2];
    const sys = IRRIGATION_SYSTEMS.find((s) => s.id === systemId) || IRRIGATION_SYSTEMS[0];

    const rootM = Math.max(0.1, (Number(rootDepthCm) || 30) / 100);
    const etc = Math.max(0.5, Number(etcDay) || 4);

    const laminaNetaMm = soil.awc * rootM * soil.depletion;
    const laminaBrutaMm = laminaNetaMm / sys.eff;
    const frequencyDays = Math.max(1, laminaNetaMm / etc);
    const volumeM3 = laminaBrutaMm * 10 * areaHa;
    const litersTotal = volumeM3 * 1000;

    return {
      areaHa,
      laminaNetaMm,
      laminaBrutaMm,
      frequencyDays,
      volumeM3,
      litersTotal
    };
  }, [irrArea, irrUnit, soilId, rootDepthCm, etcDay, systemId]);

  const convCalc = useMemo(() => {
    const unit = AREA_UNITS.find((u) => u.id === convFrom) || AREA_UNITS[0];
    const ha = Math.max(0, Number(convArea) || 0) * unit.toHa;
    const pumpsPerHa = Math.max(0.1, (Number(waterVolumeHa) || 200) / Math.max(1, knapsackLiters));
    const mlPerPump = (Number(dosePerHa) || 0) / pumpsPerHa;

    return {
      ha,
      mz: ha / 0.7,
      cuerda25: ha / 0.0437,
      cuerda40: ha / 0.1118,
      tareas: ha / 0.04375,
      m2: ha * 10000,
      pumpsPerHa,
      mlPerPump
    };
  }, [convArea, convFrom, dosePerHa, waterVolumeHa, knapsackLiters]);

  const saveCurrentNpk = async () => {
    setSaving(true);
    try {
      const label = parcelLabel.trim() || `Fertilización ${cropName}`;
      const summary = `${npkCalc.totalQq.toFixed(1)} qq totales (${npkCalc.ureaQq.toFixed(1)} qq Urea, ${npkCalc.dapQq.toFixed(1)} qq DAP, ${npkCalc.kclQq.toFixed(1)} qq KCl) · ${npkCalc.gramsPerPlant.toFixed(0)} g/planta`;
      await onSaveCalculation({
        toolType: 'fertilization',
        label: label.slice(0, 120),
        summary: summary.slice(0, 500),
        crop: cropName.slice(0, 80),
        areaHa: Number(npkCalc.areaHa.toFixed(3))
      });
    } finally {
      setSaving(false);
    }
  };

  const saveCurrentIrrigation = async () => {
    setSaving(true);
    try {
      const label = irrLabel.trim() || `Riego ${irrCrop}`;
      const summary = `Lámina bruta ${irrCalc.laminaBrutaMm.toFixed(1)} mm (neta ${irrCalc.laminaNetaMm.toFixed(1)} mm) · cada ${irrCalc.frequencyDays.toFixed(1)} días · ${irrCalc.volumeM3.toFixed(0)} m³/evento`;
      await onSaveCalculation({
        toolType: 'irrigation',
        label: label.slice(0, 120),
        summary: summary.slice(0, 500),
        crop: irrCrop.slice(0, 80),
        areaHa: Number(irrCalc.areaHa.toFixed(3))
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <section aria-labelledby="tools-heading">
      <div className="section-head">
        <div>
          <h2 id="tools-heading">Aplicaciones de Campo</h2>
          <p className="section-desc">
            Calculadoras agronómicas adaptadas a unidades de Guatemala (manzanas, cuerdas y
            quintales). Puedes guardar tus cálculos en tu bitácora personal.
          </p>
        </div>
      </div>

      <div className="tool-tabs">
        <button
          id="tool-tab-npk"
          type="button"
          className={`filter-chip ${subTool === 'npk' ? 'active' : ''}`}
          onClick={() => setSubTool('npk')}
        >
          <Sprout size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} />
          Calculadora NPK
        </button>
        <button
          id="tool-tab-riego"
          type="button"
          className={`filter-chip ${subTool === 'riego' ? 'active' : ''}`}
          onClick={() => setSubTool('riego')}
        >
          <Droplets size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} />
          Lámina y Riego
        </button>
        <button
          id="tool-tab-conversor"
          type="button"
          className={`filter-chip ${subTool === 'conversor' ? 'active' : ''}`}
          onClick={() => setSubTool('conversor')}
        >
          <Scale size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} />
          Conversor GT y Bomba
        </button>
        <button
          id="tool-tab-zonas"
          type="button"
          className={`filter-chip ${subTool === 'zonas' ? 'active' : ''}`}
          onClick={() => setSubTool('zonas')}
        >
          <Compass size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} />
          Zonas de Vida GT
        </button>
      </div>

      {subTool === 'npk' && (
        <div className="tool-layout">
          <div className="surface-card">
            <h3>Dosis de Fertilización (NPK)</h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
              Calcula sacos/quintales de Urea (46-0-0), DAP (18-46-0) y Muriato de Potasio (0-0-60)
              a partir del requerimiento en kg/ha.
            </p>
            <div className="form-grid">
              <div className="field-group field-full">
                <label htmlFor="npk-crop">Cultivo de referencia</label>
                <select
                  id="npk-crop"
                  className="field-select"
                  value={cropName}
                  onChange={(e) => handleCropChange(e.target.value)}
                >
                  {CROP_PRESETS.map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field-group">
                <label htmlFor="npk-area">Área del lote</label>
                <input
                  id="npk-area"
                  type="number"
                  min={0.05}
                  step={0.1}
                  className="field-input"
                  value={areaValue}
                  onChange={(e) => setAreaValue(Number(e.target.value))}
                />
              </div>

              <div className="field-group">
                <label htmlFor="npk-unit">Unidad de superficie</label>
                <select
                  id="npk-unit"
                  className="field-select"
                  value={areaUnit}
                  onChange={(e) => setAreaUnit(e.target.value)}
                >
                  {AREA_UNITS.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field-group">
                <label htmlFor="npk-n">Nitrógeno N (kg/ha)</label>
                <input
                  id="npk-n"
                  type="number"
                  min={0}
                  className="field-input"
                  value={nRate}
                  onChange={(e) => setNRate(Number(e.target.value))}
                />
              </div>

              <div className="field-group">
                <label htmlFor="npk-p">Fósforo P₂O₅ (kg/ha)</label>
                <input
                  id="npk-p"
                  type="number"
                  min={0}
                  className="field-input"
                  value={pRate}
                  onChange={(e) => setPRate(Number(e.target.value))}
                />
              </div>

              <div className="field-group">
                <label htmlFor="npk-k">Potasio K₂O (kg/ha)</label>
                <input
                  id="npk-k"
                  type="number"
                  min={0}
                  className="field-input"
                  value={kRate}
                  onChange={(e) => setKRate(Number(e.target.value))}
                />
              </div>

              <div className="field-group">
                <label htmlFor="npk-density">Densidad (plantas/ha)</label>
                <input
                  id="npk-density"
                  type="number"
                  min={100}
                  step={100}
                  className="field-input"
                  value={plantsPerHa}
                  onChange={(e) => setPlantsPerHa(Number(e.target.value))}
                />
              </div>

              <div className="field-group field-full">
                <label htmlFor="npk-label">Nombre para tu bitácora (opcional)</label>
                <input
                  id="npk-label"
                  type="text"
                  maxLength={120}
                  className="field-input"
                  value={parcelLabel}
                  onChange={(e) => setParcelLabel(e.target.value)}
                  placeholder="Ej. Finca San José — Lote café alto"
                />
              </div>
            </div>
          </div>

          <div className="result-panel">
            <h3>Mezcla estimada ({npkCalc.areaHa.toFixed(2)} ha)</h3>
            <div className="kpi-grid">
              <div className="kpi-box">
                <span className="kpi-label">Urea (46-0-0)</span>
                <span className="kpi-value">{npkCalc.ureaQq.toFixed(1)} qq</span>
                <span className="kpi-label">{npkCalc.ureaKg.toFixed(1)} kg</span>
              </div>
              <div className="kpi-box">
                <span className="kpi-label">DAP (18-46-0)</span>
                <span className="kpi-value">{npkCalc.dapQq.toFixed(1)} qq</span>
                <span className="kpi-label">{npkCalc.dapKg.toFixed(1)} kg</span>
              </div>
              <div className="kpi-box">
                <span className="kpi-label">Muriato KCl (0-0-60)</span>
                <span className="kpi-value">{npkCalc.kclQq.toFixed(1)} qq</span>
                <span className="kpi-label">{npkCalc.kclKg.toFixed(1)} kg</span>
              </div>
              <div className="kpi-box">
                <span className="kpi-label">Total por planta</span>
                <span className="kpi-value">{npkCalc.gramsPerPlant.toFixed(1)} g</span>
                <span className="kpi-label">{npkCalc.totalQq.toFixed(1)} qq en total</span>
              </div>
            </div>
            <p className="result-note">
              El cálculo descuenta automáticamente el 18% de nitrógeno que ya aporta el DAP antes de
              estimar la Urea. Ajusta siempre con un análisis de suelo reciente.
            </p>
            <button
              id="save-npk-btn"
              type="button"
              className="btn btn-accent"
              style={{ width: '100%' }}
              disabled={saving}
              onClick={saveCurrentNpk}
            >
              <BookmarkPlus size={16} />
              {saving ? 'Guardando...' : 'Guardar cálculo en mi bitácora'}
            </button>
          </div>
        </div>
      )}

      {subTool === 'riego' && (
        <div className="tool-layout">
          <div className="surface-card">
            <h3>Lámina y Frecuencia de Riego</h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
              Determina cuánta agua aplicar por evento y cada cuántos días regar según tu suelo y
              sistema.
            </p>
            <div className="form-grid">
              <div className="field-group field-full">
                <label htmlFor="irr-crop">Cultivo</label>
                <input
                  id="irr-crop"
                  type="text"
                  maxLength={80}
                  className="field-input"
                  value={irrCrop}
                  onChange={(e) => setIrrCrop(e.target.value)}
                />
              </div>
              <div className="field-group">
                <label htmlFor="irr-area">Área bajo riego</label>
                <input
                  id="irr-area"
                  type="number"
                  min={0.05}
                  step={0.1}
                  className="field-input"
                  value={irrArea}
                  onChange={(e) => setIrrArea(Number(e.target.value))}
                />
              </div>
              <div className="field-group">
                <label htmlFor="irr-unit">Unidad</label>
                <select
                  id="irr-unit"
                  className="field-select"
                  value={irrUnit}
                  onChange={(e) => setIrrUnit(e.target.value)}
                >
                  {AREA_UNITS.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field-group field-full">
                <label htmlFor="irr-soil">Textura del suelo</label>
                <select
                  id="irr-soil"
                  className="field-select"
                  value={soilId}
                  onChange={(e) => setSoilId(e.target.value)}
                >
                  {SOIL_TEXTURES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field-group">
                <label htmlFor="irr-depth">Profundidad radicular (cm)</label>
                <input
                  id="irr-depth"
                  type="number"
                  min={10}
                  max={150}
                  className="field-input"
                  value={rootDepthCm}
                  onChange={(e) => setRootDepthCm(Number(e.target.value))}
                />
              </div>
              <div className="field-group">
                <label htmlFor="irr-etc">ETc del cultivo (mm/día)</label>
                <input
                  id="irr-etc"
                  type="number"
                  min={0.5}
                  max={15}
                  step={0.2}
                  className="field-input"
                  value={etcDay}
                  onChange={(e) => setEtcDay(Number(e.target.value))}
                />
              </div>
              <div className="field-group field-full">
                <label htmlFor="irr-sys">Sistema de riego</label>
                <select
                  id="irr-sys"
                  className="field-select"
                  value={systemId}
                  onChange={(e) => setSystemId(e.target.value)}
                >
                  {IRRIGATION_SYSTEMS.map((sys) => (
                    <option key={sys.id} value={sys.id}>
                      {sys.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field-group field-full">
                <label htmlFor="irr-label">Nombre para tu bitácora</label>
                <input
                  id="irr-label"
                  type="text"
                  maxLength={120}
                  className="field-input"
                  value={irrLabel}
                  onChange={(e) => setIrrLabel(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="result-panel">
            <h3>Programación sugerida ({irrCalc.areaHa.toFixed(2)} ha)</h3>
            <div className="kpi-grid">
              <div className="kpi-box">
                <span className="kpi-label">Lámina neta</span>
                <span className="kpi-value">{irrCalc.laminaNetaMm.toFixed(1)} mm</span>
              </div>
              <div className="kpi-box">
                <span className="kpi-label">Lámina bruta</span>
                <span className="kpi-value">{irrCalc.laminaBrutaMm.toFixed(1)} mm</span>
              </div>
              <div className="kpi-box">
                <span className="kpi-label">Frecuencia estimada</span>
                <span className="kpi-value">Cada {irrCalc.frequencyDays.toFixed(1)} días</span>
              </div>
              <div className="kpi-box">
                <span className="kpi-label">Volumen por riego</span>
                <span className="kpi-value">{irrCalc.volumeM3.toFixed(0)} m³</span>
                <span className="kpi-label">
                  {Math.round(irrCalc.litersTotal).toLocaleString('es-GT')} litros
                </span>
              </div>
            </div>
            <p className="result-note">
              Recuerda que 1 mm equivale a 1 litro/m² (10 m³/ha). Ajusta la frecuencia en época
              lluviosa restando la lluvia efectiva.
            </p>
            <button
              id="save-irr-btn"
              type="button"
              className="btn btn-accent"
              style={{ width: '100%' }}
              disabled={saving}
              onClick={saveCurrentIrrigation}
            >
              <BookmarkPlus size={16} />
              {saving ? 'Guardando...' : 'Guardar cálculo en mi bitácora'}
            </button>
          </div>
        </div>
      )}

      {subTool === 'conversor' && (
        <div className="tool-layout">
          <div className="surface-card">
            <h3>Conversor de Superficie (Guatemala)</h3>
            <div className="form-grid">
              <div className="field-group">
                <label htmlFor="conv-val">Cantidad</label>
                <input
                  id="conv-val"
                  type="number"
                  min={0}
                  step={0.5}
                  className="field-input"
                  value={convArea}
                  onChange={(e) => setConvArea(Number(e.target.value))}
                />
              </div>
              <div className="field-group">
                <label htmlFor="conv-unit">Unidad origen</label>
                <select
                  id="conv-unit"
                  className="field-select"
                  value={convFrom}
                  onChange={(e) => setConvFrom(e.target.value)}
                >
                  {AREA_UNITS.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="kpi-grid" style={{ marginTop: '1.1rem' }}>
              <div className="surface-card" style={{ padding: '0.8rem', boxShadow: 'none' }}>
                <span style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>Hectáreas</span>
                <strong style={{ display: 'block', fontSize: '1.15rem' }}>
                  {convCalc.ha.toFixed(3)} ha
                </strong>
              </div>
              <div className="surface-card" style={{ padding: '0.8rem', boxShadow: 'none' }}>
                <span style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>Manzanas</span>
                <strong style={{ display: 'block', fontSize: '1.15rem' }}>
                  {convCalc.mz.toFixed(3)} mz
                </strong>
              </div>
              <div className="surface-card" style={{ padding: '0.8rem', boxShadow: 'none' }}>
                <span style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                  Cuerdas (25×25 v)
                </span>
                <strong style={{ display: 'block', fontSize: '1.15rem' }}>
                  {convCalc.cuerda25.toFixed(2)}
                </strong>
              </div>
              <div className="surface-card" style={{ padding: '0.8rem', boxShadow: 'none' }}>
                <span style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                  Cuerdas (40×40 v)
                </span>
                <strong style={{ display: 'block', fontSize: '1.15rem' }}>
                  {convCalc.cuerda40.toFixed(2)}
                </strong>
              </div>
              <div className="surface-card" style={{ padding: '0.8rem', boxShadow: 'none' }}>
                <span style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                  Tareas (1/16 mz)
                </span>
                <strong style={{ display: 'block', fontSize: '1.15rem' }}>
                  {convCalc.tareas.toFixed(2)}
                </strong>
              </div>
              <div className="surface-card" style={{ padding: '0.8rem', boxShadow: 'none' }}>
                <span style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                  Metros cuadrados
                </span>
                <strong style={{ display: 'block', fontSize: '1.15rem' }}>
                  {Math.round(convCalc.m2).toLocaleString('es-GT')} m²
                </strong>
              </div>
            </div>
          </div>

          <div className="surface-card">
            <h3>Calibración Rápida de Bomba de Mochila</h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
              Convierte una dosis comercial por hectárea (ml o g/ha) a dosis por bomba.
            </p>
            <div className="form-grid">
              <div className="field-group">
                <label htmlFor="spray-dose">Dosis recomendada (ml o g/ha)</label>
                <input
                  id="spray-dose"
                  type="number"
                  min={0}
                  className="field-input"
                  value={dosePerHa}
                  onChange={(e) => setDosePerHa(Number(e.target.value))}
                />
              </div>
              <div className="field-group">
                <label htmlFor="spray-vol">Volumen de agua (L/ha)</label>
                <input
                  id="spray-vol"
                  type="number"
                  min={20}
                  className="field-input"
                  value={waterVolumeHa}
                  onChange={(e) => setWaterVolumeHa(Number(e.target.value))}
                />
              </div>
              <div className="field-group field-full">
                <label htmlFor="spray-tank">Capacidad de bomba</label>
                <select
                  id="spray-tank"
                  className="field-select"
                  value={knapsackLiters}
                  onChange={(e) => setKnapsackLiters(Number(e.target.value))}
                >
                  <option value={16}>Bomba de 16 litros</option>
                  <option value={20}>Bomba de 20 litros</option>
                  <option value={200}>Tonel de 200 litros</option>
                </select>
              </div>
            </div>
            <div
              className="result-panel"
              style={{ marginTop: '1.1rem', padding: '1rem 1.15rem' }}
            >
              <div className="kpi-grid" style={{ marginBottom: 0 }}>
                <div className="kpi-box">
                  <span className="kpi-label">Dosis por bomba ({knapsackLiters} L)</span>
                  <span className="kpi-value">{convCalc.mlPerPump.toFixed(1)} ml/g</span>
                </div>
                <div className="kpi-box">
                  <span className="kpi-label">Bombas por hectárea</span>
                  <span className="kpi-value">{convCalc.pumpsPerHa.toFixed(1)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {subTool === 'zonas' && <GuatemalaLifeZonesMap />}

      <div className="saved-log">
        <h3>Mi bitácora de cálculos guardados</h3>
        {!user ? (
          <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)', marginTop: '0.35rem' }}>
            Al guardar cualquier cálculo de fertilización o riego te pediremos iniciar sesión con
            Google para conservar tu historial privado de parcelas.
          </p>
        ) : calculations.length === 0 ? (
          <p style={{ fontSize: '0.88rem', color: 'var(--ink-muted)', marginTop: '0.35rem' }}>
            Todavía no tienes cálculos guardados. Usa el botón &ldquo;Guardar cálculo en mi
            bitácora&rdquo; en cualquiera de las calculadoras de arriba.
          </p>
        ) : (
          <div className="log-list">
            {calculations.map((calc) => (
              <div key={calc.id} className="log-row">
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem' }}>
                    <span className="area-tag" style={{ fontSize: '0.72rem' }}>
                      {calc.toolType === 'fertilization' ? 'Fertilización NPK' : 'Riego'}
                    </span>
                    <strong style={{ fontSize: '0.94rem' }}>{calc.label}</strong>
                    <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                      ({calc.crop} · {calc.areaHa} ha)
                    </span>
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--ink-secondary)' }}>
                    {calc.summary}
                  </p>
                </div>
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  aria-label="Eliminar cálculo"
                  onClick={() => onDeleteCalculation(calc.id)}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
