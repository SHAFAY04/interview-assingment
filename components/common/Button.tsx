import { LucideProps } from 'lucide-react'
import Link from 'next/link'
import React from 'react'
import Text from './Text'

type IconType = React.ForwardRefExoticComponent<
  Omit<LucideProps, 'ref'> & React.RefAttributes<SVGSVGElement>
>

type ButtonProps = {
  text?: string
  href?: string
  Icon?: IconType
  onClick?: () => void,
  classname?:string
}

//according to my logic main source ya to href ya onClick hoga inner child can be a text or Icon
export default function Button({
  text,
  href,
  Icon,
  onClick,
  classname
}: ButtonProps) {
  return href ? (
    <Link className={`${classname} bg-[var(--color-button)] hover:bg-[var(--color-button-hover)] hover:cursor-grab rounded-lg shadow-2xl p-5 `} href={href}>
      { <div className='flex flex-row space-x-3'>
          {Icon && <Icon />}
          <Text text={text as string}
        /></div>}
    </Link>
  ) : (
    <button className={`${classname} bg-[var(--color-button)] hover:bg-[var(--color-button-hover)] hover:cursor-grab rounded-lg shadow-2xl p-5`} type="button" onClick={(e)=>onClick?onClick():null}>
      { <div className='flex flex-row space-x-3'>
          {Icon && <Icon />}
          <Text text={text as string} />
        </div>}
      </button>
  )
}