import { tv } from 'tailwind-variants/lite'

export const mobileNav = tv({
  slots: {
    root: [
      'fixed inset-x-0 bottom-0 z-40 mx-auto h-[126px] max-w-[414px]',
      'pointer-events-none text-muted-foreground lg:hidden [view-transition-name:tab-bar]',
    ],
    bar: [
      'absolute inset-x-0 bottom-0 h-[95px] w-full text-card',
      'drop-shadow-[0_-10px_15px_#0a060473]',
    ],
    scan: [
      'pointer-events-auto circle absolute inset-x-0 top-0 mx-auto size-[65px]',
      'bg-linear-to-b from-primary/80 to-primary text-foreground',
    ],
    item: [
      'pointer-events-auto circle size-11 transition-transform',
      'data-[status=active]:-translate-y-1 data-[status=active]:text-highlight',
    ],
  },
})()
