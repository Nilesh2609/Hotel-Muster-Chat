// The hotel's "R" monogram, used as the logo in the header and as the assistant's avatar.
// Decorative only: the hotel name is always written out next to it or read by screen readers.
export function Monogram({ size = "md" }: { size?: "sm" | "md" }) {
  return (
    <span
      aria-hidden="true"
      className={
        "grid shrink-0 place-items-center rounded-full bg-primary font-heading text-primary-foreground ring-1 ring-accent/70 ring-offset-2 ring-offset-background " +
        (size === "md" ? "size-11 text-xl" : "size-8 text-base")
      }
    >
      R
    </span>
  );
}
