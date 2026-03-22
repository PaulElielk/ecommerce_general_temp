import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type QuantityControlProps = {
  value: number;
  onDecrease: () => void;
  onIncrease: () => void;
  className?: string;
};

export function QuantityControl({
  value,
  onDecrease,
  onIncrease,
  className,
}: QuantityControlProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border border-ink/10 bg-white p-1 shadow-[0_12px_28px_rgba(30,28,24,0.08)]",
        className,
      )}
    >
      <Button
        aria-label="Decrease quantity"
        className="h-9 w-9 rounded-full px-0"
        onClick={onDecrease}
        size="sm"
        variant="ghost"
      >
        -
      </Button>
      <span className="min-w-10 text-center text-sm font-medium text-ink">{value}</span>
      <Button
        aria-label="Increase quantity"
        className="h-9 w-9 rounded-full px-0"
        onClick={onIncrease}
        size="sm"
        variant="ghost"
      >
        +
      </Button>
    </div>
  );
}
