import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

// The picture shown when a link to the site is shared.
export const alt = 'AISRTIX: AI agents, automation and web development';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  const [font, logo] = await Promise.all([
    readFile(join(process.cwd(), 'assets/fonts/SchibstedGrotesk-SemiBold.ttf')),
    readFile(join(process.cwd(), 'public/aisrtix-logo.svg'), 'base64'),
  ]);
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 80, background: '#faf6f2', color: '#18231f', fontFamily: 'Schibsted Grotesk' }}>
      <img src={`data:image/svg+xml;base64,${logo}`} width={294} height={72} alt="" />
      <div style={{ display: 'flex', fontSize: 88, lineHeight: 1.08, letterSpacing: '-0.01em', maxWidth: 980 }}>AI agents that answer your customers.</div>
      <div style={{ display: 'flex', fontSize: 32, color: '#5d6763' }}>AI agents, automation and web development · aisrtix.com</div>
    </div>,
    { ...size, fonts: [{ name: 'Schibsted Grotesk', data: font, weight: 600, style: 'normal' }] },
  );
}
