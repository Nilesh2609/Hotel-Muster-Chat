// The hotel's "HR" monogram as a small Bauhaus composition (blue square, red circle).
// Used as the logo in the header and as the assistant's avatar.
// Decorative only: the hotel name is always written out next to it or read by screen readers.
export function Monogram({ size = "md" }: { size?: "sm" | "md" }) {
  if (size === "sm") {
    return (
      <span
        aria-hidden="true"
        className="grid size-8 shrink-0 place-items-center rounded-full border-2 border-foreground bg-primary text-[10px] font-bold tracking-tight text-primary-foreground"
      >
        HR
      </span>
    );
  }
  return (
    <span aria-hidden="true" className="relative grid size-11 shrink-0 place-items-center bg-bh-blue">
      <span className="grid size-8 place-items-center rounded-full bg-primary text-xs font-bold tracking-tight text-primary-foreground">
        HR
      </span>
      <span className="absolute -top-1 -right-1 size-2.5 bg-bh-yellow" />
    </span>
  );
}
