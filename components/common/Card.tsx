import React, { ReactElement } from 'react'

export default function Card({ children, variant }: { children: React.ReactNode, variant: "primary" | "secondary" }) {
    return variant === "primary" ?
        (
            <div className='flex flex-col space-y-3 justify-center items-center rounded-md shadow-2xl border-1 border-[var(--color-borders)] bg-[var(--color-cards)] p-20'>{children }</div>
        ) :
        (
            <div className='flex flex-col justify-center items-center rounded-md shadow-2xl border-1 border-[var(--color-borders)] bg-[var(--color-secondaryCard)] p-3 '>{children}</div>

        )
}
