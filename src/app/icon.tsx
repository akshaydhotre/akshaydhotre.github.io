import { ImageResponse } from 'next/og'

export const dynamic = 'force-static'

export const size = {
  width: 32,
  height: 32,
}

export const contentType = 'image/png'

export default async function Icon() {
  // Fetch Noto Sans Devanagari — required for अ to render in Satori/edge runtime
  const fontData = await fetch(
    'https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@700&text=%E0%A4%85',
    { headers: { 'User-Agent': 'Mozilla/5.0' } }
  )
    .then((res) => res.text())
    .then((css) => {
      const match = css.match(/src: url\(([^)]+)\) format/)
      return match ? fetch(match[1]).then((r) => r.arrayBuffer()) : null
    })

  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 22,
          background: '#b45309',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff8ef',
          fontFamily: fontData ? 'Noto Sans Devanagari' : 'system-ui',
          fontWeight: 'bold',
        }}
      >
        अ
      </div>
    ),
    {
      ...size,
      ...(fontData
        ? {
            fonts: [
              {
                name: 'Noto Sans Devanagari',
                data: fontData,
                weight: 700,
              },
            ],
          }
        : {}),
    }
  )
}
