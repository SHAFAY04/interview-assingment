import React from 'react'
import Font from './font'

export default function PrimaryHeading({text}:{text:string}) {
  return (
    <div className={`${Font.className} text-7xl text-[var(--color-mainHeadings)]`}>{text}</div>
  )
}
