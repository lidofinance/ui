// THIS FILE IS AUTO GENERATED

import React, { SVGProps } from 'react'

import { useUniqueInlineId } from '@inline-svg-unique-id/react'
export const Atrix = function (props: SVGProps<SVGSVGElement>) {
  const _id = useUniqueInlineId()
  return (
    <svg width={81} height={80} viewBox='0 0 81 80' fill='none' {...props}>
      <path
        fill='#000'
        d='m54.737 49.98-19.995 6.414 23.71.046zM32.95 35.817 21.033 56.368l7.467.015zM39.805 24l-3.83 6.603 15.932 14.452z'
      />
      <g filter={`url(#${_id})`} opacity={0.3}>
        <path
          fill='#000'
          d='m54.737 46.98-19.995 6.414 23.71.046zM32.95 32.817 21.033 53.368l7.467.015zM39.805 21l-3.83 6.603 15.932 14.452z'
        />
      </g>
      <defs>
        <filter
          id={_id}
          width={53.419}
          height={48.44}
          x={13.033}
          y={13}
          colorInterpolationFilters='sRGB'
          filterUnits='userSpaceOnUse'
        >
          <feFlood floodOpacity={0} result='BackgroundImageFix' />
          <feBlend in='SourceGraphic' in2='BackgroundImageFix' result='shape' />
          <feGaussianBlur
            result='effect1_foregroundBlur_52_17185'
            stdDeviation={4}
          />
        </filter>
      </defs>
    </svg>
  )
}
