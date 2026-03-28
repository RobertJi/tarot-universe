import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Tarot Universe — 塔罗宇宙',
  description: '22 张大阿尔卡那的传统、艺术与游戏之旅',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh">
      <body className="relative z-10">{children}</body>
    </html>
  )
}
