// THIS FILE IS AUTO GENERATED

import React, { SVGProps } from 'react'

import { useUniqueInlineId } from '@inline-svg-unique-id/react'
export const EthereumDark = function (props: SVGProps<SVGSVGElement>) {
  const _id2 = useUniqueInlineId()
  const _id = useUniqueInlineId()
  return (
    <svg width={80} height={80} viewBox='0 0 80 80' fill='none' {...props}>
      <g clipPath={`url(#${_id2})`}>
        <g transform='matrix(1.0001 0 0 1.00001 14.647 1)'>
          <g opacity={0.5} filter={`url(#${_id})`} fill='#000'>
            <path
              opacity={0.6}
              d='M29.35 32.487 14 39.467l15.35 9.069 15.343-9.069-15.344-6.98Z'
            />
            <path
              opacity={0.8}
              d='M29.344 14v34.536l15.343-9.069zm0 37.444v12.555L44.7 42.375l-15.355 9.069Z'
            />
          </g>
          <defs>
            <filter
              id={_id}
              x={0}
              y={0}
              width={58.7}
              height={77.999}
              filterUnits='userSpaceOnUse'
              colorInterpolationFilters='sRGB'
            >
              <feFlood floodOpacity={0} result='BackgroundImageFix' />
              <feBlend
                mode='normal'
                in='SourceGraphic'
                in2='BackgroundImageFix'
                result='shape'
              />
              <feGaussianBlur
                stdDeviation={7}
                result='effect1_foregroundBlur_5082_991'
              />
            </filter>
          </defs>
        </g>
        <g fill='#000'>
          <path
            opacity={0.6}
            d='m40 33.487-15.352 6.98L40 49.536l15.345-9.069-15.346-6.98Z'
          />
          <path opacity={0.45} d='M24.648 40.468 40 49.536V15z' />
          <path opacity={0.8} d='M39.995 15v34.536l15.345-9.069z' />
          <path opacity={0.45} d='M24.648 43.376 40 65V52.444z' />
          <path opacity={0.8} d='M39.995 52.444v12.555l15.357-21.624z' />
        </g>
      </g>
      <defs>
        <clipPath id={_id2}>
          <path d='M0 0h80v80H0z' />
        </clipPath>
      </defs>
    </svg>
  )
}
