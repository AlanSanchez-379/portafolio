import type { ArchitectureStep } from '../types';

/** Diagrama del sistema: un pulso recorre las capas en el orden en que viajan los datos. */
export function ArchitectureFlow({ steps }: { steps: ArchitectureStep[] }) {
  return (
    <ol className="flujo" style={{ '--n': steps.length } as React.CSSProperties}>
      {steps.map((s, i) => (
        <li key={s.label} style={{ '--i': i } as React.CSSProperties}>
          <strong>{s.label}</strong>
          <span>{s.sublabel}</span>
        </li>
      ))}
    </ol>
  );
}
