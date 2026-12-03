// THIS FILE IS AUTO GENERATED

import React, { SVGProps } from 'react'

import { useUniqueInlineId } from '@inline-svg-unique-id/react'
export const Check = function (props: SVGProps<SVGSVGElement>) {
  const _id4 = useUniqueInlineId()
  const _id3 = useUniqueInlineId()
  const _id2 = useUniqueInlineId()
  const _id = useUniqueInlineId()
  return (
    <svg width={80} height={80} viewBox='0 0 80 80' fill='none' {...props}>
      <g clipPath={`url(#${_id4})`}>
        <g transform='translate(10.999 4.999)scale(1.00003)'>
          <g opacity={0.5} filter={`url(#${_id2})`}>
            <path
              d='M41.548 10H22.474C15.016 10 10 15.236 10 23.024v17.974C10 48.764 15.016 54 22.474 54h19.074C49.006 54 54 48.764 54 40.998V23.024C54 15.236 49.006 10 41.548 10'
              fill='#29C38C'
            />
            <path
              d='M29.388 39.145a1.92 1.92 0 0 1-1.362-.563l-5.22-5.22a1.923 1.923 0 0 1 0-2.722 1.923 1.923 0 0 1 2.721-.002l3.861 3.861 9.082-9.082a1.925 1.925 0 0 1 2.721 2.724L30.75 38.582a1.92 1.92 0 0 1-1.362.563'
              fill={`url(#${_id})`}
            />
          </g>
          <defs>
            <linearGradient
              id={_id}
              x1={40.372}
              y1={27.434}
              x2={18.655}
              y2={28.401}
              gradientUnits='userSpaceOnUse'
            >
              <stop stopColor='#fff' />
              <stop offset={1} stopColor='#fff' stopOpacity={0.2} />
            </linearGradient>
            <filter
              id={_id2}
              x={0}
              y={0}
              width={64}
              height={64}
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
                stdDeviation={5}
                result='effect1_foregroundBlur_5082_693'
              />
            </filter>
          </defs>
        </g>
        <g transform='translate(18 18)'>
          <path
            d='M31.548 0H12.474C5.016 0 0 5.236 0 13.024v17.974C0 38.764 5.016 44 12.474 44h19.074C39.006 44 44 38.764 44 30.998V13.024C44 5.236 39.006 0 31.548 0'
            fill='#29C38C'
          />
          <path
            d='M19.388 29.145c-.493 0-.986-.186-1.362-.563l-5.22-5.22a1.923 1.923 0 0 1 0-2.722 1.923 1.923 0 0 1 2.721-.002l3.861 3.861 9.082-9.081a1.925 1.925 0 0 1 2.721 2.724L20.75 28.581a1.92 1.92 0 0 1-1.362.563'
            fill={`url(#${_id3})`}
          />
          <defs>
            <linearGradient
              id={_id3}
              x1={30.372}
              y1={17.434}
              x2={8.655}
              y2={18.401}
              gradientUnits='userSpaceOnUse'
            >
              <stop stopColor='#fff' />
              <stop offset={1} stopColor='#fff' stopOpacity={0.2} />
            </linearGradient>
          </defs>
        </g>
      </g>
      <defs>
        <clipPath id={_id4}>
          <path d='M0 0h80v80H0z' />
        </clipPath>
      </defs>
    </svg>
  )
}
