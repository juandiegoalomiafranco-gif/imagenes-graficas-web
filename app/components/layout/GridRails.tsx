/**
 * Rieles verticales de 1px a x = gutter y x = ancho − gutter − 1 (16 / 1423 a 1440; 8 / 381 a 390).
 * Se posiciona absoluto sobre el padre, que debe ser `position: relative`.
 */
export function GridRails({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <div className="grid-rails" data-rails data-tone={tone} aria-hidden="true">
      <span className="grid-rail" data-rail="left" />
      <span className="grid-rail" data-rail="right" />
    </div>
  );
}
