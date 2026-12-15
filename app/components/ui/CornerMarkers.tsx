/** Cuadrados 10×10 centrados sobre los rieles, a 64px del borde superior e inferior (S02/S10). */
export function CornerMarkers() {
  return (
    <div className="corner-markers" aria-hidden="true">
      <span data-marker="top-left" />
      <span data-marker="top-right" />
      <span data-marker="bottom-left" />
      <span data-marker="bottom-right" />
    </div>
  );
}
