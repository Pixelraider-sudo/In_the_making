import { Code2 } from "lucide-react";

/**
 * Switch — small accessible toggle, used for the Engineering Mode
 * control in Nav. Native role="switch" + aria-checked so it announces
 * correctly to screen readers, and it's a real <button> so it's
 * keyboard-operable (Enter/Space) with no extra wiring.
 */
export function Switch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onChange}
      className={`group inline-flex min-h-10 items-center gap-2.5 rounded-lg border px-3 py-2 transition-standard focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
        checked
          ? "border-primary/40 bg-primary/10 text-foreground"
          : "border-border bg-card/70 text-muted-foreground hover:border-primary/40 hover:bg-primary/5 hover:text-foreground"
      }`}
    >
      <Code2
        aria-hidden="true"
        className={`h-4 w-4 shrink-0 transition-standard ${
          checked ? "text-primary" : "text-muted-foreground group-hover:text-primary"
        }`}
      />
      <span className="whitespace-nowrap text-[11px] font-mono font-semibold uppercase tracking-[0.08em]">
        {label}
      </span>
      <span
        aria-hidden="true"
        className={`relative h-4.5 w-8 shrink-0 rounded-full border transition-standard ${
          checked ? "border-primary bg-primary/30" : "border-border bg-card"
        }`}
      >
        <span
          className={`absolute top-0.5 h-3 w-3 rounded-full transition-standard ${
            checked ? "left-4 bg-primary" : "left-0.5 bg-muted-foreground"
          }`}
        />
      </span>
    </button>
  );
}
