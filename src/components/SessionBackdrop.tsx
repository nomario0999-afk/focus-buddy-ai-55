import type { SessionBackground } from "@/lib/session-backgrounds";

/** Ambient backdrop shown behind the app while a focus session is running. */
export default function SessionBackdrop({ background = "night" }: { background?: SessionBackground }) {
  return (
    <div className={`session-bg session-surface-${background}`} data-background={background} aria-hidden="true" />
  );
}
