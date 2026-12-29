import { DENSITY_OPTIONS, RADIUS_OPTIONS, SURFACE_OPTIONS } from '@wayfarer/shared';
import { RotateCcw } from 'lucide-react';
import type React from 'react';
import { useApp } from '../context/AppContext';

export const StyleOptionsControls: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const { styleOptions, setStyleOptions, resetStyleOptions, isDefaultStyle } = useApp();

  const groups = [
    {
      key: 'surface' as const,
      label: 'Surface',
      value: styleOptions.surface,
      options: SURFACE_OPTIONS,
    },
    {
      key: 'radius' as const,
      label: 'Radius',
      value: styleOptions.radius,
      options: RADIUS_OPTIONS,
    },
    {
      key: 'density' as const,
      label: 'Density',
      value: styleOptions.density,
      options: DENSITY_OPTIONS,
    },
  ];

  return (
    <div className={`wf-style-controls ${compact ? 'compact' : ''}`}>
      <div className="wf-between">
        <span className="wf-filter-label" style={{ marginBottom: 0 }}>
          Token Style Presets
        </span>
        {!isDefaultStyle && (
          <button type="button" className="wf-style-reset" onClick={resetStyleOptions}>
            <RotateCcw size={12} /> Reset
          </button>
        )}
      </div>

      {groups.map((group) => {
        const activeOption = group.options.find((opt) => opt.id === group.value);
        return (
          <div key={group.key} className="wf-style-group">
            <div className="wf-between">
              <span className="wf-style-group-label">{group.label}</span>
              {!compact && activeOption && (
                <span className="wf-muted" style={{ fontSize: 'var(--wf-text-xs)' }}>
                  {activeOption.description}
                </span>
              )}
            </div>
            <div className="wf-segmented" role="group" aria-label={`${group.label} preset`}>
              {group.options.map((opt) => {
                const isActive = group.value === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={isActive}
                    className={`wf-segmented-btn ${isActive ? 'active' : ''}`}
                    title={opt.description}
                    onClick={() => setStyleOptions({ [group.key]: opt.id })}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};
