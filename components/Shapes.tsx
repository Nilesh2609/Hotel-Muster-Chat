// The three Bauhaus base shapes in the three base colours. Purely decorative.
export function Shapes({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`inline-flex items-center gap-1 ${className}`}>
      <span className="size-2.5 rounded-full bg-primary" />
      <span className="size-2.5 bg-bh-yellow" />
      <span className="size-2.5 bg-bh-blue [clip-path:polygon(50%_0,100%_100%,0_100%)]" />
    </span>
  );
}
