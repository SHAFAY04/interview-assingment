import React from 'react'

export default function FlexCol({children}:{children:React.ReactNode}) {
  return (
    <div className='flex justify-center items-center space-x-5'>{children}</div>
  )
}
