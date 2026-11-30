// THIS FILE IS AUTO GENERATED

import React, { SVGProps } from 'react'

import { useUniqueInlineId } from '@inline-svg-unique-id/react'
export const Nostra = function (props: SVGProps<SVGSVGElement>) {
  const _id = useUniqueInlineId()
  return (
    <svg width={80} height={80} viewBox='0 0 80 80' fill='none' {...props}>
      <g filter={`url(#${_id})`} opacity={0.3}>
        <path
          fill='#FF4240'
          d='m17 39.996 18.815-10.303L17 19.389zm23.5-7.74L17 45.13l23.5 12.867L64 45.13V19.39L40.5 32.262zm-.299-17.26-10.777 6.072L40.5 27.135l11.07-6.067-11.363-6.066z'
        />
      </g>
      <path
        fill='#FF4240'
        d='m21 43.345 15.613-8.386L21 26.572zm19.5-6.3L21 47.523l19.5 10.473L60 47.523V26.572L40.5 37.05zm-.248-14.049-8.943 4.943 9.191 4.938 9.186-4.939-9.43-4.937z'
      />
      <defs>
        <filter
          id={_id}
          width={75}
          height={71}
          x={3}
          y={0.996}
          colorInterpolationFilters='sRGB'
          filterUnits='userSpaceOnUse'
        >
          <feFlood floodOpacity={0} result='BackgroundImageFix' />
          <feBlend in='SourceGraphic' in2='BackgroundImageFix' result='shape' />
          <feGaussianBlur
            result='effect1_foregroundBlur_52_23875'
            stdDeviation={7}
          />
        </filter>
      </defs>
    </svg>
  )
}
