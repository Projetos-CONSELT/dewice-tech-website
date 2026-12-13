import React from 'react'

interface BlueToWhiteDividerProps {
  inverted?: boolean
  blueColor?: string
}

export const BlueToWhiteDivider: React.FC<BlueToWhiteDividerProps> = ({
  inverted = false,
  blueColor = '#0C204F',
}) => (
  <div
    className="relative left-1/2 w-screen -translate-x-1/2"
    aria-hidden="true"
  >
    <svg
      className="block h-5 w-full sm:h-6 lg:h-7"
      viewBox="0 0 1440 140"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="blue-to-white-fade" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#C5D8F4" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
      </defs>
      <g transform={inverted ? 'translate(0 140) scale(1 -1)' : undefined}>
        <path
          d="M0 0H1440V48C1240 40 1120 30 940 38C740 46 610 42 430 25C250 10 120 22 0 16Z"
          fill={blueColor}
        />
        <path
          d="M0 16C120 22 250 10 430 25C610 42 740 46 940 38C1120 30 1240 40 1440 48V72C1260 60 1120 50 940 60C740 74 600 80 420 55C230 35 120 51 0 42Z"
          fill="#315FC5"
        />
        <path
          d="M0 42C120 51 230 35 420 55C600 80 740 74 940 60C1120 50 1260 60 1440 72V95C1270 83 1150 74 950 82C750 90 590 105 400 82C230 63 120 82 0 70Z"
          fill="#82A9E4"
        />
        <path
          d="M0 70C120 82 230 63 400 82C590 105 750 90 950 82C1150 74 1270 83 1440 95V140H0Z"
          fill="url(#blue-to-white-fade)"
        />
      </g>
    </svg>
  </div>
)
