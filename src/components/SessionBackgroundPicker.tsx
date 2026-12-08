import { Grid2X2, Leaf, Moon, Waves } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SESSION_BACKGROUNDS, type SessionBackground } from "@/lib/session-backgrounds";

const icons = { night: Moon, ocean: Waves, forest: Leaf, grid: Grid2X2 };

export default function SessionBackgroundPicker({ value, onChange }: {
  value: SessionBackground;
  onChange: (value: SessionBackground) => void;
}) {
  return (
    <fieldset className="w-full py-2">
      <legend className="mb-2 text-center text-sm font-semibold">Session background</legend>
      <div className="flex flex-wrap justify-center gap-2">
        {SESSION_BACKGROUNDS.map(({ id, label }) => {
          const Icon = icons[id];
          return (
            <Button key={id} type="button" variant={value === id ? "secondary" : "outline"}
              aria-pressed={value === id} aria-label={`${label} background`} title={`${label} background`}
              onClick={() => onChange(id)}>
              <span className={`session-swatch session-surface-${id}`} aria-hidden="true" />
              <Icon aria-hidden="true" />{label}
            </Button>
          );
        })}
      </div>
    </fieldset>
  );
}