import { tv } from 'tailwind-variants/lite'

export const accountNav = tv({
  slots: {
    root: 'bg-card lg:pt-2.5 max-lg:flex max-lg:flex-wrap',
    item: [
      'flex h-[45px] items-center gap-3 border-l-[6px] border-transparent px-2.5',
      'text-[15px] text-highlight lg:w-full data-[status=active]:border-primary',
    ],
    icon: 'size-5 text-subtle',
    logout: 'lg:h-12 lg:border-t lg:border-t-primary/40 font-bold',
  },
})()
