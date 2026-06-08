import React from 'react'
 
export default function Hero({children}:{children:React.ReactNode}) {
  return (
    <div className={`h-[500px] w-full flex flex-col justify-center items-center space-y-10 bg-[var(--color-heroBg)]`}>{children}</div>
  )
}
