const HALF = [3, 5, 8, 4, 10, 14, 7, 11, 16, 9, 13, 6, 15, 10, 5, 12, 8, 14, 6, 9, 4, 7];
const WAVE = [...HALF, ...[...HALF].reverse()];

function Orb({ size = "lg" }: { size?: "lg" | "sm" }) {
  return (
    <span className={`orb orb--${size}`}>
      <span className="orb-ring orb-ring--3" />
      <span className="orb-ring orb-ring--2" />
      <span className="orb-ring orb-ring--1" />
      <span className="orb-core" />
    </span>
  );
}

export function MoeCallCard() {
  return (
    <div className="phone" aria-hidden>
      <div className="phone-screen">
        <div className="phone-island" />

        <div className="phone-status">
          <Orb size="sm" />
          <span className="phone-status-name">Moe</span>
          <span className="phone-live">
            <i /> LIVE
          </span>
          <span className="phone-status-time">Fri 09:41</span>
        </div>

        <div className="phone-hero">
          <Orb />
          <p className="phone-name">Moe</p>
          <p className="phone-sub">Working · 12 done today</p>
        </div>

        <div className="phone-card">
          <div className="phone-row">
            <span className="phone-row-icon phone-row-icon--glyph">
              <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
                <path d="M2.5 3.5h11v7h-6l-3 2.5v-2.5h-2z" />
              </svg>
            </span>
            <span className="phone-row-text">
              <b>WhatsApp</b>
              <small>Quote sent · 09:12</small>
            </span>
            <span className="phone-tag">✓ Sent</span>
          </div>
          <div className="phone-row">
            <span className="phone-row-icon phone-row-icon--glyph">
              <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
                <rect x="2" y="3.5" width="12" height="9" rx="1.5" />
                <path d="M2.5 4.5 8 8.5l5.5-4" />
              </svg>
            </span>
            <span className="phone-row-text">
              <b>Follow-up</b>
              <small>Client replied · 09:30</small>
            </span>
            <span className="phone-tag">✓ Done</span>
          </div>
          <div className="phone-row phone-row--booked">
            <span className="phone-check">✓</span>
            <span className="phone-row-text">
              <b>Booked</b>
              <small>Fri 10:00 · confirmed</small>
            </span>
          </div>
        </div>

        <div className="phone-wave">
          {WAVE.map((h, i) => (
            <i key={i} style={{ height: `${h * 0.1}rem`, animationDelay: `${(i % 7) * 120}ms` }} />
          ))}
        </div>
      </div>
    </div>
  );
}
