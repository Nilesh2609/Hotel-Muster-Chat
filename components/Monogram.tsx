// The hotel's "HM" monogram (Hotel Muster) as a plain brand-red square.
// Decorative only: the hotel name is always written out next to it.
export function Monogram() {
  return (
    <span
      aria-hidden="true"
      className="grid size-11 shrink-0 place-items-center bg-primary font-mono text-sm font-semibold text-primary-foreground"
    >
      HM
    </span>
  );
}
