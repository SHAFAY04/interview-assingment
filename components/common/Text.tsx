import React from 'react'
import Font from './font'

export default function Text({text,classname}:{text:string,classname?:string}) {
  return (
    <div className={`text-md ${Font.className} text-[var(--color-text)] ${classname}`}>{text}</div>
  )
}
