'use client'

import { FC } from 'react'
import { ArrowRight } from 'lucide-react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
function cn(...inputs: any[]) { return twMerge(clsx(inputs)) }

interface Props {
  label: string
  variant?: 'primary' | 'secondary'
  classes?: string
  animate?: boolean
  delay?: number
  onClick?: () => void
}

const MotionButton: FC<Props> = ({ label, classes, onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'bg-background group relative h-auto w-44 cursor-pointer rounded-full border-[none] p-1 outline-none',
        classes
      )}
    >
      <span
        className='circle bg-primary m-0 block h-9 w-9 overflow-hidden rounded-full duration-500 group-hover:w-full'
        aria-hidden='true'
      ></span>
      <div className='icon absolute top-1/2 left-3 translate-x-0 -translate-y-1/2 duration-500 group-hover:translate-x-[0.35rem]'>
        <ArrowRight className='text-background size-5' />
      </div>
      <span className='button-text text-foreground group-hover:text-background font-manrope absolute top-2/4 left-2/4 ml-3.5 -translate-x-2/4 -translate-y-2/4 text-center text-base font-medium tracking-tight whitespace-nowrap duration-500'>
        {label}
      </span>
    </button>
  )
}

export default MotionButton
