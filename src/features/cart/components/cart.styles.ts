import { tv } from 'tailwind-variants/lite'

export const cart = tv({
  slots: {
    layout: 'lg:grid lg:grid-cols-[782fr_332fr] lg:items-start lg:gap-[86px]',
    columns: 'lg:grid lg:grid-cols-[311fr_139fr_136fr_148fr_48fr]',
    row: [
      'relative flex items-center justify-between rounded-2xl bg-card pr-4',
      'lg:rounded-none lg:pr-0 [&_output]:text-[17px]',
    ],
    artwork: 'size-[100px] rounded-2xl max-[359px]:size-20 lg:size-[70px] lg:rounded-md',
    name: 'line-clamp-2 text-label max-lg:pr-7 lg:truncate lg:text-base lg:leading-4 lg:font-bold',
    stepper: 'max-lg:absolute max-lg:right-4 max-lg:bottom-3',
    token: 'mt-1.5 text-sm leading-4 text-muted-foreground lg:text-subtle',
    remove:
      'justify-self-start text-primary max-lg:absolute max-lg:top-2 max-lg:right-4 lg:pl-[3px] lg:text-subtle',
    summary: [
      'bg-card px-6 pt-6 pb-9 max-lg:mt-6 max-lg:rounded-sheet pinned:shadow-sheet',
      'pinned:fixed pinned:inset-x-0 pinned:bottom-0 pinned:z-40 pinned:rounded-b-none',
      'lg:bg-transparent lg:p-0',
    ],
    couponInput: [
      'h-[50px] rounded-full pr-26 pl-4 text-[13px] placeholder:text-subtle md:text-[13px]',
      'lg:h-10 lg:rounded-sm lg:border-primary lg:pl-2 lg:text-xs',
    ],
    couponButton: [
      'absolute top-0 right-0 h-[50px] w-[97px] rounded-full bg-linear-to-l text-[15px] font-bold',
      'lg:h-10 lg:w-[102px] lg:rounded-l-none lg:rounded-r-sm lg:bg-primary lg:bg-none',
    ],
    checkout: [
      'mt-8 h-[60px] w-full rounded-full text-base font-bold',
      'lg:mt-6 lg:h-10 lg:rounded-sm lg:bg-primary lg:bg-none lg:text-[15px]',
    ],
    badge: [
      'circle animate-pop absolute top-0 left-[15px] size-4 bg-primary',
      'text-[10px] font-medium text-primary-foreground',
    ],
  },
})()
