/**
 * apple-icon.tsx — Icône tactile du site : symbole réduit du logo sur un
 * carré Midnight, comme l'icône app/icon.svg (design system, section 8.1).
 */
import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0A1428' }}>
        <svg width="112" height="112" viewBox="0 0 64 64">
          <rect fill="#19C6E8" x="26" y="5" width="12" height="54" rx="6" />
          {[11, 53].map((cx) => [14, 32, 50].map((cy) => <circle key={`${cx}-${cy}`} fill="#FFFFFF" cx={cx} cy={cy} r="5" />))}
        </svg>
      </div>
    ),
    size,
  );
}
