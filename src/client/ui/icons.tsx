/** DSH 图标里没有的两个，笔画与它的一致。 */
import type { ReactNode } from 'react'

const Svg = ({ size, children }: { size: number; children: ReactNode }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">{children}</svg>
)
export const ChatIcon = ({ size = 16 }: { size?: number }) => (
  <Svg size={size}><path d="M8 2.1c3.5 0 6.2 2.4 6.2 5.5S11.5 13.1 8 13.1c-.8 0-1.5-.1-2.2-.3-.9.6-2 1-3.2 1 .4-.8.6-1.6.6-2.4A5.1 5.1 0 0 1 1.8 7.6c0-3.1 2.7-5.5 6.2-5.5Z" /></Svg>
)
export const CalendarIcon = ({ size = 16 }: { size?: number }) => (
  <Svg size={size}><rect x="2.1" y="3" width="11.8" height="10.9" rx="2.2" /><path d="M2.3 6.4h11.4M5.2 1.8v2.1M10.8 1.8v2.1" /></Svg>
)
