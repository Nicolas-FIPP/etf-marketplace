import { tv } from 'tailwind-variants/lite'

export const checkout = tv({
  slots: {
    layout:
      'max-lg:mx-1 lg:grid lg:grid-cols-[763fr_405fr] lg:items-start lg:gap-8 lg:mt-8',
    wallets: 'mt-4 space-y-5 lg:hidden',
    radio: [
      'size-4 shrink-0 cursor-pointer appearance-none rounded-full border border-primary/40 p-[3px]',
      'checked:border-primary checked:bg-primary checked:bg-clip-content lg:border-primary',
    ],
    card: 'relative flex h-[93px] cursor-pointer items-center gap-[19px] rounded-2xl bg-card px-[19px]',
    provider: [
      'flex h-[65px] cursor-pointer items-center gap-[11px] rounded-xl bg-card px-3.5',
      'lg:h-[45px] lg:rounded-sm lg:border lg:bg-transparent lg:px-[11px]',
      'lg:has-checked:border-primary',
    ],
    mark: 'circle size-10 border bg-secondary/40 text-sm font-bold text-highlight lg:hidden',
    total: [
      'lg:-mt-2.5 [&_dl>:last-child]:border-t [&_dl>:last-child]:border-primary/30',
      '[&_dl>:last-child]:px-[42px] [&_dl>:last-child]:pt-3.5',
    ],
    submit: [
      'h-[60px] rounded-full text-[15px] font-bold',
      'max-lg:mt-6 pinned:fixed pinned:inset-x-7 pinned:bottom-8 pinned:z-40',
      'lg:mt-6 lg:h-[45px] lg:rounded-md lg:bg-primary lg:bg-none',
    ],
  },
})()
