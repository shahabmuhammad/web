import { ImageResponse } from 'next/og';

// The picture shown when a link to the site is shared.
export const alt = 'AISRTIX: web development and AI agents';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 80, background: '#faf6f2', color: '#18231f' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 24, fontSize: 56, fontWeight: 700 }}>
        <svg width="81" height="72" viewBox="0 0 36 32" fill="#ef4924"><path d="M0 31 14 1h8L8 31zm12 0L24 5l4 9-8 17zm12 0 6-13 6 13z" /></svg>
        AISRTIX
      </div>
      <div style={{ display: 'flex', fontSize: 84, lineHeight: 1.05, letterSpacing: '-0.03em', maxWidth: 960 }}>Software that works with your tools.</div>
      <div style={{ display: 'flex', fontSize: 34, color: '#5d6763' }}>Web development and AI agents · aisrtix.com</div>
    </div>,
    size,
  );
}
