const DOTS = [
  { left: "6%", size: 5, delay: 0, dur: 13 },
  { left: "17%", size: 3, delay: 2.5, dur: 17 },
  { left: "28%", size: 6, delay: 5, dur: 15 },
  { left: "39%", size: 4, delay: 1.2, dur: 19 },
  { left: "48%", size: 3, delay: 7, dur: 12 },
  { left: "58%", size: 6, delay: 3.4, dur: 16 },
  { left: "67%", size: 4, delay: 8.5, dur: 14 },
  { left: "76%", size: 3, delay: 0.8, dur: 18 },
  { left: "85%", size: 5, delay: 6, dur: 13 },
  { left: "93%", size: 4, delay: 4.2, dur: 20 },
];

/** Ambient backdrop shown behind the app while a focus session is running. */
export default function SessionBackdrop() {
  return (
    <div className="session-bg" aria-hidden="true">
      <div className="session-glow session-glow-a" />
      <div className="session-glow session-glow-b" />
      <div className="session-glow session-glow-c" />
      <div className="session-ring" />
      {DOTS.map((d) => (
        <span
          key={d.left}
          className="session-dot"
          style={{
            left: d.left,
            width: d.size,
            height: d.size,
            animationDelay: `${d.delay}s`,
            animationDuration: `${d.dur}s`,
          }}
        />
      ))}
      <div className="session-scrim" />
    </div>
  );
}
