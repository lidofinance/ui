// THIS FILE IS AUTO GENERATED

import React, { SVGProps } from 'react'

import { useUniqueInlineId } from '@inline-svg-unique-id/react'
export const Treehouse = function (props: SVGProps<SVGSVGElement>) {
  const _id = useUniqueInlineId()
  return (
    <svg
      width={24}
      height={24}
      viewBox='0 0 24 24'
      display='block'
      fill='none'
      {...props}
    >
      <path
        d='M12 24c6.627 0 12-5.373 12-12S18.627 0 12 0 0 5.373 0 12s5.373 12 12 12'
        fill='#0A0A0B'
      />
      <path
        d='M12.002 3.5 6.687 7.39v8.27l2.834 2.075.556-.407v1.762l1.925 1.41 1.926-1.41v-1.762l.555.407 2.834-2.075V7.39z'
        fill='#2C2C2C'
      />
      <path
        d='m12.002 13.456-1.925 1.406 1.925 1.41 1.926-1.41zM9.519 9.282l2.483-1.817 2.482 1.817 1.926-1.414-4.408-3.225-4.405 3.225zm6.891 2.815-4.408-3.225-4.405 3.225 1.925 1.41 2.482-1.816 2.482 1.816z'
        fill={`url(#${_id})`}
      />
      <defs>
        <linearGradient
          id={_id}
          x1={12.002}
          y1={16.336}
          x2={12.002}
          y2={4.643}
          gradientUnits='userSpaceOnUse'
        >
          <stop stopColor='#4B94CD' />
          <stop offset={0.08} stopColor='#469CCB' />
          <stop offset={0.48} stopColor='#2EC4C4' />
          <stop offset={0.8} stopColor='#1FDCC0' />
          <stop offset={1} stopColor='#1AE5BE' />
        </linearGradient>
      </defs>
    </svg>
  )
}
