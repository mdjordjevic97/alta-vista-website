import { useId } from 'react'
import { Link } from 'react-router-dom'

function LogoIcon({ size = 36, className = '' }) {
  const clipId = useId()

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 200"
      width={size}
      height={size}
      className={className}
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx="100" cy="100" r="78" />
        </clipPath>
      </defs>
      <circle cx="100" cy="100" r="87" fill="white" stroke="#2b2b2b" strokeWidth="18" />
      <g clipPath={`url(#${clipId})`}>
        <path d="M15 148 C55 115 100 98 145 85 C165 78 180 70 195 65 L195 100 C180 102 165 108 145 116 C100 132 55 148 15 178 Z" fill="#5B8C3E" />
        <path d="M15 182 C55 153 100 137 145 124 C165 117 180 109 195 104 L195 138 C180 139 165 145 145 153 C100 168 55 181 15 210 Z" fill="#4E7D35" />
        <path d="M15 215 C55 186 100 172 145 160 C165 153 180 146 195 141 L195 215 L15 215 Z" fill="#3F6D2B" />
      </g>
      <g transform="translate(86 113) rotate(35)">
        <path d="M0 -90 L-8 0 L0 -8 Z" fill="#4A4F55" />
        <path d="M0 -90 L8 0 L0 -8 Z" fill="#6B7280" />
        <path d="M-8 0 L0 28 L0 -8 Z" fill="#7B8290" />
        <path d="M8 0 L0 28 L0 -8 Z" fill="#9BA1AE" />
        <circle cx="0" cy="0" r="6.5" fill="white" />
      </g>
    </svg>
  )
}

export default function Logo({ size = 36, variant = 'dark' }) {
  const textColors = variant === 'light'
    ? { primary: 'text-primary-400', secondary: 'text-white' }
    : { primary: 'text-primary-600', secondary: 'text-gray-900' }

  return (
    <Link to="/" className="flex items-center gap-2.5 group">
      <LogoIcon size={size} className="shrink-0 transition-transform group-hover:scale-105" />
      <div className="flex items-center gap-1 font-bold text-xl tracking-tight">
        <span className={textColors.primary}>Alta</span>
        <span className={textColors.secondary}>Vista</span>
      </div>
    </Link>
  )
}

export { LogoIcon }
