import type { MaterialSample } from "@/data/projects";

export function MaterialSwatchCard({ material }: { material: MaterialSample }) {
  return (
    <div className="scroll-swatch flex items-start gap-4 border border-hairline bg-plaster/50 p-4">
      <div
        aria-hidden="true"
        className="h-12 w-12 shrink-0 border border-ink/15"
        style={{ backgroundColor: material.hex }}
      />
      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h4 className="font-display text-lg leading-tight text-ink">
            {material.name}
          </h4>
          <span className="text-xs text-ink-muted">{material.hex}</span>
        </div>
        <p className="mt-0.5 text-xs text-olive-text">
          {material.finish}, {material.origin}
        </p>
        <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
          {material.role}
        </p>
      </div>
    </div>
  );
}
