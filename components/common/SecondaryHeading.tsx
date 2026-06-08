import React from 'react'
import Font from './font'

export default function SecondaryHeading({text}:{text:string}) {
  return (
    <div className={`${Font.className} text-3xl text-[var(--color-secondaryHeadings)]`}>{text}</div>
  )
}
