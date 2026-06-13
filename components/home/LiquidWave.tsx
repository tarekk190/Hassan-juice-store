interface LiquidWaveProps {
  /** Fill color for the wave — should be the background of the NEXT section */
  fill?: string
  className?: string
  flip?: boolean
}

export default function LiquidWave({ fill = '#ffffff', className = '', flip = false }: LiquidWaveProps) {
  return (
    <div
      className={`absolute ${flip ? 'top-0 rotate-180' : 'bottom-0'} left-0 right-0 overflow-hidden leading-[0] pointer-events-none z-10 ${className}`}
    >
      {/* Wave layer 1 — slow */}
      <svg
        className="relative block w-[200%] h-[70px] animate-wave-slow"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 70"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0,35 C240,65 480,5 720,35 C960,65 1200,5 1440,35 C1680,65 1920,5 2160,35 L2160,70 L0,70 Z"
          fill={fill}
          opacity="0.6"
        />
      </svg>

      {/* Wave layer 2 — fast, offset */}
      <svg
        className="absolute bottom-0 left-0 block w-[200%] h-[55px] animate-wave-fast"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 55"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0,20 C240,50 480,0 720,20 C960,40 1200,5 1440,20 C1680,40 1920,5 2160,20 L2160,55 L0,55 Z"
          fill={fill}
          opacity="0.8"
        />
      </svg>

      {/* Solid bottom fill */}
      <div
        className="absolute bottom-0 left-0 right-0 h-4"
        style={{ backgroundColor: fill }}
        aria-hidden="true"
      />
    </div>
  )
}
